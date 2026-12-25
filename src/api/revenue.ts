import { apiRequest } from "./client";
import type { DateRangeQuery, RevenueResponse } from "./types";

export type RevenueQuery = DateRangeQuery & {
  page?: number;
  page_size?: number;
};

export function getRevenue(query: RevenueQuery, signal?: AbortSignal) {
  return apiRequest<RevenueResponse>("/api/v1/admin/revenue", {
    query,
    signal,
  });
}
