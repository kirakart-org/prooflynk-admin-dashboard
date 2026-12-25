import type { FeedbackSummaryResponse } from "@/api/types";
import ErrorState from "@/components/shared/admin/error-state";
import KpiCard from "@/components/shared/admin/kpi-card";
import { ChatIcon, PieChartIcon, StarFilledIcon, StarIcon } from "@/icons";
import { formatNumber } from "@/utils/format";
import {
  formatFeedbackCategory,
  getMostRequestedCategory,
} from "../utils";

type FeedbackSummaryProps = {
  data: FeedbackSummaryResponse | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
};

export default function FeedbackSummary({
  data,
  isLoading,
  error,
  onRetry,
}: FeedbackSummaryProps) {
  if (error && !data) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  const fiveStar = data?.rating_distribution?.["5"] ?? 0;
  const topCategory = getMostRequestedCategory(data?.category_distribution);
  const average =
    data?.average_rating === null || data?.average_rating === undefined
      ? "—"
      : data.average_rating.toFixed(2);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard
        title="Total Feedback"
        value={formatNumber(data?.total_feedback ?? 0)}
        description="All matching customer feedback submissions."
        icon={<ChatIcon className="size-5" />}
        isLoading={isLoading}
        error={error}
      />
      <KpiCard
        title="Average Rating"
        value={average}
        description={
          data?.unrated_feedback
            ? `${formatNumber(data.unrated_feedback)} submissions have no rating.`
            : "Average of rated feedback only."
        }
        icon={<StarIcon className="size-5" />}
        isLoading={isLoading}
        error={error}
      />
      <KpiCard
        title="Five-Star Feedback"
        value={formatNumber(fiveStar)}
        description="Submissions rated 5 stars."
        icon={<StarFilledIcon className="size-5" />}
        isLoading={isLoading}
        error={error}
      />
      <KpiCard
        title="Most Requested Category"
        value={
          topCategory
            ? formatFeedbackCategory(topCategory.category)
            : "—"
        }
        description={
          topCategory
            ? `${formatNumber(topCategory.count)} submissions in this category.`
            : "No category data for the current filters."
        }
        icon={<PieChartIcon className="size-5" />}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
