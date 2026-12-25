import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDateRange, type DatePreset } from "@/contexts/date-range-context";
import { cn } from "@/utils";

const PRESETS: { id: DatePreset; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
  { id: "90d", label: "Last 90 days" },
  { id: "custom", label: "Custom" },
];

export default function DateRangeFilter() {
  const { preset, fromDate, toDate, setPreset, setCustomRange } = useDateRange();

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((item) => (
          <Button
            key={item.id}
            type="button"
            size="sm"
            variant={preset === item.id ? "default" : "outline"}
            className={cn(
              preset === item.id
                ? "bg-[#635BFF] hover:bg-[#564ee6]"
                : "border-[#253247] bg-transparent text-slate-300 hover:bg-white/5",
            )}
            onClick={() => setPreset(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      {preset === "custom" && (
        <div className="flex items-center gap-2">
          <Input
            type="date"
            value={fromDate}
            onChange={(event) => setCustomRange(event.target.value, toDate)}
            className="h-9 border-[#253247] bg-[#0B1120] text-slate-100"
          />
          <span className="text-sm text-slate-400">to</span>
          <Input
            type="date"
            value={toDate}
            onChange={(event) => setCustomRange(fromDate, event.target.value)}
            className="h-9 border-[#253247] bg-[#0B1120] text-slate-100"
          />
        </div>
      )}
    </div>
  );
}
