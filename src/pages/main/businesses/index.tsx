import { getBusinesses } from "@/api/businesses";
import AdminTable from "@/components/shared/admin/admin-table";
import PageToolbar from "@/components/shared/admin/page-toolbar";
import StatusBadge from "@/components/shared/admin/status-badge";
import { PageMeta } from "@/components/shared/page-meta";
import { Input } from "@/components/ui/input";
import { useAdminQuery } from "@/hooks/use-admin-query";
import { formatDisplayDateTime } from "@/utils/format";
import { useState } from "react";

export default function BusinessesPage() {
  const [q, setQ] = useState("");
  const [search, setSearch] = useState("");
  const [published, setPublished] = useState<"all" | "true" | "false">("all");
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const businesses = useAdminQuery(
    (signal) =>
      getBusinesses(
        {
          q: search || undefined,
          published:
            published === "all" ? undefined : published === "true",
          page,
          page_size: pageSize,
        },
        signal,
      ),
    [search, published, page],
  );

  return (
    <>
      <PageMeta
        title="Businesses | Prooflynk Super Admin"
        description="Review Prooflynk business pages."
      />
      <PageToolbar
        title="Businesses"
        description="Search business pages and open public Prooflynk URLs."
        onRefresh={businesses.reload}
      />
      <form
        className="mb-4 flex flex-col gap-3 lg:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          setPage(1);
          setSearch(q.trim());
        }}
      >
        <Input
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Search name, username, category, or owner email"
          className="border-[#253247] bg-[#151F30] text-slate-100 lg:max-w-md"
        />
        <select
          value={published}
          onChange={(event) => {
            setPage(1);
            setPublished(event.target.value as "all" | "true" | "false");
          }}
          className="h-11 rounded-[10px] border border-[#253247] bg-[#151F30] px-3 text-sm text-slate-100"
        >
          <option value="all">All publication states</option>
          <option value="true">Published</option>
          <option value="false">Unpublished</option>
        </select>
        <button
          type="submit"
          className="h-11 rounded-[10px] bg-[#635BFF] px-4 text-sm font-medium text-white hover:bg-[#564ee6]"
        >
          Search
        </button>
      </form>
      <AdminTable
        columns={[
          { key: "name", header: "Business", render: (row) => row.name },
          { key: "username", header: "Username", render: (row) => row.username },
          {
            key: "category",
            header: "Category",
            render: (row) => row.category || "—",
          },
          {
            key: "owner",
            header: "Owner",
            render: (row) => (
              <div>
                <p>{row.owner_name}</p>
                <p className="text-xs text-slate-400">{row.owner_email}</p>
              </div>
            ),
          },
          {
            key: "status",
            header: "Status",
            render: (row) => (
              <StatusBadge
                status={row.is_published ? "published" : "unpublished"}
              />
            ),
          },
          {
            key: "published",
            header: "Published date",
            render: (row) => formatDisplayDateTime(row.published_at),
          },
          {
            key: "url",
            header: "Public page",
            render: (row) => (
              <a
                href={row.public_url}
                target="_blank"
                rel="noreferrer"
                className="text-[#8B5CF6] hover:underline"
              >
                {row.public_url.replace("https://", "")}
              </a>
            ),
          },
        ]}
        rows={businesses.data?.items ?? []}
        isLoading={businesses.isLoading}
        error={businesses.error}
        emptyTitle="No businesses found"
        emptyDescription="No business pages match the current filters."
        onRetry={businesses.reload}
        page={businesses.data?.page ?? page}
        pageSize={businesses.data?.page_size ?? pageSize}
        total={businesses.data?.total ?? 0}
        onPageChange={setPage}
      />
    </>
  );
}
