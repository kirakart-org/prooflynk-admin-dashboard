import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/utils";
import type { ReactNode } from "react";

type KpiCardProps = {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
  isLoading?: boolean;
  error?: string | null;
};

export default function KpiCard({
  title,
  value,
  description,
  icon,
  isLoading,
  error,
}: KpiCardProps) {
  return (
    <div className="rounded-2xl border border-[#253247] bg-[#151F30] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          {isLoading ? (
            <Skeleton className="mt-3 h-8 w-24 bg-white/10" />
          ) : (
            <p
              className={cn(
                "mt-2 text-2xl font-semibold tracking-tight",
                error ? "text-red-400" : "text-slate-50",
              )}
            >
              {error ? "—" : value}
            </p>
          )}
        </div>
        <span className="flex size-11 items-center justify-center rounded-xl bg-[#635BFF]/15 text-[#8B5CF6]">
          {icon}
        </span>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-400">
        {error ?? description}
      </p>
    </div>
  );
}
