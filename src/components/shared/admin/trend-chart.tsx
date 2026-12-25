import EmptyState from "@/components/shared/admin/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useTheme } from "@/contexts";
import { formatChartLabel } from "@/utils/format";
import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import ReactApexChart from "react-apexcharts";

type TrendChartProps = {
  title: string;
  description: string;
  type: "line" | "bar" | "area";
  labels: string[];
  data: number[];
  color: string;
  isLoading?: boolean;
  valueFormatter?: (value: number) => string;
};

export default function TrendChart({
  title,
  description,
  type,
  labels,
  data,
  color,
  isLoading,
  valueFormatter,
}: TrendChartProps) {
  const { theme } = useTheme();
  const hasData = data.some((value) => value > 0);

  const options: ApexOptions = useMemo(
    () => ({
      chart: {
        fontFamily: "Outfit, sans-serif",
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      colors: [color],
      dataLabels: { enabled: false },
      stroke: {
        curve: "smooth",
        width: type === "bar" ? 0 : 2.5,
      },
      fill: {
        type: type === "area" ? "gradient" : "solid",
        gradient: {
          opacityFrom: 0.45,
          opacityTo: 0.05,
        },
      },
      grid: {
        borderColor: theme === "dark" ? "#253247" : "#E5E7EB",
        strokeDashArray: 4,
      },
      xaxis: {
        categories: labels.map(formatChartLabel),
        labels: {
          style: { colors: "#94A3B8", fontSize: "11px" },
          rotate: -45,
          hideOverlappingLabels: true,
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        labels: {
          style: { colors: "#94A3B8", fontSize: "11px" },
          formatter: (value) =>
            valueFormatter
              ? valueFormatter(value ?? 0)
              : String(Math.round(value ?? 0)),
        },
      },
      tooltip: {
        theme: "dark",
        y: {
          formatter: (value) =>
            valueFormatter ? valueFormatter(value ?? 0) : String(value ?? 0),
        },
      },
      plotOptions: {
        bar: {
          borderRadius: 6,
          columnWidth: "45%",
        },
      },
    }),
    [color, labels, theme, type, valueFormatter],
  );

  return (
    <div className="rounded-2xl border border-[#253247] bg-[#151F30] p-5">
      <div className="mb-4">
        <h3 className="text-base font-medium text-slate-50">{title}</h3>
        <p className="mt-1 text-sm text-slate-400">{description}</p>
      </div>
      {isLoading ? (
        <Skeleton className="h-72 w-full bg-white/10" />
      ) : !hasData ? (
        <EmptyState
          title="No trend data"
          description="The API returned no activity for the selected date range."
        />
      ) : (
        <ReactApexChart
          options={options}
          series={[{ name: title, data }]}
          type={type}
          height={288}
        />
      )}
    </div>
  );
}
