"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  addFavourite,
  getMyFavourites,
  removeFavourite,
} from "@/lib/api/favourites";
import type { FavouriteDto } from "@/lib/api/types";
import { ApiError } from "@/lib/api/http";
import { clearAccessToken } from "@/lib/auth/token";

function errorMessage(err: unknown) {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return "Request failed";
}

function isUnauthorized(err: unknown) {
  return err instanceof ApiError && err.status === 401;
}

const favKeys = {
  all: ["favourites"] as const,
};

export function useMyFavouritesQuery(options?: { enabled?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const query = useQuery<FavouriteDto[], ApiError>({
    queryKey: favKeys.all,
    queryFn: getMyFavourites,
    enabled: options?.enabled ?? true,
    retry: (failureCount, err) => {
      if (isUnauthorized(err)) return false;
      return failureCount < 2;
    },
  });

  useEffect(() => {
    if (!query.error) return;
    if (!isUnauthorized(query.error)) return;
    clearAccessToken();
    router.replace(`/login?next=${encodeURIComponent(pathname ?? "/")}`);
  }, [pathname, query.error, router]);

  return query;
}

export function useAddFavouriteMutation() {
  const qc = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();
  return useMutation<FavouriteDto, unknown, number>({
    mutationFn: (propertyId: number) => addFavourite(propertyId),
    onSuccess: (created) => {
      qc.setQueryData<FavouriteDto[]>(favKeys.all, (prev) =>
        prev ? [created, ...prev] : [created],
      );
      toast.success("Added to favourites");
    },
    onError: (err: unknown) => {
      if (isUnauthorized(err)) {
        clearAccessToken();
        router.replace(`/login?next=${encodeURIComponent(pathname ?? "/")}`);
        return;
      }
      toast.error(errorMessage(err) || "Failed to add");
    },
  });
}

export function useRemoveFavouriteMutation() {
  const qc = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();
  return useMutation<void, unknown, number, { previous?: FavouriteDto[] }>({
    mutationFn: (propertyId: number) => removeFavourite(propertyId),
    onMutate: async (propertyId) => {
      await qc.cancelQueries({ queryKey: favKeys.all });
      const previous = qc.getQueryData<FavouriteDto[]>(favKeys.all);
      qc.setQueryData<FavouriteDto[]>(favKeys.all, (prev) =>
        (prev ?? []).filter((f) => f.propertyId !== propertyId),
      );
      return { previous };
    },
    onError: (err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(favKeys.all, ctx.previous);
      if (isUnauthorized(err)) {
        clearAccessToken();
        router.replace(`/login?next=${encodeURIComponent(pathname ?? "/")}`);
        return;
      }
      toast.error(errorMessage(err) || "Failed to remove");
    },
    onSuccess: () => toast.success("Removed from favourites"),
  });
}
