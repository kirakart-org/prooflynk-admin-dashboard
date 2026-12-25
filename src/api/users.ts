import { apiRequest } from "./client";
import type { AdminUserRow, DateRangeQuery, PaginatedResponse } from "./types";

export type UsersQuery = Partial<DateRangeQuery> & {
  q?: string;
  page?: number;
  page_size?: number;
};

export function getUsers(query: UsersQuery, signal?: AbortSignal) {
  return apiRequest<PaginatedResponse<AdminUserRow>>("/api/v1/admin/users", {
    query,
    signal,
  });
}
