import { getFeedbackDetails } from "@/api/feedback";
import ErrorState from "@/components/shared/admin/error-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminQuery } from "@/hooks/use-admin-query";
import { formatDisplayDateTime } from "@/utils/format";
import { useState } from "react";
import { formatFeedbackCategory } from "../utils";
import CustomerFeedbackHistory from "./customer-feedback-history";
import RatingStars from "./rating-stars";

type FeedbackDetailDrawerProps = {
  feedbackId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function FeedbackDetailDrawer({
  feedbackId,
  open,
  onOpenChange,
}: FeedbackDetailDrawerProps) {
  const [showHistory, setShowHistory] = useState(false);
  const details = useAdminQuery(
    (signal) => {
      if (!feedbackId) {
        return Promise.resolve(null);
      }
      return getFeedbackDetails(feedbackId, signal);
    },
    [feedbackId, open],
  );

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) setShowHistory(false);
    onOpenChange(nextOpen);
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto border-[#253247] bg-[#151F30] text-slate-200 sm:max-w-xl"
      >
        <SheetHeader>
          <SheetTitle className="text-slate-50">Feedback details</SheetTitle>
          <SheetDescription>
            Read-only customer feedback record from the admin API.
          </SheetDescription>
        </SheetHeader>

        {showHistory && details.data?.user_id ? (
          <CustomerFeedbackHistory
            userId={details.data.user_id}
            onBack={() => setShowHistory(false)}
          />
        ) : details.isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-6 w-40 bg-white/10" />
            <Skeleton className="h-24 w-full bg-white/10" />
            <Skeleton className="h-32 w-full bg-white/10" />
          </div>
        ) : details.error ? (
          <ErrorState message={details.error} onRetry={details.reload} />
        ) : details.data ? (
          <div className="space-y-5">
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <DetailItem label="Feedback ID" value={String(details.data.feedback_id)} />
              <DetailItem label="Customer ID" value={String(details.data.user_id)} />
              <DetailItem
                label="Customer name"
                value={details.data.user_name || "—"}
              />
              <DetailItem
                label="Customer email"
                value={details.data.user_email || "—"}
              />
              <DetailItem
                label="Feedback email"
                value={details.data.email || "—"}
              />
              <DetailItem
                label="Category"
                value={formatFeedbackCategory(details.data.category)}
              />
              <div className="rounded-xl border border-[#253247] bg-[#0B1120] px-4 py-3">
                <dt className="text-xs tracking-wide text-slate-400 uppercase">
                  Star rating
                </dt>
                <dd className="mt-2">
                  <RatingStars rating={details.data.rating} />
                </dd>
              </div>
              <div className="rounded-xl border border-[#253247] bg-[#0B1120] px-4 py-3">
                <dt className="text-xs tracking-wide text-slate-400 uppercase">
                  Contact permission
                </dt>
                <dd className="mt-2">
                  <Badge
                    variant="light"
                    color={details.data.contact_permission ? "success" : "gray"}
                  >
                    {details.data.contact_permission ? "Allowed" : "Not allowed"}
                  </Badge>
                </dd>
              </div>
            </dl>

            <div className="rounded-xl border border-[#253247] bg-[#0B1120] px-4 py-3">
              <p className="text-xs tracking-wide text-slate-400 uppercase">
                Complete feedback message
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-200">
                {details.data.message || "—"}
              </p>
            </div>

            <DetailItem
              label="Submitted timestamp"
              value={formatDisplayDateTime(details.data.created_at)}
            />

            <Button
              type="button"
              className="w-full bg-[#635BFF] hover:bg-[#564ee6]"
              onClick={() => setShowHistory(true)}
            >
              View customer feedback history
            </Button>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#253247] bg-[#0B1120] px-4 py-3">
      <dt className="text-xs tracking-wide text-slate-400 uppercase">{label}</dt>
      <dd className="mt-1 text-sm text-slate-100">{value}</dd>
    </div>
  );
}
