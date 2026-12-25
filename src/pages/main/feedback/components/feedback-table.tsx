import type { AdminFeedbackRow } from "@/api/types";
import AdminTable from "@/components/shared/admin/admin-table";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDateTime } from "@/utils/format";
import { formatFeedbackCategory, previewMessage } from "../utils";
import RatingStars from "./rating-stars";

type FeedbackTableProps = {
  rows: AdminFeedbackRow[];
  isLoading: boolean;
  error: string | null;
  page: number;
  pageSize: number;
  total: number;
  hasActiveFilters: boolean;
  onRetry: () => void;
  onPageChange: (page: number) => void;
  onRowClick: (row: AdminFeedbackRow) => void;
};

export default function FeedbackTable({
  rows,
  isLoading,
  error,
  page,
  pageSize,
  total,
  hasActiveFilters,
  onRetry,
  onPageChange,
  onRowClick,
}: FeedbackTableProps) {
  return (
    <AdminTable
      columns={[
        {
          key: "id",
          header: "Feedback ID",
          render: (row) => row.feedback_id,
        },
        {
          key: "customer",
          header: "Customer",
          render: (row) => row.user_name || "—",
        },
        {
          key: "email",
          header: "Customer email",
          render: (row) => row.user_email || row.email || "—",
        },
        {
          key: "category",
          header: "Category",
          render: (row) => formatFeedbackCategory(row.category),
        },
        {
          key: "rating",
          header: "Rating",
          render: (row) => <RatingStars rating={row.rating} />,
        },
        {
          key: "message",
          header: "Message preview",
          render: (row) => (
            <span className="block max-w-xs truncate text-slate-300">
              {previewMessage(row.message)}
            </span>
          ),
        },
        {
          key: "contact",
          header: "Contact permission",
          render: (row) => (
            <Badge
              variant="light"
              color={row.contact_permission ? "success" : "gray"}
            >
              {row.contact_permission ? "Allowed" : "Not allowed"}
            </Badge>
          ),
        },
        {
          key: "date",
          header: "Submitted date",
          render: (row) => formatDisplayDateTime(row.created_at),
        },
        {
          key: "action",
          header: "Action",
          render: (row) => (
            <button
              type="button"
              className="text-sm font-medium text-[#8B5CF6] hover:underline"
              onClick={(event) => {
                event.stopPropagation();
                onRowClick(row);
              }}
            >
              View
            </button>
          ),
        },
      ]}
      rows={rows}
      isLoading={isLoading}
      error={error}
      emptyTitle={
        hasActiveFilters ? "No matching feedback" : "No feedback yet"
      }
      emptyDescription={
        hasActiveFilters
          ? "No feedback records match the current search or filters."
          : "Customer feedback will appear here after submissions are received."
      }
      onRetry={onRetry}
      page={page}
      pageSize={pageSize}
      total={total}
      onPageChange={onPageChange}
      onRowClick={onRowClick}
      getRowKey={(row) => row.feedback_id}
    />
  );
}
