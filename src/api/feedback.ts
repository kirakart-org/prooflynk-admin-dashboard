import { apiRequest } from "./client";
import type {
  AdminFeedbackRow,
  DateRangeQuery,
  FeedbackListResponse,
  FeedbackSummaryResponse,
  UserFeedbackResponse,
} from "./types";

export type FeedbackSummaryQuery = Partial<DateRangeQuery> & {
  category?: string;
};

export type FeedbackListQuery = Partial<DateRangeQuery> & {
  q?: string;
  category?: string;
  rating?: number;
  page?: number;
  page_size?: number;
};

export type UserFeedbackQuery = {
  page?: number;
  page_size?: number;
};

export function getFeedbackSummary(
  query: FeedbackSummaryQuery = {},
  signal?: AbortSignal,
) {
  return apiRequest<FeedbackSummaryResponse>("/api/v1/admin/feedback/summary", {
    query,
    signal,
  });
}

export function getFeedbackList(
  query: FeedbackListQuery,
  signal?: AbortSignal,
) {
  return apiRequest<FeedbackListResponse>("/api/v1/admin/feedback", {
    query,
    signal,
  });
}

export function getFeedbackDetails(feedbackId: number, signal?: AbortSignal) {
  return apiRequest<AdminFeedbackRow>(
    `/api/v1/admin/feedback/${feedbackId}`,
    { signal },
  );
}

export function getUserFeedback(
  userId: number,
  query: UserFeedbackQuery = {},
  signal?: AbortSignal,
) {
  return apiRequest<UserFeedbackResponse>(
    `/api/v1/admin/users/${userId}/feedback`,
    { query, signal },
  );
}
