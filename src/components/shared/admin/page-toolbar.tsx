import { Button } from "@/components/ui/button";
import { RegenerateIcon } from "@/icons";
import type { ReactNode } from "react";

type PageToolbarProps = {
  title: string;
  description?: string;
  onRefresh?: () => void;
  actions?: ReactNode;
};

export default function PageToolbar({
  title,
  description,
  onRefresh,
  actions,
}: PageToolbarProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-slate-400">{description}</p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {actions}
        {onRefresh && (
          <Button
            type="button"
            variant="outline"
            className="border-[#253247] bg-transparent text-slate-200 hover:bg-white/5"
            onClick={onRefresh}
          >
            <RegenerateIcon className="size-4" />
            Refresh
          </Button>
        )}
      </div>
    </div>
  );
}
