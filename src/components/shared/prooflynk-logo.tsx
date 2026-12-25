import { cn } from "@/utils";

type ProoflynkLogoProps = {
  compact?: boolean;
  className?: string;
};

export default function ProoflynkLogo({
  compact = false,
  className,
}: ProoflynkLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex size-9 items-center justify-center rounded-xl bg-[#635BFF] text-sm font-semibold tracking-tight text-white shadow-[0_8px_20px_rgba(99,91,255,0.35)]">
        P
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-[0.18em] text-white">
            PROOFLYNK
          </span>
          <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-slate-400 uppercase">
            Super Admin
          </span>
        </span>
      )}
    </span>
  );
}
