import { Badge } from "@/components/ui/badge";

const STATUS_COLORS: Record<string, "success" | "warning" | "error" | "gray" | "info"> =
  {
    active: "success",
    captured: "success",
    paid: "success",
    published: "success",
    trialing: "info",
    pending: "warning",
    created: "warning",
    cancelled: "error",
    canceled: "error",
    failed: "error",
    expired: "gray",
    unpublished: "gray",
  };

export default function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const color = STATUS_COLORS[normalized] ?? "gray";
  return (
    <Badge variant="light" color={color} className="capitalize">
      {status.replaceAll("_", " ")}
    </Badge>
  );
}
