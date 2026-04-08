"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sampleProperties } from "@/lib/data/sample-properties";
import { Heart, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useAddFavouriteMutation,
  useMyFavouritesQuery,
  useRemoveFavouriteMutation,
} from "@/lib/api/hooks/favourites";
import { useAuthToken } from "@/lib/auth/use-auth-token";
import { Input } from "@/components/ui/input";
import { usePropertiesInfiniteQuery } from "@/lib/api/hooks/properties";
import { clearAccessToken } from "@/lib/auth/token";
import { PropertyImage } from "@/components/property/property-image";
import { AppNavbar } from "@/components/layout/app-navbar";

export default function PropertiesPage() {
  const router = useRouter();
  const token = useAuthToken();
  const [q, setQ] = useState("");

  const favQuery = useMyFavouritesQuery({ enabled: !!token });
  const favouritePropertyIds = useMemo(
    () => new Set((favQuery.data ?? []).map((f) => f.propertyId)),
    [favQuery.data],
  );

  const propsQuery = usePropertiesInfiniteQuery({ q, limit: 12 });
  const apiProperties = useMemo(
    () => propsQuery.data?.pages.flat() ?? [],
    [propsQuery.data],
  );
  const properties =
    apiProperties.length > 0 ? apiProperties : sampleProperties;

  const addMutation = useAddFavouriteMutation();
  const removeMutation = useRemoveFavouriteMutation();

  return (
    <div className="min-h-screen bg-zinc-50">
      <AppNavbar />
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="mb-8 flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700">
            <Sparkles className="h-4 w-4" /> Handpicked properties
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-heading text-balance text-3xl font-semibold tracking-tight text-zinc-950">
                Find your perfect match
              </h1>
              <p className="mt-1 text-sm leading-6 text-zinc-600">
                Browse properties publicly. Login only when you want to save
                favourites.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {token ? `Saved: ${favQuery.data?.length ?? 0}` : "Guest mode"}
              </Badge>
              {token ? (
                <Button
                  variant="secondary"
                  className="border border-zinc-200/70 bg-white shadow-sm hover:bg-zinc-50"
                  onClick={() => {
                    clearAccessToken();
                    router.push("/properties");
                  }}
                >
                  Logout
                </Button>
              ) : null}
              <Button
                variant="secondary"
                className="border border-zinc-200/70 bg-white shadow-sm hover:bg-zinc-50"
                onClick={() => router.push(token ? "/dashboard" : "/login?next=/properties")}
              >
                {token ? "Dashboard" : "Login"}
              </Button>
            </div>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by title or description…"
              className="max-w-md bg-white shadow-sm"
            />
            <Badge variant="secondary" className="hidden sm:inline-flex">
              {propsQuery.isFetching && apiProperties.length ? "Updating…" : `${properties.length} shown`}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p) => {
            const isFav = favouritePropertyIds.has(p.id);
            const isBusy =
              (addMutation.isPending && addMutation.variables === p.id) ||
              (removeMutation.isPending && removeMutation.variables === p.id);

            return (
              <Card
                key={p.id}
                className="group transform-gpu overflow-hidden border-zinc-200/70 bg-white shadow-sm transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md motion-safe:duration-200"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
                  <PropertyImage
                    propertyId={p.id}
                    alt={p.title}
                    className="opacity-95"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent" />
                  <div className="absolute left-3 top-3">
                    <Badge className="border border-white/15 bg-white/10 text-white backdrop-blur">
                      #{p.id}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="text-base">{p.title}</CardTitle>
                    <Badge variant="secondary" className="hidden sm:inline-flex">
                      Featured
                    </Badge>
                  </div>
                  <p className="text-sm text-zinc-600">{p.description}</p>
                </CardHeader>
                <CardContent className="pb-6">
                  <Button
                    className={cn(
                      "w-full cursor-pointer justify-center gap-2 shadow-sm transition hover:shadow-md active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60",
                      token
                        ? isFav
                          ? "bg-rose-700 text-white hover:bg-rose-800"
                          : "bg-rose-600 text-white hover:bg-rose-700"
                        : "",
                    )}
                    variant={isFav ? "secondary" : "default"}
                    onClick={() => {
                      if (!token) {
                        router.push(`/login?next=${encodeURIComponent("/properties")}`);
                        return;
                      }
                      if (isFav) removeMutation.mutate(p.id);
                      else addMutation.mutate(p.id);
                    }}
                    disabled={isBusy}
                  >
                    {isBusy ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Heart
                        className={cn(
                          "h-4 w-4 transition group-hover:scale-105 motion-safe:duration-200",
                          isFav && "fill-white",
                        )}
                      />
                    )}
                    {token
                      ? isFav
                        ? "Remove favourite"
                        : "Add to favourites"
                      : "Login to save"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {apiProperties.length > 0 ? (
          <div className="mt-8 flex justify-center">
            <Button
              variant="secondary"
              className="border border-zinc-200/70 bg-white shadow-sm hover:bg-zinc-50"
              onClick={() => propsQuery.fetchNextPage()}
              disabled={!propsQuery.hasNextPage || propsQuery.isFetchingNextPage}
            >
              {propsQuery.isFetchingNextPage ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Loading…
                </span>
              ) : propsQuery.hasNextPage ? (
                "Load more"
              ) : (
                "No more"
              )}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
