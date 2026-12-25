import { apiRequest } from "./client";
import type { SubscriptionsResponse } from "./types";

export type SubscriptionsQuery = {
  status?: string;
  plan_code?: string;
  page?: number;
  page_size?: number;
};

export function getSubscriptions(
  query: SubscriptionsQuery,
  signal?: AbortSignal,
) {
  return apiRequest<SubscriptionsResponse>("/api/v1/admin/subscriptions", {
    query,
    signal,
  });
}
