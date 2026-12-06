import { Trash2 } from "lucide-react";
import { addMember, deleteMember } from "@/app/admin/actions";
import type { TeamMember } from "@/lib/types";
import { AdminForm } from "./AdminForm";
import { ActionButton } from "./ConfirmButton";
import { Card, Field } from "./fields";

export function MemberManager({ teamId, members }: { teamId: string; members: TeamMember[] }) {
  return (
    <Card title="Takım kadrosu" description="Takım sayfasında herkese açık olarak listelenir.">
      <ul className="divide-y divide-line">
        {members.map((m) => (
          <li key={m.id} className="flex items-center gap-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{m.full_name}</p>
              <p className="truncate text-xs text-muted">{m.role}</p>
            </div>
            <ActionButton
              action={deleteMember}
              fields={{ id: m.id }}
              confirmText={`${m.full_name} kadrodan çıkarılsın mı?`}
              title="Sil"
              className="text-muted hover:bg-brand-50 hover:text-brand"
            >
              <Trash2 className="h-4 w-4" />
            </ActionButton>
          </li>
        ))}
        {!members.length && <li className="py-2 text-sm text-muted">Kadro boş.</li>}
      </ul>
      <div className="mt-4 rounded-2xl bg-surface p-4">
        <AdminForm action={addMember} submitLabel="Üye ekle" compact>
          <input type="hidden" name="team_id" value={teamId} />
          <input type="hidden" name="sort_order" value={members.length} />
          <div className="grid gap-3">
            <Field label="Ad soyad" name="full_name" required />
            <Field label="Rol" name="role" placeholder="Takım Kaptanı, Yazılım…" />
            <Field label="LinkedIn" name="linkedin_url" type="url" placeholder="https://linkedin.com/in/…" />
          </div>
        </AdminForm>
      </div>
    </Card>
  );
}
