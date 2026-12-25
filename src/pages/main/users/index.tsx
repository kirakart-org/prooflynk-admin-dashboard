import { getUsers } from "@/api/users";
import AdminTable from "@/components/shared/admin/admin-table";
import DateRangeFilter from "@/components/shared/admin/date-range-filter";
import PageToolbar from "@/components/shared/admin/page-toolbar";
import { PageMeta } from "@/components/shared/page-meta";
import { Input } from "@/components/ui/input";
import { useDateRange } from "@/contexts/date-range-context";
import { useAdminQuery } from "@/hooks/use-admin-query";
import { formatDisplayDateTime, formatNumber } from "@/utils/format";
import { useState } from "react";

export default function UsersPage() {
  const { fromDate, toDate, timezoneName } = useDateRange();
  const [q, setQ] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const users = useAdminQuery(
    (signal) =>
      getUsers(
        {
          q: search || undefined,
          page,
          page_size: pageSize,
          from_date: fromDate,
          to_date: toDate,
          timezone_name: timezoneName,
        },
        signal,
      ),
    [search, page, fromDate, toDate, timezoneName],
  );

  return (
    <>
      <PageMeta
        title="Users | Prooflynk Super Admin"
        description="Manage Prooflynk user accounts."
      />
      <PageToolbar
        title="Users"
        description="Search and review registered Prooflynk accounts."
        onRefresh={users.reload}
        actions={<DateRangeFilter />}
      />
      <form
        className="mb-4 flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          setPage(1);
          setSearch(q.trim());
        }}
      >
        <Input
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Search by name or email"
          className="border-[#253247] bg-[#151F30] text-slate-100 sm:max-w-sm"
        />
        <button
          type="submit"
          className="h-11 rounded-[10px] bg-[#635BFF] px-4 text-sm font-medium text-white hover:bg-[#564ee6]"
        >
          Search
        </button>
      </form>
      <AdminTable
        columns={[
          { key: "id", header: "User ID", render: (row) => row.id },
          { key: "name", header: "Name", render: (row) => row.name || "—" },
          { key: "email", header: "Email", render: (row) => row.email },
          {
            key: "provider",
            header: "Auth provider",
            render: (row) => row.auth_provider || "—",
          },
          {
            key: "created",
            header: "Registered",
            render: (row) => formatDisplayDateTime(row.created_at),
          },
          {
            key: "businesses",
            header: "Businesses",
            render: (row) => formatNumber(row.business_count),
          },
        ]}
        rows={users.data?.items ?? []}
        isLoading={users.isLoading}
        error={users.error}
        emptyTitle="No users found"
        emptyDescription="No accounts match the current search or date filters."
        onRetry={users.reload}
        page={users.data?.page ?? page}
        pageSize={users.data?.page_size ?? pageSize}
        total={users.data?.total ?? 0}
        onPageChange={setPage}
      />
    </>
  );
}
