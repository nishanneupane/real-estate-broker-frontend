"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRegisterMutation } from "@/lib/api/hooks/auth";
import { registerSchema, type RegisterValues } from "@/lib/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export function RegisterForm({
  onSwitch,
  nextPath,
}: {
  onSwitch: () => void;
  nextPath: string;
}) {
  const mutation = useRegisterMutation();
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", password: "", name: "" },
    mode: "onTouched",
  });

  return (
    <form
      className="space-y-4"
      onSubmit={form.handleSubmit((values) =>
        mutation.mutate({ ...values, nextPath }),
      )}
    >
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Buyer One" {...form.register("name")} />
        {form.formState.errors.name?.message ? (
          <p className="text-xs text-red-600">
            {form.formState.errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email2">Email</Label>
        <Input
          id="email2"
          placeholder="buyer@example.com"
          autoComplete="email"
          {...form.register("email")}
        />
        {form.formState.errors.email?.message ? (
          <p className="text-xs text-red-600">
            {form.formState.errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password2">Password</Label>
        <Input
          id="password2"
          type="password"
          autoComplete="new-password"
          {...form.register("password")}
        />
        {form.formState.errors.password?.message ? (
          <p className="text-xs text-red-600">
            {form.formState.errors.password.message}
          </p>
        ) : (
          <p className="text-xs text-zinc-500">Minimum 8 characters.</p>
        )}
      </div>

      <Button className="w-full" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-sm text-zinc-600">
        Already have an account?{" "}
        <button
          type="button"
          className="font-medium text-zinc-900 underline underline-offset-4"
          onClick={onSwitch}
        >
          Sign in
        </button>
      </p>
    </form>
  );
}
