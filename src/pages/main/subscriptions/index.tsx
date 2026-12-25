import { getSubscriptions } from "@/api/subscriptions";
import AdminTable from "@/components/shared/admin/admin-table";
import PageToolbar from "@/components/shared/admin/page-toolbar";
import StatusBadge from "@/components/shared/admin/status-badge";
import { PageMeta } from "@/components/shared/page-meta";
import { Input } from "@/components/ui/input";
import { useAdminQuery } from "@/hooks/use-admin-query";
import { formatDisplayDate, formatNumber } from "@/utils/format";
import { useState } from "react";

export default function SubscriptionsPage() {
  const [status, setStatus] = useState("");
  const [planCode, setPlanCode] = useState("");
  const [appliedPlan, setAppliedPlan] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const subscriptions = useAdminQuery(
    (signal) =>
      getSubscriptions(
        {
          status: status || undefined,
          plan_code: appliedPlan || undefined,
          page,
          page_size: pageSize,
        },
        signal,
      ),
    [status, appliedPlan, page],
  );

  const distribution = subscriptions.data?.distribution ?? {};

  return (
    <>
      <PageMeta
        title="Subscriptions | Prooflynk Super Admin"
        description="Review Prooflynk subscriptions."
      />
      <PageToolbar
        title="Subscriptions"
        description="Filter subscriptions by status and plan code."
        onRefresh={subscriptions.reload}
      />

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {Object.entries(distribution).map(([key, count]) => (
          <div
            key={key}
            className="rounded-xl border border-[#253247] bg-[#151F30] px-4 py-3"
          >
            <p className="text-xs tracking-wide text-slate-400 uppercase">{key}</p>
            <p className="mt-1 text-lg font-semibold text-slate-50">
              {formatNumber(count)}
            </p>
          </div>
        ))}
      </div>

      <form
        className="mb-4 flex flex-col gap-3 lg:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          setPage(1);
          setAppliedPlan(planCode.trim());
        }}
      >
        <select
          value={status}
          onChange={(event) => {
            setPage(1);
            setStatus(event.target.value);
          }}
          className="h-11 rounded-[10px] border border-[#253247] bg-[#151F30] px-3 text-sm text-slate-100"
        >
          <option value="">All statuses</option>
          {Object.keys(distribution).map((key) => (
            <option key={key} value={key}>
              {key}
            </option>
          ))}
        </select>
        <Input
          value={planCode}
          onChange={(event) => setPlanCode(event.target.value)}
          placeholder="Filter by plan code"
          className="border-[#253247] bg-[#151F30] text-slate-100 lg:max-w-xs"
        />
        <button
          type="submit"
          className="h-11 rounded-[10px] bg-[#635BFF] px-4 text-sm font-medium text-white hover:bg-[#564ee6]"
        >
          Apply filters
        </button>
      </form>

      <AdminTable
        columns={[
          {
            key: "customer",
            header: "Customer",
            render: (row) => (
              <div>
                <p>{row.user_name}</p>
                <p className="text-xs text-slate-400">{row.user_email}</p>
              </div>
            ),
          },
          {
            key: "plan",
            header: "Plan",
            render: (row) => row.plan_code || "—",
          },
          {
            key: "status",
            header: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            key: "trial",
            header: "Trial end",
            render: (row) => formatDisplayDate(row.trial_end),
          },
          {
            key: "period",
            header: "Billing period",
            render: (row) =>
              `${formatDisplayDate(row.current_start)} – ${formatDisplayDate(row.current_end)}`,
          },
          {
            key: "cancel",
            header: "Cancellation",
            render: (row) =>
              row.cancel_at_cycle_end ? "Cancels at cycle end" : "Renews",
          },
        ]}
        rows={subscriptions.data?.items ?? []}
        isLoading={subscriptions.isLoading}
        error={subscriptions.error}
        emptyTitle="No subscriptions found"
        emptyDescription="No subscriptions match the current filters."
        onRetry={subscriptions.reload}
        page={subscriptions.data?.page ?? page}
        pageSize={subscriptions.data?.page_size ?? pageSize}
        total={subscriptions.data?.total ?? 0}
        onPageChange={setPage}
      />
    </>
  );
}
