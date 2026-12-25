import { getOverview, getAnalyticsTrends } from "@/api/dashboard";
import { getSubscriptions } from "@/api/subscriptions";
import DateRangeFilter from "@/components/shared/admin/date-range-filter";
import ErrorState from "@/components/shared/admin/error-state";
import KpiCard from "@/components/shared/admin/kpi-card";
import PageToolbar from "@/components/shared/admin/page-toolbar";
import TrendChart from "@/components/shared/admin/trend-chart";
import { PageMeta } from "@/components/shared/page-meta";
import { useAuth } from "@/contexts/auth-context";
import { useDateRange } from "@/contexts/date-range-context";
import { useAdminQuery } from "@/hooks/use-admin-query";
import {
  DollarIcon,
  EyeIcon,
  GroupIcon,
  PageIcon,
  PieChartIcon,
  ShootingStarIcon,
  UserCircleIcon,
  BoxIcon,
} from "@/icons";
import { formatCurrency, formatNumber } from "@/utils/format";

export default function OverviewPage() {
  const { admin } = useAuth();
  const { fromDate, toDate, timezoneName } = useDateRange();
  const query = { from_date: fromDate, to_date: toDate, timezone_name: timezoneName };

  const overview = useAdminQuery(
    (signal) => getOverview(query, signal),
    [fromDate, toDate, timezoneName],
  );
  const trends = useAdminQuery(
    (signal) => getAnalyticsTrends(query, signal),
    [fromDate, toDate, timezoneName],
  );
  const subscriptions = useAdminQuery(
    (signal) => getSubscriptions({ page: 1, page_size: 1 }, signal),
    [],
  );

  const kpis = overview.data?.kpis;
  const series = trends.data?.series;
  const distribution = subscriptions.data?.distribution ?? {};

  const refreshAll = () => {
    overview.reload();
    trends.reload();
    subscriptions.reload();
  };

  return (
    <>
      <PageMeta
        title="Overview | Prooflynk Super Admin"
        description="Prooflynk platform overview for super administrators."
      />
      <PageToolbar
        title="Overview"
        description={`Welcome back${admin?.name ? `, ${admin.name}` : ""}. Metrics below come from the live admin API.`}
        onRefresh={refreshAll}
        actions={<DateRangeFilter />}
      />

      {overview.error && !overview.data ? (
        <ErrorState message={overview.error} onRetry={overview.reload} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            title="Total Users"
            value={formatNumber(kpis?.total_users)}
            description="All registered Prooflynk accounts."
            icon={<GroupIcon className="size-5" />}
            isLoading={overview.isLoading}
            error={overview.error}
          />
          <KpiCard
            title="New Users"
            value={formatNumber(kpis?.new_users_in_period)}
            description="Accounts created in the selected period."
            icon={<UserCircleIcon className="size-5" />}
            isLoading={overview.isLoading}
            error={overview.error}
          />
          <KpiCard
            title="Total Businesses"
            value={formatNumber(kpis?.total_businesses)}
            description="All business pages on the platform."
            icon={<BoxIcon className="size-5" />}
            isLoading={overview.isLoading}
            error={overview.error}
          />
          <KpiCard
            title="Published Businesses"
            value={formatNumber(kpis?.published_businesses)}
            description={`${formatNumber(kpis?.businesses_published_in_period)} published in this period.`}
            icon={<PageIcon className="size-5" />}
            isLoading={overview.isLoading}
            error={overview.error}
          />
          <KpiCard
            title="Active Subscriptions"
            value={formatNumber(kpis?.active_subscriptions)}
            description="Subscriptions currently in active status."
            icon={<ShootingStarIcon className="size-5" />}
            isLoading={overview.isLoading}
            error={overview.error}
          />
          <KpiCard
            title="Trialing Subscriptions"
            value={formatNumber(kpis?.trialing_subscriptions)}
            description="Subscriptions currently in trial."
            icon={<PieChartIcon className="size-5" />}
            isLoading={overview.isLoading}
            error={overview.error}
          />
          <KpiCard
            title="Page Views"
            value={formatNumber(kpis?.page_views_in_period)}
            description="Raw page view events in the selected period."
            icon={<EyeIcon className="size-5" />}
            isLoading={overview.isLoading}
            error={overview.error}
          />
          <KpiCard
            title="Revenue"
            value={formatCurrency(kpis?.revenue_in_period, kpis?.currency)}
            description="Successful captured/paid payments in this period. Not net profit."
            icon={<DollarIcon className="size-5" />}
            isLoading={overview.isLoading}
            error={overview.error}
          />
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        {trends.error && !trends.data ? (
          <div className="xl:col-span-2">
            <ErrorState message={trends.error} onRetry={trends.reload} />
          </div>
        ) : (
          <>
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
              type="line"
              labels={series?.revenue_inr.labels ?? []}
              data={series?.revenue_inr.data ?? []}
              color="#F59E0B"
              isLoading={trends.isLoading}
              valueFormatter={(value) => formatCurrency(value, "INR")}
            />
          </>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#253247] bg-[#151F30] p-5">
          <h3 className="text-base font-medium text-slate-50">
            Subscription overview
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Status counts from the subscriptions API.
          </p>
          {subscriptions.error ? (
            <p className="mt-4 text-sm text-red-400">{subscriptions.error}</p>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3">
              {Object.keys(distribution).length === 0 &&
              !subscriptions.isLoading ? (
                <p className="col-span-2 text-sm text-slate-400">
                  No subscription status data returned.
                </p>
              ) : (
                Object.entries(distribution).map(([status, count]) => (
                  <div
                    key={status}
                    className="rounded-xl border border-[#253247] bg-[#0B1120] px-4 py-3"
                  >
                    <p className="text-xs tracking-wide text-slate-400 uppercase">
                      {status}
                    </p>
                    <p className="mt-1 text-xl font-semibold text-slate-50">
                      {formatNumber(count)}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#253247] bg-[#151F30] p-5">
          <h3 className="text-base font-medium text-slate-50">Revenue summary</h3>
          <p className="mt-1 text-sm text-slate-400">
            Successful payments only. Gross captured amounts are not net profit.
          </p>
          <dl className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-[#253247] bg-[#0B1120] px-4 py-3">
              <dt className="text-sm text-slate-400">Successful amount</dt>
              <dd className="text-sm font-medium text-slate-50">
                {formatCurrency(kpis?.revenue_in_period, kpis?.currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#253247] bg-[#0B1120] px-4 py-3">
              <dt className="text-sm text-slate-400">Successful payments</dt>
              <dd className="text-sm font-medium text-slate-50">
                {formatNumber(kpis?.successful_payments_in_period)}
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#253247] bg-[#0B1120] px-4 py-3">
              <dt className="text-sm text-slate-400">Currency</dt>
              <dd className="text-sm font-medium text-slate-50">
                {kpis?.currency ?? "—"}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-[#253247] bg-[#151F30] p-5">
        <h3 className="text-base font-medium text-slate-50">Recent activity</h3>
        <p className="mt-2 text-sm text-slate-400">
          Integration-ready placeholder. The current admin API does not expose a
          recent activity feed.
        </p>
      </div>
    </>
  );
}
