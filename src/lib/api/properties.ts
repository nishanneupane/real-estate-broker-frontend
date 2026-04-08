import { apiFetch } from "./http";
import type {
  CreatePropertyDto,
  ListPropertiesQueryDto,
  PropertyDto,
  UpdatePropertyDto,
} from "./types";

function toQuery(query?: ListPropertiesQueryDto) {
  if (!query) return "";
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  if (query.offset !== undefined) params.set("offset", String(query.offset));
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function listProperties(query?: ListPropertiesQueryDto) {
  return apiFetch<PropertyDto[]>(`/properties${toQuery(query)}`, { method: "GET", auth: false });
}

export function getProperty(id: number) {
  return apiFetch<PropertyDto>(`/properties/${id}`, { method: "GET", auth: false });
}

export function createProperty(dto: CreatePropertyDto) {
  return apiFetch<PropertyDto>("/properties", { method: "POST", json: dto });
}

export function updateProperty(id: number, dto: UpdatePropertyDto) {
  return apiFetch<PropertyDto>(`/properties/${id}`, { method: "PATCH", json: dto });
}

export function deleteProperty(id: number) {
  return apiFetch<PropertyDto>(`/properties/${id}`, { method: "DELETE" });
}

