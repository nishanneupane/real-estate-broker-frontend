import { apiFetch } from "./http";
import type { FavouriteDto } from "./types";

export function getMyFavourites() {
  return apiFetch<FavouriteDto[]>("/favourites", { method: "GET" });
}

export function addFavourite(propertyId: number) {
  return apiFetch<FavouriteDto>(`/favourites/${propertyId}`, { method: "POST" });
}

export function removeFavourite(propertyId: number) {
  return apiFetch<void>(`/favourites/${propertyId}`, { method: "DELETE" });
}

