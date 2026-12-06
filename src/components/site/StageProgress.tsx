import { Check, X } from "lucide-react";
import type { TeamStage } from "@/lib/types";
import { cn, STAGE_STATUS } from "@/lib/utils";

/** Yatay aşama göstergesi (takip kartlarında) */
export function StageProgress({ stages }: { stages: TeamStage[] }) {
  if (!stages.length) return <p className="text-sm text-muted">Henüz aşama tanımlanmadı.</p>;
  return (
    <ol className="flex w-full items-start">
      {stages.map((stage, i) => {
        const s = STAGE_STATUS[stage.status];
        const isLast = i === stages.length - 1;
        return (
          <li key={stage.id} className={cn("relative flex flex-col items-center", !isLast && "flex-1")}>
            <div className="flex w-full items-center">
              <span
                className={cn(
                  "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold transition",
                  stage.status === "passed" && "border-success bg-success text-white",
                  stage.status === "failed" && "border-brand bg-brand text-white",
                  stage.status === "in_progress" && "border-warning bg-warning-light text-warning ring-4 ring-warning/15",
                  stage.status === "not_started" && "border-line bg-white text-muted",
                )}
                title={`${stage.title}: ${s.label}`}
              >
                {stage.status === "passed" ? (
                  <Check className="h-4 w-4" strokeWidth={3} />
                ) : stage.status === "failed" ? (
                  <X className="h-4 w-4" strokeWidth={3} />
                ) : (
                  i + 1
                )}
              </span>
              {!isLast && (
                <span
                  className={cn(
                    "h-[3px] flex-1 rounded-full",
                    stage.status === "passed" ? "bg-success" : "bg-line",
                  )}
                />
              )}
            </div>
            <span
              className={cn(
                "mt-2 hidden w-24 -translate-x-[calc(50%-16px)] self-start text-center text-[11px] leading-tight sm:block",
                stage.status === "not_started" ? "text-muted" : "font-semibold text-ink",
              )}
            >
              {stage.title}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
