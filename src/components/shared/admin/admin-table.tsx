import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import EmptyState from "./empty-state";
import ErrorState from "./error-state";
import type { ReactNode } from "react";

type Column<T> = {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
};

type AdminTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  isLoading: boolean;
  error: string | null;
  emptyTitle: string;
  emptyDescription: string;
  onRetry?: () => void;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onRowClick?: (row: T) => void;
  getRowKey?: (row: T, index: number) => string | number;
};

export default function AdminTable<T>({
  columns,
  rows,
  isLoading,
  error,
  emptyTitle,
  emptyDescription,
  onRetry,
  page,
  pageSize,
  total,
  onPageChange,
  onRowClick,
  getRowKey,
}: AdminTableProps<T>) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#253247] bg-[#151F30]">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-[#253247]">
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  isHeader
                  className="px-4 py-3 text-left text-xs font-medium tracking-wide text-slate-400 uppercase"
                >
                  {column.header}
                </TableCell>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <TableRow key={index} className="border-b border-[#253247]/70">
                    {columns.map((column) => (
                      <TableCell key={column.key} className="px-4 py-4">
                        <Skeleton className="h-4 w-24 bg-white/10" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : rows.map((row, index) => (
                  <TableRow
                    key={getRowKey ? getRowKey(row, index) : index}
                    className={`border-b border-[#253247]/70 last:border-0 ${
                      onRowClick ? "cursor-pointer hover:bg-white/3" : ""
                    }`}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                  >
                    {columns.map((column) => (
                      <TableCell
                        key={column.key}
                        className={`px-4 py-3.5 text-sm text-slate-200 ${column.className ?? ""}`}
                      >
                        {column.render(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </div>

      {!isLoading && rows.length === 0 && (
        <div className="p-4">
          <EmptyState title={emptyTitle} description={emptyDescription} />
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-[#253247] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">
          {total === 0
            ? "0 records"
            : `Showing ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, total)} of ${total}`}
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="border-[#253247] bg-transparent text-slate-200"
            disabled={page <= 1 || isLoading}
            onClick={() => onPageChange(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-slate-400">
            Page {page} of {totalPages}
          </span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="border-[#253247] bg-transparent text-slate-200"
            disabled={page >= totalPages || isLoading}
            onClick={() => onPageChange(page + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
