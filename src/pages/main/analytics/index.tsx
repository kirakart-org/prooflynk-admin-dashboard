import { getAnalyticsTrends } from "@/api/dashboard";
import DateRangeFilter from "@/components/shared/admin/date-range-filter";
import ErrorState from "@/components/shared/admin/error-state";
import PageToolbar from "@/components/shared/admin/page-toolbar";
import TrendChart from "@/components/shared/admin/trend-chart";
import { PageMeta } from "@/components/shared/page-meta";
import { useDateRange } from "@/contexts/date-range-context";
import { useAdminQuery } from "@/hooks/use-admin-query";
import { formatCurrency } from "@/utils/format";

export default function AnalyticsPage() {
  const { fromDate, toDate, timezoneName } = useDateRange();
  const trends = useAdminQuery(
    (signal) =>
      getAnalyticsTrends(
        {
          from_date: fromDate,
          to_date: toDate,
          timezone_name: timezoneName,
        },
        signal,
      ),
    [fromDate, toDate, timezoneName],
  );

  const series = trends.data?.series;

  return (
    <>
      <PageMeta
        title="Analytics | Prooflynk Super Admin"
        description="Prooflynk analytics trends for super administrators."
      />
      <PageToolbar
        title="Analytics"
        description="Trend series are loaded from /api/v1/admin/analytics/trends."
        onRefresh={trends.reload}
        actions={<DateRangeFilter />}
      />
      {trends.error && !trends.data ? (
        <ErrorState message={trends.error} onRetry={trends.reload} />
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <TrendChart
            title="New Users Trend"
            description="Daily account registrations."
            type="line"
            labels={series?.new_users.labels ?? []}
            data={series?.new_users.data ?? []}
            color="#635BFF"
            isLoading={trends.isLoading}
          />
          <TrendChart
            title="Published Businesses Trend"
            description="Daily businesses published."
            type="bar"
            labels={series?.businesses_published.labels ?? []}
            data={series?.businesses_published.data ?? []}
            color="#8B5CF6"
            isLoading={trends.isLoading}
          />
          <TrendChart
            title="Page Views Trend"
            description="Daily raw page view events."
            type="area"
            labels={series?.page_views.labels ?? []}
            data={series?.page_views.data ?? []}
            color="#22C55E"
            isLoading={trends.isLoading}
          />
          <TrendChart
            title="Revenue Trend"
            description="Daily successful payment amounts in INR."
            type="area"
            labels={series?.revenue_inr.labels ?? []}
            data={series?.revenue_inr.data ?? []}
            color="#F59E0B"
            isLoading={trends.isLoading}
            valueFormatter={(value) => formatCurrency(value, "INR")}
          />
        </div>
      )}
    </>
  );
}
