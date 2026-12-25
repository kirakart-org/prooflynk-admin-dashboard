import { apiRequest } from "./client";
import type { DateRangeQuery, OverviewResponse, TrendsResponse } from "./types";

export function getOverview(query: DateRangeQuery, signal?: AbortSignal) {
  return apiRequest<OverviewResponse>("/api/v1/admin/overview", {
    query,
    signal,
  });
}

export function getAnalyticsTrends(query: DateRangeQuery, signal?: AbortSignal) {
  return apiRequest<TrendsResponse>("/api/v1/admin/analytics/trends", {
    query,
    signal,
  });
}
