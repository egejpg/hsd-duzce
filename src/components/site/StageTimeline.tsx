"use client";

import { CalendarClock, Check, CircleDot, Loader2, Pencil, X } from "lucide-react";
import { useActionState, useState } from "react";
import { updateStage, type ActionState } from "@/app/actions/tracking";
import { buttonStyles } from "@/components/ui/button";
import type { TeamStage } from "@/lib/types";
import { cn, formatDate, STAGE_STATUS_OPTIONS } from "@/lib/utils";
import { StatusBadge } from "./StatusBadge";

/** Dikey aşama hattı. Kaptan ve adminler için satır içi durum/not güncelleme. */
export function StageTimeline({ stages, canEdit }: { stages: TeamStage[]; canEdit: boolean }) {
  if (!stages.length) return <p className="text-sm text-muted">Bu takım için henüz aşama tanımlanmadı.</p>;
  return (
    <ol className="divide-y divide-line border-t border-line">
      {stages.map((stage, i) => (
        <StageRow key={stage.id} stage={stage} index={i} canEdit={canEdit} />
      ))}
    </ol>
  );
}

function StageRow({
  stage,
  index,
  canEdit,
}: {
  stage: TeamStage;
  index: number;
  canEdit: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [state, formAction, pending] = useActionState(async (prev: ActionState, fd: FormData) => {
    const result = await updateStage(prev, fd);
    if (result.ok) setEditing(false);
    return result;
  }, {});

  return (
    <li className="py-4 first:pt-4 last:pb-0">
      <div className="flex items-start gap-3.5">
        <span
          className={cn(
            "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded border font-mono text-xs font-semibold",
            stage.status === "passed" && "border-success/40 bg-success-light text-success",
            stage.status === "failed" && "border-brand/40 bg-brand-light text-brand",
            stage.status === "in_progress" && "border-warning/45 bg-warning-light text-warning",
            stage.status === "not_started" && "border-line bg-page text-muted",
          )}
        >
          {stage.status === "passed" ? (
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          ) : stage.status === "failed" ? (
            <X className="h-3.5 w-3.5" strokeWidth={2.5} />
          ) : stage.status === "in_progress" ? (
            <CircleDot className="h-3.5 w-3.5" />
          ) : (
            `0${index + 1}`
          )}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h4 className={cn("text-sm font-semibold", stage.status === "not_started" ? "text-ink-soft" : "text-ink")}>
              {stage.title}
            </h4>
            <StatusBadge status={stage.status} />
            {stage.due_date && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
                <CalendarClock className="h-3 w-3" />
                {formatDate(stage.due_date, { day: "numeric", month: "short", year: "numeric" })}
              </span>
            )}
            {canEdit && !editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="ml-auto inline-flex items-center gap-1 rounded border border-line bg-page px-2.5 py-1 font-mono text-[11px] font-medium text-ink-soft transition hover:border-brand hover:text-brand"
              >
                <Pencil className="h-3 w-3" /> Güncelle
              </button>
            )}
          </div>

          {stage.note && !editing && (
            <p className="mt-2 rounded-r-lg border-l-2 border-brand bg-page px-3 py-2 text-sm text-ink-soft">
              {stage.note}
            </p>
          )}

          {editing && (
            <form action={formAction} className="mt-3 space-y-3 rounded-lg border border-line bg-page p-4">
              <input type="hidden" name="id" value={stage.id} />
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor={`status-${stage.id}`}>
                    Durum
                  </label>
                  <select id={`status-${stage.id}`} name="status" defaultValue={stage.status} className="input">
                    {STAGE_STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor={`due-${stage.id}`}>
                    Son tarih
                  </label>
                  <input
                    id={`due-${stage.id}`}
                    type="date"
                    name="due_date"
                    defaultValue={stage.due_date ?? ""}
                    className="input"
                  />
                </div>
              </div>
              <div>
                <label className="label" htmlFor={`note-${stage.id}`}>
                  Not
                </label>
                <textarea
                  id={`note-${stage.id}`}
                  name="note"
                  rows={2}
                  defaultValue={stage.note ?? ""}
                  placeholder="Örn. Rapor taslağı tamamlandı, son kontroller yapılıyor."
                  className="input resize-none"
                />
              </div>
              {state.error && <p className="text-xs text-brand">{state.error}</p>}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className={buttonStyles({ variant: "ghost", size: "sm" })}
                >
                  Vazgeç
                </button>
                <button type="submit" disabled={pending} className={buttonStyles({ size: "sm" })}>
                  {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Kaydet
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </li>
  );
}
