export type JwtPayload = {
  sub?: string | number;
  userId?: number;
  email?: string;
  name?: string;
  role?: string;
  iat?: number;
  exp?: number;
};

function base64UrlToString(input: string) {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = base64.length % 4;
  const padded = pad ? base64 + "=".repeat(4 - pad) : base64;
  if (typeof window === "undefined") return "";
  return decodeURIComponent(
    Array.prototype.map
      .call(atob(padded), (c: string) =>
        `%${c.charCodeAt(0).toString(16).padStart(2, "0")}`,
      )
      .join(""),
  );
}

export function parseJwtPayload(token?: string | null): JwtPayload | undefined {
  if (!token) return undefined;
  const parts = token.split(".");
  if (parts.length < 2) return undefined;
  try {
    const json = base64UrlToString(parts[1]!);
    return JSON.parse(json) as JwtPayload;
  } catch {
    return undefined;
  }
}

