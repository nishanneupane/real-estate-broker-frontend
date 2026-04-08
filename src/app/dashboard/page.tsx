"use client";

import { useMemo } from "react";
import { AuthGuard } from "@/components/auth/auth-guard";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { useMyFavouritesQuery } from "@/lib/api/hooks/favourites";
import { sampleProperties } from "@/lib/data/sample-properties";
import { PropertyGrid } from "@/components/dashboard/property-grid";
import { PropertyManager } from "@/components/dashboard/property-manager";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  const favQuery = useMyFavouritesQuery();
  const favouritePropertyIds = useMemo(
    () => new Set((favQuery.data ?? []).map((f) => f.propertyId)),
    [favQuery.data],
  );

  return (
    <AuthGuard>
      <DashboardShell>
        <PropertyGrid
          properties={sampleProperties}
          favouritePropertyIds={favouritePropertyIds}
          favourites={favQuery.data ?? []}
          isLoading={favQuery.isLoading}
        />
        <div className="my-10">
          <Separator />
        </div>
        <PropertyManager />
      </DashboardShell>
    </AuthGuard>
  );
}
