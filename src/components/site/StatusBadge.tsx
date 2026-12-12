import { Check, Circle, CircleDot, X } from "lucide-react";
import type { StageStatus } from "@/lib/types";
import { cn, STAGE_STATUS } from "@/lib/utils";

const ICONS = {
  passed: Check,
  in_progress: CircleDot,
  failed: X,
  not_started: Circle,
} as const;

const CODES: Record<StageStatus, string> = {
  passed: "GEÇTİ",
  in_progress: "DEVAM",
  failed: "ELENDİ",
  not_started: "BEKLİYOR",
};

/** Durum hiçbir zaman yalnızca renkle anlatılmaz: ikon + mono kod + kenarlık. */
export function StatusBadge({ status, className }: { status: StageStatus; className?: string }) {
  const s = STAGE_STATUS[status];
  const Icon = ICONS[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[11px] font-medium tracking-wide ring-1 ring-inset",
        s.badge,
        className,
      )}
    >
      <Icon className="h-3 w-3 shrink-0" strokeWidth={2.4} />
      {CODES[status]}
    </span>
  );
}
