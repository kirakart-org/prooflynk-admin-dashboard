import { getUserFeedback } from "@/api/feedback";
import EmptyState from "@/components/shared/admin/empty-state";
import ErrorState from "@/components/shared/admin/error-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminQuery } from "@/hooks/use-admin-query";
import { formatDisplayDateTime } from "@/utils/format";
import { useState } from "react";
import { formatFeedbackCategory } from "../utils";
import RatingStars from "./rating-stars";

type CustomerFeedbackHistoryProps = {
  userId: number;
  onBack: () => void;
};

export default function CustomerFeedbackHistory({
  userId,
  onBack,
}: CustomerFeedbackHistoryProps) {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const history = useAdminQuery(
    (signal) => getUserFeedback(userId, { page, page_size: pageSize }, signal),
    [userId, page],
  );

  const totalPages = Math.max(1, history.data?.total_pages ?? 1);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-medium text-slate-50">
            Customer feedback history
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            {history.data?.user.user_name || "Customer"} ·{" "}
            {history.data?.user.user_email || "No email"}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="border-[#253247] bg-transparent text-slate-200"
          onClick={onBack}
        >
          Back
        </Button>
      </div>

      {history.isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full bg-white/10" />
          <Skeleton className="h-24 w-full bg-white/10" />
        </div>
      ) : history.error ? (
        <ErrorState message={history.error} onRetry={history.reload} />
      ) : (history.data?.items.length ?? 0) === 0 ? (
        <EmptyState
          title="No feedback history"
          description="This customer has not submitted any feedback."
        />
      ) : (
        <div className="space-y-3">
          {history.data?.items.map((item) => (
            <article
              key={item.feedback_id}
              className="rounded-xl border border-[#253247] bg-[#0B1120] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-slate-100">
                  {formatFeedbackCategory(item.category)}
                </p>
                <RatingStars rating={item.rating} />
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-300">
                {item.message || "—"}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                {formatDisplayDateTime(item.created_at)}
              </p>
            </article>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="border-[#253247] bg-transparent text-slate-200"
          disabled={page <= 1 || history.isLoading}
          onClick={() => setPage((value) => value - 1)}
        >
          Previous
        </Button>
        <span className="text-sm text-slate-400">
          Page {page} of {totalPages}
        </span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="border-[#253247] bg-transparent text-slate-200"
          disabled={page >= totalPages || history.isLoading}
          onClick={() => setPage((value) => value + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
