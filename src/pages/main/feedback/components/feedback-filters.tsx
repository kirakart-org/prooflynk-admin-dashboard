import DateRangeFilter from "@/components/shared/admin/date-range-filter";
import { Input } from "@/components/ui/input";
import { FEEDBACK_CATEGORIES } from "../utils";

type FeedbackFiltersProps = {
  searchInput: string;
  category: string;
  rating: string;
  pageSize: number;
  onSearchInputChange: (value: string) => void;
  onSearch: () => void;
  onCategoryChange: (value: string) => void;
  onRatingChange: (value: string) => void;
  onPageSizeChange: (value: number) => void;
};

export default function FeedbackFilters({
  searchInput,
  category,
  rating,
  pageSize,
  onSearchInputChange,
  onSearch,
  onCategoryChange,
  onRatingChange,
  onPageSizeChange,
}: FeedbackFiltersProps) {
  return (
    <div className="mb-4 space-y-3">
      <DateRangeFilter />
      <form
        className="flex flex-col gap-3 xl:flex-row xl:items-center"
        onSubmit={(event) => {
          event.preventDefault();
          onSearch();
        }}
      >
        <Input
          value={searchInput}
          onChange={(event) => onSearchInputChange(event.target.value)}
          placeholder="Search customer, email or message"
          className="border-[#253247] bg-[#151F30] text-slate-100 xl:max-w-sm"
        />
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="h-11 rounded-[10px] border border-[#253247] bg-[#151F30] px-3 text-sm text-slate-100"
        >
          <option value="">All categories</option>
          {FEEDBACK_CATEGORIES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        <select
          value={rating}
          onChange={(event) => onRatingChange(event.target.value)}
          className="h-11 rounded-[10px] border border-[#253247] bg-[#151F30] px-3 text-sm text-slate-100"
        >
          <option value="">All ratings</option>
          {[5, 4, 3, 2, 1].map((value) => (
            <option key={value} value={String(value)}>
              {value} star{value === 1 ? "" : "s"}
            </option>
          ))}
        </select>
        <select
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          className="h-11 rounded-[10px] border border-[#253247] bg-[#151F30] px-3 text-sm text-slate-100"
        >
          {[10, 20, 50].map((value) => (
            <option key={value} value={value}>
              {value} / page
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="h-11 rounded-[10px] bg-[#635BFF] px-4 text-sm font-medium text-white hover:bg-[#564ee6]"
        >
          Search
        </button>
      </form>
    </div>
  );
}
