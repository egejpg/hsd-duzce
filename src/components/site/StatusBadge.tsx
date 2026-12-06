import type { StageStatus } from "@/lib/types";
import { cn, STAGE_STATUS } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: StageStatus; className?: string }) {
  const s = STAGE_STATUS[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        s.badge,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot, status === "in_progress" && "animate-pulse")} />
      {s.label}
    </span>
  );
}
