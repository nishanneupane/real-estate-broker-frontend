"use client";

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createProperty,
  deleteProperty,
  listProperties,
  updateProperty,
} from "@/lib/api/properties";
import type {
  CreatePropertyDto,
  ListPropertiesQueryDto,
  UpdatePropertyDto,
} from "@/lib/api/types";
import { toast } from "sonner";
import { ApiError } from "@/lib/api/http";

function errorMessage(err: unknown) {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return "Request failed";
}

const keys = {
  list: (q: string, limit: number) => ["properties", { q, limit }] as const,
};

export function usePropertiesInfiniteQuery(input?: ListPropertiesQueryDto) {
  const q = input?.q ?? "";
  const limit = input?.limit ?? 12;
  return useInfiniteQuery({
    queryKey: keys.list(q, limit),
    queryFn: async ({ pageParam }) =>
      listProperties({ q: q || undefined, limit, offset: pageParam as number }),
    initialPageParam: input?.offset ?? 0,
    getNextPageParam: (lastPage, _allPages, lastOffset) =>
      lastPage.length < limit ? undefined : (lastOffset as number) + limit,
  });
}

export function useCreatePropertyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreatePropertyDto) => createProperty(dto),
    onSuccess: (created) => {
      qc.invalidateQueries({ queryKey: ["properties"] });
      toast.success(`Created “${created.title}”`);
    },
    onError: (err) => toast.error(errorMessage(err)),
  });
}

export function useUpdatePropertyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: number; dto: UpdatePropertyDto }) =>
      updateProperty(input.id, input.dto),
    onSuccess: (updated) => {
      qc.invalidateQueries({ queryKey: ["properties"] });
      toast.success(`Updated “${updated.title}”`);
    },
    onError: (err) => toast.error(errorMessage(err)),
  });
}

export function useDeletePropertyMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteProperty(id),
    onSuccess: (deleted) => {
      qc.invalidateQueries({ queryKey: ["properties"] });
      toast.success(`Deleted “${deleted.title}”`);
    },
    onError: (err) => toast.error(errorMessage(err)),
  });
}
