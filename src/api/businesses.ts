import { apiRequest } from "./client";
import type { AdminBusinessRow, PaginatedResponse } from "./types";

export type BusinessesQuery = {
  q?: string;
  published?: boolean;
  page?: number;
  page_size?: number;
};

export function getBusinesses(query: BusinessesQuery, signal?: AbortSignal) {
  return apiRequest<PaginatedResponse<AdminBusinessRow>>(
    "/api/v1/admin/businesses",
    { query, signal },
  );
}
