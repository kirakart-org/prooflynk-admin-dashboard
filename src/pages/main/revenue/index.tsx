import { getRevenue } from "@/api/revenue";
import AdminTable from "@/components/shared/admin/admin-table";
import DateRangeFilter from "@/components/shared/admin/date-range-filter";
import ErrorState from "@/components/shared/admin/error-state";
import PageToolbar from "@/components/shared/admin/page-toolbar";
import StatusBadge from "@/components/shared/admin/status-badge";
import { PageMeta } from "@/components/shared/page-meta";
import { useDateRange } from "@/contexts/date-range-context";
import { useAdminQuery } from "@/hooks/use-admin-query";
import {
  formatCurrency,
  formatDisplayDateTime,
  formatNumber,
} from "@/utils/format";
import { useState } from "react";

export default function RevenuePage() {
  const { fromDate, toDate, timezoneName } = useDateRange();
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const revenue = useAdminQuery(
    (signal) =>
      getRevenue(
        {
          from_date: fromDate,
          to_date: toDate,
          timezone_name: timezoneName,
          page,
          page_size: pageSize,
        },
        signal,
      ),
    [fromDate, toDate, timezoneName, page],
  );

  const summary = revenue.data?.summary;

  return (
    <>
      <PageMeta
        title="Payments & Revenue | Prooflynk Super Admin"
        description="Review Prooflynk subscription payments."
      />
      <PageToolbar
        title="Payments & Revenue"
        description="Successful payment totals are gross captured amounts, not net profit."
        onRefresh={revenue.reload}
        actions={<DateRangeFilter />}
      />

      {revenue.error && !revenue.data ? (
        <ErrorState message={revenue.error} onRetry={revenue.reload} />
      ) : (
        <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-[#253247] bg-[#151F30] px-4 py-4">
            <p className="text-sm text-slate-400">Successful payment amount</p>
            <p className="mt-2 text-2xl font-semibold text-slate-50">
              {formatCurrency(
                summary?.gross_successful_amount,
                summary?.currency,
              )}
            </p>
          </div>
          <div className="rounded-xl border border-[#253247] bg-[#151F30] px-4 py-4">
            <p className="text-sm text-slate-400">Successful payments</p>
            <p className="mt-2 text-2xl font-semibold text-slate-50">
              {formatNumber(summary?.successful_payments)}
            </p>
          </div>
          <div className="rounded-xl border border-[#253247] bg-[#151F30] px-4 py-4">
            <p className="text-sm text-slate-400">Other status payments</p>
            <p className="mt-2 text-2xl font-semibold text-slate-50">
              {formatNumber(summary?.other_status_payments)}
            </p>
          </div>
        </div>
      )}

      <AdminTable
        columns={[
          { key: "id", header: "Payment ID", render: (row) => row.id },
          {
            key: "customer",
            header: "Customer ID",
            render: (row) => row.user_id,
          },
          {
            key: "subscription",
            header: "Subscription ID",
            render: (row) => row.subscription_id ?? "—",
          },
          {
            key: "razorpay",
            header: "Razorpay payment ID",
            render: (row) => row.razorpay_payment_id || "—",
          },
          {
            key: "amount",
            header: "Amount",
            render: (row) => formatCurrency(row.amount, row.currency),
          },
          {
            key: "currency",
            header: "Currency",
            render: (row) => row.currency,
          },
          {
            key: "status",
            header: "Status",
            render: (row) => <StatusBadge status={row.status} />,
          },
          {
            key: "date",
            header: "Payment date",
            render: (row) => formatDisplayDateTime(row.created_at),
          },
        ]}
        rows={revenue.data?.items ?? []}
        isLoading={revenue.isLoading}
        error={revenue.error}
        emptyTitle="No payments found"
        emptyDescription="No payment records exist for the selected date range."
        onRetry={revenue.reload}
        page={revenue.data?.page ?? page}
        pageSize={revenue.data?.page_size ?? pageSize}
        total={revenue.data?.total ?? 0}
        onPageChange={setPage}
      />
    </>
  );
}
