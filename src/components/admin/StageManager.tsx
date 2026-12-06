import { ArrowDown, ArrowUp, ListPlus, Trash2 } from "lucide-react";
import { addStage, applyDefaultStages, deleteStage, moveStage, updateStageAdmin } from "@/app/admin/actions";
import { StatusBadge } from "@/components/site/StatusBadge";
import type { TeamStage } from "@/lib/types";
import { STAGE_STATUS_OPTIONS } from "@/lib/utils";
import { AdminForm } from "./AdminForm";
import { ActionButton } from "./ConfirmButton";
import { Card, Field, Select } from "./fields";

export function StageManager({ teamId, stages }: { teamId: string; stages: TeamStage[] }) {
  return (
    <Card
      title="Yarışma aşamaları"
      description="Bu aşamalar yalnızca takım üyeleri ve yöneticiler tarafından görülür."
      action={
        !stages.length && (
          <ActionButton
            action={applyDefaultStages}
            fields={{ team_id: teamId }}
            className="h-9 rounded-full border border-line px-4 text-sm text-ink hover:border-brand hover:text-brand"
          >
            <ListPlus className="h-4 w-4" /> Varsayılan aşamaları ekle
          </ActionButton>
        )
      }
    >
      <div className="space-y-3">
        {stages.map((stage, i) => (
          <details key={stage.id} className="group rounded-2xl border border-line bg-white open:shadow-card">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-surface text-xs font-bold text-ink-soft">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 truncate font-medium text-ink">{stage.title}</span>
              <StatusBadge status={stage.status} />
              <span className="flex gap-0.5">
                <ActionButton
                  action={moveStage}
                  fields={{ id: stage.id, team_id: teamId, dir: "up" }}
                  title="Yukarı taşı"
                  className="text-muted hover:bg-surface disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </ActionButton>
                <ActionButton
                  action={moveStage}
                  fields={{ id: stage.id, team_id: teamId, dir: "down" }}
                  title="Aşağı taşı"
                  className="text-muted hover:bg-surface"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </ActionButton>
                <ActionButton
                  action={deleteStage}
                  fields={{ id: stage.id }}
                  confirmText={`"${stage.title}" aşaması silinsin mi?`}
                  title="Sil"
                  className="text-muted hover:bg-brand-50 hover:text-brand"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </ActionButton>
              </span>
            </summary>
            <div className="border-t border-line px-4 pb-4 pt-3">
              <AdminForm action={updateStageAdmin} compact>
                <input type="hidden" name="id" value={stage.id} />
                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label="Aşama adı" name="title" defaultValue={stage.title} required />
                  <Select label="Durum" name="status" options={STAGE_STATUS_OPTIONS} defaultValue={stage.status} />
                  <Field label="Son tarih" name="due_date" type="date" defaultValue={stage.due_date} />
                  <Field label="Not" name="note" defaultValue={stage.note} className="sm:col-span-3" placeholder="Takıma görünür kısa not" />
                </div>
              </AdminForm>
            </div>
          </details>
        ))}
        {!stages.length && <p className="text-sm text-muted">Henüz aşama yok.</p>}
      </div>

      <div className="mt-5 rounded-2xl bg-surface p-4">
        <p className="mb-3 text-sm font-semibold text-ink">Aşama ekle</p>
        <AdminForm action={addStage} submitLabel="Ekle" compact>
          <input type="hidden" name="team_id" value={teamId} />
          <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
            <Field label="Aşama adı" name="title" required placeholder="Örn. Video Raporu" />
            <Field label="Son tarih" name="due_date" type="date" />
          </div>
        </AdminForm>
      </div>
    </Card>
  );
}
