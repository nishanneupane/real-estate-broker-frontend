import type { AuthTokenDto, LoginDto, RegisterDto, UserDto } from "./types";
import { apiFetch } from "./http";

export function login(dto: LoginDto) {
  return apiFetch<AuthTokenDto>("/auth/login", { method: "POST", json: dto });
}

export function register(dto: RegisterDto) {
  return apiFetch<UserDto>("/auth/register", { method: "POST", json: dto });
}

