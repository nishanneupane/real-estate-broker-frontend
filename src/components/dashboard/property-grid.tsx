"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Loader2, Sparkles } from "lucide-react";
import type { FavouriteDto, PropertyDto } from "@/lib/api/types";
import {
  useAddFavouriteMutation,
  useRemoveFavouriteMutation,
} from "@/lib/api/hooks/favourites";
import { cn } from "@/lib/utils";
import { PropertyImage } from "@/components/property/property-image";

export function PropertyGrid({
  properties,
  favouritePropertyIds,
  favourites,
  isLoading,
}: {
  properties: PropertyDto[];
  favouritePropertyIds: Set<number>;
  favourites: FavouriteDto[];
  isLoading: boolean;
}) {
  const addMutation = useAddFavouriteMutation();
  const removeMutation = useRemoveFavouriteMutation();

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-zinc-200/70 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700">
              <Sparkles className="h-4 w-4" /> My favourites
            </div>
            <p className="text-sm text-zinc-600">
              Properties you have liked are stored against your account.
            </p>
          </div>
          <Badge variant="secondary">
            {isLoading ? "Loading..." : `${favourites.length} saved`}
          </Badge>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            <div className="text-sm text-zinc-600">Fetching favourites…</div>
          ) : favourites.length ? (
            favourites.map((f) => (
              <div
                key={f.id}
                className="rounded-2xl border border-zinc-200/70 bg-zinc-50 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-safe:duration-200"
              >
                <div className="text-sm font-semibold text-zinc-900">
                  {f.property?.title ?? `Property #${f.propertyId}`}
                </div>
                <div className="mt-1 text-xs text-zinc-600">
                  {f.property?.description ?? "Saved to your favourites."}
                </div>
              </div>
            ))
          ) : (
            <div className="text-sm text-zinc-600">
              No favourites yet — like a property below.
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            Handpicked properties
          </h2>
          <p className="text-sm text-zinc-600">
            Tap the heart to add or remove a favourite.
          </p>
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
                  <PropertyImage propertyId={p.id} alt={p.title} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent" />
                </div>
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="text-base">{p.title}</CardTitle>
                    <Badge
                      variant="secondary"
                      className={cn(isFav && "bg-emerald-50 text-emerald-700")}
                    >
                      #{p.id}
                    </Badge>
                  </div>
                  <p className="text-sm text-zinc-600">{p.description}</p>
                </CardHeader>
                <CardContent className="pb-6">
                  <Button
                    variant={isFav ? "secondary" : "default"}
                    className={cn(
                      "w-full cursor-pointer justify-center gap-2 shadow-sm transition hover:shadow-md active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60",
                      isFav
                        ? "bg-rose-700 text-white hover:bg-rose-800"
                        : "bg-rose-600 text-white hover:bg-rose-700",
                    )}
                    onClick={() => {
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
                          "h-4 w-4",
                          isFav && "fill-white",
                        )}
                      />
                    )}
                    {isFav ? "Remove from favourites" : "Add to favourites"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
