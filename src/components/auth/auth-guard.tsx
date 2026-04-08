"use client";

import dynamic from "next/dynamic";

export const AuthGuard = dynamic(() => import("./auth-guard-client"), {
  ssr: false,
});
