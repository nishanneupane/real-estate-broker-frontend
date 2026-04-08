"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Loader2, Plus, Trash2, Pencil } from "lucide-react";
import {
  useCreatePropertyMutation,
  useDeletePropertyMutation,
  usePropertiesInfiniteQuery,
  useUpdatePropertyMutation,
} from "@/lib/api/hooks/properties";
import type { PropertyDto } from "@/lib/api/types";
import { propertySchema, type PropertyValues } from "@/lib/validation/property";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { cn } from "@/lib/utils";

function PropertyForm({
  initial,
  onSubmit,
  isPending,
  submitLabel,
}: {
  initial?: PropertyValues;
  onSubmit: (values: PropertyValues) => void;
  isPending: boolean;
  submitLabel: string;
}) {
  const form = useForm<PropertyValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: initial ?? { title: "", description: "" },
    mode: "onTouched",
  });

  return (
    <form
      className="space-y-4"
      onSubmit={form.handleSubmit((values) => onSubmit(values))}
    >
      <div className="space-y-2">
        <label className="text-sm font-medium">Title</label>
        <Input placeholder="Modern City Apartment" {...form.register("title")} />
        {form.formState.errors.title?.message ? (
          <p className="text-xs text-red-600">
            {form.formState.errors.title.message}
          </p>
        ) : null}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Description</label>
        <Textarea
          rows={5}
          placeholder="A bright 2-bedroom apartment with skyline views..."
          {...form.register("description")}
        />
        {form.formState.errors.description?.message ? (
          <p className="text-xs text-red-600">
            {form.formState.errors.description.message}
          </p>
        ) : null}
      </div>
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? (
          <span className="inline-flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" /> Saving…
          </span>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
  );
}

export function PropertyManager() {
  const [q, setQ] = useState("");
  const listQuery = usePropertiesInfiniteQuery({ q, limit: 10 });
  const properties = useMemo(
    () => listQuery.data?.pages.flat() ?? [],
    [listQuery.data],
  );

  const createMutation = useCreatePropertyMutation();
  const updateMutation = useUpdatePropertyMutation();
  const deleteMutation = useDeletePropertyMutation();

  return (
    <Card className="border-zinc-200/70 bg-white shadow-sm">
      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base">Manage properties</CardTitle>
            <p className="mt-1 text-sm text-zinc-600">
              Create, edit, and delete properties (requires login).
            </p>
          </div>

          <Dialog>
            <DialogTrigger
              render={
                <Button className="gap-2">
                  <Plus className="h-4 w-4" /> New property
                </Button>
              }
            />
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Create property</DialogTitle>
              </DialogHeader>
              <PropertyForm
                isPending={createMutation.isPending}
                submitLabel="Create"
                onSubmit={(values) => createMutation.mutate(values)}
              />
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex items-center gap-2">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search…"
            className="max-w-md bg-white shadow-sm"
          />
          <Badge variant="secondary">
            {listQuery.isFetching ? "Updating…" : `${properties.length} loaded`}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {properties.length === 0 ? (
          <div className="text-sm text-zinc-600">
            No properties found.
          </div>
        ) : (
          properties.map((p) => (
            <PropertyRow
              key={p.id}
              p={p}
              onUpdate={(dto) => updateMutation.mutate({ id: p.id, dto })}
              onDelete={() => deleteMutation.mutate(p.id)}
              busy={updateMutation.isPending || deleteMutation.isPending}
            />
          ))
        )}

        <div className="pt-2">
          <Button
            variant="secondary"
            className="w-full border border-zinc-200/70 bg-white shadow-sm hover:bg-zinc-50"
            onClick={() => listQuery.fetchNextPage()}
            disabled={!listQuery.hasNextPage || listQuery.isFetchingNextPage}
          >
            {listQuery.isFetchingNextPage ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading…
              </span>
            ) : listQuery.hasNextPage ? (
              "Load more"
            ) : (
              "No more"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function PropertyRow({
  p,
  onUpdate,
  onDelete,
  busy,
}: {
  p: PropertyDto;
  onUpdate: (dto: PropertyValues) => void;
  onDelete: () => void;
  busy: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200/70 bg-zinc-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="text-sm font-semibold text-zinc-900">{p.title}</div>
        <div className="mt-1 text-xs leading-5 text-zinc-600">{p.description}</div>
      </div>

      <div className="flex items-center gap-2">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            render={
              <Button
                variant="secondary"
                className={cn(
                  "gap-2 border border-zinc-200/70 bg-white shadow-sm hover:bg-zinc-50",
                )}
              >
                <Pencil className="h-4 w-4" /> Edit
              </Button>
            }
          />
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Edit property</DialogTitle>
            </DialogHeader>
            <PropertyForm
              initial={{ title: p.title, description: p.description }}
              isPending={busy}
              submitLabel="Save changes"
              onSubmit={(values) => {
                onUpdate(values);
                setOpen(false);
              }}
            />
          </DialogContent>
        </Dialog>

        <Button
          variant="secondary"
          className="gap-2 border border-zinc-200/70 bg-white text-red-700 shadow-sm hover:bg-red-50"
          onClick={onDelete}
          disabled={busy}
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
          Delete
        </Button>
      </div>
    </div>
  );
}
