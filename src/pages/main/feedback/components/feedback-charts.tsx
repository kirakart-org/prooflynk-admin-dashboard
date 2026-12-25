import type { FeedbackSummaryResponse } from "@/api/types";
import EmptyState from "@/components/shared/admin/empty-state";
import ErrorState from "@/components/shared/admin/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import ReactApexChart from "react-apexcharts";
import { FEEDBACK_CATEGORIES, formatFeedbackCategory } from "../utils";

type FeedbackChartsProps = {
  data: FeedbackSummaryResponse | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
};

const DONUT_COLORS = ["#635BFF", "#8B5CF6", "#22C55E", "#F59E0B", "#38BDF8", "#94A3B8"];

export default function FeedbackCharts({
  data,
  isLoading,
  error,
  onRetry,
}: FeedbackChartsProps) {
  const ratingLabels = ["1 star", "2 stars", "3 stars", "4 stars", "5 stars"];
  const ratingData = [1, 2, 3, 4, 5].map(
    (rating) => data?.rating_distribution?.[String(rating)] ?? 0,
  );
  const hasRatings = ratingData.some((value) => value > 0);

  const categoryEntries = useMemo(() => {
    const distribution = data?.category_distribution ?? {};
    const known = FEEDBACK_CATEGORIES.map((item) => ({
      label: item.label,
      value: distribution[item.value] ?? 0,
    }));
    const extras = Object.entries(distribution)
      .filter(
        ([key]) => !FEEDBACK_CATEGORIES.some((item) => item.value === key),
      )
      .map(([key, value]) => ({
        label: formatFeedbackCategory(key),
        value,
      }));
    return [...known, ...extras].filter((item) => item.value > 0);
  }, [data]);

  const barOptions: ApexOptions = {
    chart: {
      fontFamily: "Outfit, sans-serif",
      toolbar: { show: false },
    },
    colors: ["#635BFF"],
    dataLabels: { enabled: false },
    plotOptions: {
      bar: { borderRadius: 6, columnWidth: "45%" },
    },
    grid: {
      borderColor: "#253247",
      strokeDashArray: 4,
    },
    xaxis: {
      categories: ratingLabels,
      labels: { style: { colors: "#94A3B8", fontSize: "12px" } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: { colors: "#94A3B8", fontSize: "12px" },
        formatter: (value) => String(Math.round(value ?? 0)),
      },
    },
    tooltip: { theme: "dark" },
  };

  const donutOptions: ApexOptions = {
    chart: {
      fontFamily: "Outfit, sans-serif",
      toolbar: { show: false },
    },
    labels: categoryEntries.map((item) => item.label),
    colors: DONUT_COLORS,
    legend: {
      position: "bottom",
      labels: { colors: "#94A3B8" },
    },
    dataLabels: { enabled: false },
    stroke: { colors: ["#151F30"] },
    tooltip: { theme: "dark" },
    plotOptions: {
      pie: {
        donut: {
          size: "68%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Feedback",
              color: "#94A3B8",
              formatter: () => String(data?.total_feedback ?? 0),
            },
          },
        },
      },
    },
  };

  if (error && !data) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div className="rounded-2xl border border-[#253247] bg-[#151F30] p-5">
        <h3 className="text-base font-medium text-slate-50">
          Rating distribution
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Feedback count for each star rating.
        </p>
        {isLoading ? (
          <Skeleton className="mt-4 h-72 w-full bg-white/10" />
        ) : !hasRatings ? (
          <div className="mt-4">
            <EmptyState
              title="No rated feedback"
              description="No star ratings are available for the current filters."
            />
          </div>
        ) : (
          <ReactApexChart
            options={barOptions}
            series={[{ name: "Feedback", data: ratingData }]}
            type="bar"
            height={288}
          />
        )}
      </div>

      <div className="rounded-2xl border border-[#253247] bg-[#151F30] p-5">
        <h3 className="text-base font-medium text-slate-50">
          Category distribution
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Share of feature requests, bugs, improvements and other topics.
        </p>
        {isLoading ? (
          <Skeleton className="mt-4 h-72 w-full bg-white/10" />
        ) : categoryEntries.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title="No category data"
              description="No feedback categories are available for the current filters."
            />
          </div>
        ) : (
          <ReactApexChart
            options={donutOptions}
            series={categoryEntries.map((item) => item.value)}
            type="donut"
            height={288}
          />
        )}
      </div>
    </div>
  );
}
