import { Check, Circle, CircleDot, X } from "lucide-react";
import type { TeamStage } from "@/lib/types";
import { cn, STAGE_STATUS } from "@/lib/utils";

/**
 * CI/CD Pipeline tarzı yatay aşama hattı:
 * Başvuru → Ön Tasarım Raporu → Kritik Tasarım Raporu → Finale Kalma → Final → Derece
 */
export function StageProgress({ stages }: { stages: TeamStage[] }) {
  if (!stages.length) return <p className="font-mono text-xs text-muted">Henüz aşama tanımlanmadı.</p>;

  return (
    <ol className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {stages.map((stage, i) => {
        const s = STAGE_STATUS[stage.status];
        const active = stage.status === "in_progress";
        const passed = stage.status === "passed";
        const failed = stage.status === "failed";

        return (
          <li
            key={stage.id}
            title={`${stage.title}: ${s.label}`}
            className={cn(
              "relative flex flex-col justify-between rounded-lg border px-3 py-2.5 transition-colors",
              passed && "border-success/30 bg-success-light/60",
              active && "border-warning/45 bg-warning-light/70",
              failed && "border-brand/45 bg-brand-light/60",
              stage.status === "not_started" && "border-line bg-page/60",
            )}
          >
            <div className="flex items-center justify-between gap-1.5 font-mono text-[10px]">
              <span className="text-muted">0{i + 1}</span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 font-semibold uppercase",
                  passed && "text-success",
                  active && "text-warning",
                  failed && "text-brand",
                  stage.status === "not_started" && "text-muted",
                )}
              >
                {passed && <Check className="h-3 w-3" strokeWidth={2.5} />}
                {active && <CircleDot className="h-3 w-3" strokeWidth={2.3} />}
                {failed && <X className="h-3 w-3" strokeWidth={2.5} />}
                {stage.status === "not_started" && <Circle className="h-2.5 w-2.5" />}
                {passed ? "GEÇTİ" : active ? "DEVAM" : failed ? "ELENDİ" : "—"}
              </span>
            </div>

            <p
              className={cn(
                "mt-1.5 line-clamp-2 text-xs leading-snug",
                stage.status === "not_started" ? "text-muted" : "font-medium text-ink",
              )}
            >
              {stage.title}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
