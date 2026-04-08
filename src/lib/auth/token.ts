"use client";

import Cookies from "js-cookie";

const KEY = "access_token";
const EVT = "evergreen-token";

export function getAccessToken() {
  if (typeof window === "undefined") return undefined;
  const raw = window.localStorage.getItem(KEY) ?? Cookies.get(KEY);
  if (!raw) return undefined;
  if (raw === "undefined" || raw === "null") return undefined;
  return raw;
}

export function setAccessToken(token: string) {
  window.localStorage.setItem(KEY, token);
  Cookies.set(KEY, token, { sameSite: "lax" });
  window.dispatchEvent(new Event(EVT));
}

export function clearAccessToken() {
  window.localStorage.removeItem(KEY);
  Cookies.remove(KEY);
  window.dispatchEvent(new Event(EVT));
}

export function subscribeToTokenChanges(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(EVT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVT, handler);
    window.removeEventListener("storage", handler);
  };
}
