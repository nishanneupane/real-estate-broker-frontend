"use client";

import { Shield, LogOut, User2 } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthToken } from "@/lib/auth/use-auth-token";
import { parseJwtPayload } from "@/lib/auth/jwt";
import { clearAccessToken } from "@/lib/auth/token";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function AppNavbar({ className }: { className?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAuthToken();
  const payload = useMemo(() => parseJwtPayload(token), [token]);

  const name = payload?.name ?? payload?.email ?? "Buyer";
  const role = payload?.role ?? "BUYER";
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <header
      className={cn(
        "sticky top-0 z-20 border-b border-white/10 bg-white/70 backdrop-blur-xl",
        "shadow-[0_1px_0_0_rgba(24,24,27,0.04),0_12px_40px_-24px_rgba(24,24,27,0.28)]",
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="group inline-flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm ring-1 ring-white/15 transition group-hover:shadow-md">
            <Shield className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-zinc-950">Evergreen</div>
            <div className="text-xs text-zinc-500">Real estate</div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/properties"
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "border border-zinc-200/70 bg-white/70 shadow-sm hover:bg-white",
            )}
          >
            Explore
          </Link>

          {token ? (
            <Link
              href="/dashboard"
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "border border-zinc-200/70 bg-white/70 shadow-sm hover:bg-white",
              )}
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href={`/login?next=${encodeURIComponent(pathname ?? "/properties")}`}
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "border border-zinc-200/70 bg-white/70 shadow-sm hover:bg-white",
              )}
            >
              Login
            </Link>
          )}

          {token ? (
            <>
              <Badge variant="secondary" className="hidden sm:inline-flex">
                {role}
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger className="outline-none">
                  <div className="flex cursor-pointer items-center gap-3 rounded-2xl border border-zinc-200/70 bg-white/70 px-3 py-2 shadow-sm transition hover:bg-white hover:shadow-md">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-emerald-50 text-emerald-700">
                        {initials || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden text-left sm:block">
                      <div className="text-sm font-medium text-zinc-900">
                        {name}
                      </div>
                      <div className="text-xs text-zinc-500">Account</div>
                    </div>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex items-center gap-2">
                      <User2 className="h-4 w-4" />
                      Account
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => {
                        clearAccessToken();
                        router.replace("/login");
                      }}
                      className="gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
