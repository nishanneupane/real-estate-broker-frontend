"use client";

import { useSyncExternalStore } from "react";
import { getAccessToken, subscribeToTokenChanges } from "@/lib/auth/token";

function getSnapshot() {
  return getAccessToken();
}

function getServerSnapshot() {
  return undefined;
}

export function useAuthToken() {
  return useSyncExternalStore(subscribeToTokenChanges, getSnapshot, getServerSnapshot);
}

