"use client";

import { CalendarClock, Check, Loader2, Pencil, X } from "lucide-react";
import { useActionState, useState } from "react";
import { updateStage, type ActionState } from "@/app/actions/tracking";
import type { TeamStage } from "@/lib/types";
import { cn, formatDate, STAGE_STATUS_OPTIONS } from "@/lib/utils";
import { StatusBadge } from "./StatusBadge";

/** Dikey aşama zaman çizelgesi. Kaptan/admin için satır içi düzenleme. */
export function StageTimeline({ stages, canEdit }: { stages: TeamStage[]; canEdit: boolean }) {
  if (!stages.length) return <p className="text-sm text-muted">Bu takım için henüz aşama tanımlanmadı.</p>;
  return (
    <ol className="relative">
      {stages.map((stage, i) => (
        <StageRow key={stage.id} stage={stage} index={i} isLast={i === stages.length - 1} canEdit={canEdit} />
      ))}
    </ol>
  );
}

function StageRow({
  stage,
  index,
  isLast,
  canEdit,
}: {
  stage: TeamStage;
  index: number;
  isLast: boolean;
  canEdit: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [state, formAction, pending] = useActionState(async (prev: ActionState, fd: FormData) => {
    const result = await updateStage(prev, fd);
    if (result.ok) setEditing(false);
    return result;
  }, {});

  return (
    <li className="relative flex gap-4 pb-8 last:pb-0">
      {!isLast && (
        <span
          className={cn(
            "absolute left-[15px] top-9 h-[calc(100%-2.25rem)] w-[2px]",
            stage.status === "passed" ? "bg-success/40" : "bg-line",
          )}
        />
      )}
      <span
        className={cn(
          "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold",
          stage.status === "passed" && "border-success bg-success text-white",
          stage.status === "failed" && "border-brand bg-brand text-white",
          stage.status === "in_progress" && "border-warning bg-warning-light text-warning ring-4 ring-warning/15",
          stage.status === "not_started" && "border-line bg-white text-muted",
        )}
      >
        {stage.status === "passed" ? (
          <Check className="h-4 w-4" strokeWidth={3} />
        ) : stage.status === "failed" ? (
          <X className="h-4 w-4" strokeWidth={3} />
        ) : (
          index + 1
        )}
      </span>

      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h4 className={cn("font-semibold", stage.status === "not_started" ? "text-ink-soft" : "text-ink")}>
            {stage.title}
          </h4>
          <StatusBadge status={stage.status} />
          {canEdit && !editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-muted transition hover:bg-surface hover:text-brand"
            >
              <Pencil className="h-3.5 w-3.5" /> Güncelle
            </button>
          )}
        </div>
        {stage.due_date && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
            <CalendarClock className="h-3.5 w-3.5" />
            Son tarih: {formatDate(stage.due_date)}
          </p>
        )}
        {stage.note && !editing && (
          <p className="mt-2 rounded-r-xl border-l-[3px] border-brand/40 bg-surface px-3 py-2 text-sm text-ink-soft">
            {stage.note}
          </p>
        )}

        {editing && (
          <form action={formAction} className="mt-3 space-y-3 rounded-2xl border border-line bg-surface/60 p-4">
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
            {state.error && <p className="text-sm text-brand">{state.error}</p>}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-full px-4 py-2 text-sm font-semibold text-muted hover:text-ink"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
              >
                {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                Kaydet
              </button>
            </div>
          </form>
        )}
      </div>
    </li>
  );
}
