"use client";

import { useAuthToken } from "@/lib/auth/use-auth-token";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthGuardClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAuthToken();

  useEffect(() => {
    if (!token) {
      const next = encodeURIComponent(pathname || "/dashboard");
      router.replace(`/login?next=${next}`);
    }
  }, [router, token, pathname]);

  if (!token) return null;
  return <>{children}</>;
}
