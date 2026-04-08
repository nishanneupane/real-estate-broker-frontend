"use client";

import { useMutation } from "@tanstack/react-query";
import type { LoginDto, RegisterDto } from "@/lib/api/types";
import { login, register } from "@/lib/api/auth";
import { setAccessToken } from "@/lib/auth/token";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ApiError } from "@/lib/api/http";

function errorMessage(err: unknown) {
  if (err instanceof ApiError) return err.message;
  if (err instanceof Error) return err.message;
  return "Request failed";
}

function pickToken(input: unknown) {
  if (!input || typeof input !== "object") return undefined;
  const maybe = input as { accessToken?: unknown; access_token?: unknown; token?: unknown };
  const token =
    (typeof maybe.accessToken === "string" && maybe.accessToken) ||
    (typeof maybe.access_token === "string" && maybe.access_token) ||
    (typeof maybe.token === "string" && maybe.token) ||
    undefined;
  return token;
}

export function useLoginMutation() {
  const router = useRouter();
  return useMutation({
    mutationFn: (input: LoginDto & { nextPath?: string }) =>
      login({ email: input.email, password: input.password }),
    onSuccess: (data, variables) => {
      const token = pickToken(data);
      if (!token) {
        toast.error("Login succeeded but no token was returned.");
        return;
      }
      setAccessToken(token);
      toast.success("Signed in");
      router.replace(variables.nextPath ?? "/dashboard");
    },
    onError: (err: unknown) => {
      toast.error(errorMessage(err) || "Login failed");
    },
  });
}

export function useRegisterMutation() {
  const router = useRouter();
  return useMutation({
    mutationFn: (input: RegisterDto & { nextPath?: string }) =>
      register({ email: input.email, password: input.password, name: input.name }),
    onSuccess: async (_user, variables) => {
      const tokenRes = await login({
        email: variables.email,
        password: variables.password,
      });
      const token = pickToken(tokenRes);
      if (!token) {
        toast.error("Account created but no token was returned.");
        return;
      }
      setAccessToken(token);
      toast.success("Account created");
      router.replace(variables.nextPath ?? "/dashboard");
    },
    onError: (err: unknown) => {
      toast.error(errorMessage(err) || "Registration failed");
    },
  });
}
