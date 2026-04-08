import { API_URL } from "@/lib/api/config";
import { getAccessToken } from "@/lib/auth/token";

export class ApiError extends Error {
  status: number;
  details?: unknown;
  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

async function parseJsonSafe(res: Response) {
  const text = await res.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function apiFetch<TResponse>(
  path: string,
  init?: RequestInit & { json?: unknown; auth?: boolean },
): Promise<TResponse> {
  const url = path.startsWith("http") ? path : `${API_URL}${path}`;
  const token = init?.auth === false ? undefined : getAccessToken();

  const headers = new Headers(init?.headers);
  if (!headers.has("Accept")) headers.set("Accept", "application/json");
  if (init?.json !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(url, {
    ...init,
    headers,
    body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
  });

  if (!res.ok) {
    const details = await parseJsonSafe(res);
    const messageFromObject =
      typeof details === "object" &&
      details !== null &&
      "message" in details &&
      typeof (details as { message?: unknown }).message === "string"
        ? (details as { message: string }).message
        : undefined;
    const message =
      messageFromObject ||
      (typeof details === "string" ? details : undefined) ||
      `Request failed (${res.status})`;
    throw new ApiError(message, res.status, details);
  }

  return (await parseJsonSafe(res)) as TResponse;
}
