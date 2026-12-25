import { Button } from "@/components/ui/button";
import { AlertIcon } from "@/icons";

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export default function ErrorState({
  title = "Unable to load data",
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#253247] bg-[#151F30] px-6 py-12 text-center">
      <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-red-500/10 text-red-400">
        <AlertIcon className="size-5" />
      </span>
      <h3 className="text-base font-medium text-slate-50">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-400">{message}</p>
      {onRetry && (
        <Button className="mt-5" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}
