import { getFeedbackList, getFeedbackSummary } from "@/api/feedback";
import PageToolbar from "@/components/shared/admin/page-toolbar";
import { PageMeta } from "@/components/shared/page-meta";
import { useDateRange } from "@/contexts/date-range-context";
import { useAdminQuery } from "@/hooks/use-admin-query";
import { useState } from "react";
import FeedbackCharts from "./components/feedback-charts";
import FeedbackDetailDrawer from "./components/feedback-detail-drawer";
import FeedbackFilters from "./components/feedback-filters";
import FeedbackSummary from "./components/feedback-summary";
import FeedbackTable from "./components/feedback-table";

export default function FeedbackPage() {
  const { fromDate, toDate, timezoneName } = useDateRange();
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const summary = useAdminQuery(
    (signal) =>
      getFeedbackSummary(
        {
          from_date: fromDate,
          to_date: toDate,
          timezone_name: timezoneName,
          category: category || undefined,
        },
        signal,
      ),
    [fromDate, toDate, timezoneName, category],
  );

  const list = useAdminQuery(
    (signal) =>
      getFeedbackList(
        {
          q: search || undefined,
          category: category || undefined,
          rating: rating ? Number(rating) : undefined,
          from_date: fromDate,
          to_date: toDate,
          timezone_name: timezoneName,
          page,
          page_size: pageSize,
        },
        signal,
      ),
    [search, category, rating, fromDate, toDate, timezoneName, page, pageSize],
  );

  const hasActiveFilters = Boolean(search || category || rating);

  const refreshAll = () => {
    summary.reload();
    list.reload();
  };

  return (
    <>
      <PageMeta
        title="Customer Feedback | Prooflynk Super Admin"
        description="Understand customer experiences, feature requests and product improvements."
      />
      <PageToolbar
        title="Customer Feedback"
        description="Understand customer experiences, feature requests and product improvements."
        onRefresh={refreshAll}
      />

      <FeedbackSummary
        data={summary.data}
        isLoading={summary.isLoading}
        error={summary.error}
        onRetry={summary.reload}
      />

      <div className="mt-6">
        <FeedbackCharts
          data={summary.data}
          isLoading={summary.isLoading}
          error={summary.error}
          onRetry={summary.reload}
        />
      </div>

      <div className="mt-6">
        <FeedbackFilters
          searchInput={searchInput}
          category={category}
          rating={rating}
          pageSize={pageSize}
          onSearchInputChange={setSearchInput}
          onSearch={() => {
            setPage(1);
            setSearch(searchInput.trim());
          }}
          onCategoryChange={(value) => {
            setPage(1);
            setCategory(value);
          }}
          onRatingChange={(value) => {
            setPage(1);
            setRating(value);
          }}
          onPageSizeChange={(value) => {
            setPage(1);
            setPageSize(value);
          }}
        />
        <FeedbackTable
          rows={list.data?.items ?? []}
          isLoading={list.isLoading}
          error={list.error}
          page={list.data?.page ?? page}
          pageSize={list.data?.page_size ?? pageSize}
          total={list.data?.total ?? 0}
          hasActiveFilters={hasActiveFilters}
          onRetry={list.reload}
          onPageChange={setPage}
          onRowClick={(row) => {
            setSelectedId(row.feedback_id);
            setDrawerOpen(true);
          }}
        />
      </div>

      <FeedbackDetailDrawer
        feedbackId={selectedId}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  );
}
