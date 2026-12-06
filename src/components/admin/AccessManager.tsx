import { Crown, UserMinus } from "lucide-react";
import { grantAccess, revokeAccess, toggleCaptain } from "@/app/admin/actions";
import type { TeamAccessRow } from "@/lib/data/admin";
import type { Profile } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AdminForm } from "./AdminForm";
import { ActionButton } from "./ConfirmButton";
import { Card, Checkbox, Select } from "./fields";

export function AccessManager({
  teamId,
  access,
  profiles,
}: {
  teamId: string;
  access: TeamAccessRow[];
  profiles: Pick<Profile, "id" | "full_name" | "email">[];
}) {
  const granted = new Set(access.map((a) => a.user_id));
  const candidates = profiles.filter((p) => !granted.has(p.id));

  return (
    <Card
      title="Takip erişimi"
      description="Durum takibini görebilecek hesaplar. Kaptanlar aşamaları güncelleyebilir."
    >
      <ul className="divide-y divide-line">
        {access.map((a) => (
          <li key={a.user_id} className="flex items-center gap-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 truncate text-sm font-medium text-ink">
                {a.profiles?.full_name || "İsimsiz"}
                {a.is_captain && <Crown className="h-3.5 w-3.5 text-warning" />}
              </p>
              <p className="truncate text-xs text-muted">{a.profiles?.email}</p>
            </div>
            <ActionButton
              action={toggleCaptain}
              fields={{ team_id: teamId, user_id: a.user_id, value: String(!a.is_captain) }}
              title={a.is_captain ? "Kaptanlığı kaldır" : "Kaptan yap"}
              className={cn(a.is_captain ? "text-warning hover:bg-warning-light" : "text-muted hover:bg-surface")}
            >
              <Crown className="h-4 w-4" />
            </ActionButton>
            <ActionButton
              action={revokeAccess}
              fields={{ team_id: teamId, user_id: a.user_id }}
              confirmText="Bu kişinin erişimi kaldırılsın mı?"
              title="Erişimi kaldır"
              className="text-muted hover:bg-brand-50 hover:text-brand"
            >
              <UserMinus className="h-4 w-4" />
            </ActionButton>
          </li>
        ))}
        {!access.length && <li className="py-2 text-sm text-muted">Henüz kimseye erişim verilmedi.</li>}
      </ul>

      <div className="mt-4 rounded-2xl bg-surface p-4">
        {candidates.length ? (
          <AdminForm action={grantAccess} submitLabel="Erişim ver" compact>
            <input type="hidden" name="team_id" value={teamId} />
            <div className="grid gap-3">
              <Select
                label="Kullanıcı"
                name="user_id"
                options={candidates.map((p) => ({
                  value: p.id,
                  label: `${p.full_name || "İsimsiz"}${p.email ? ` (${p.email})` : ""}`,
                }))}
              />
              <Checkbox name="is_captain" label="Kaptan" hint="Aşamaları güncelleyebilir." />
            </div>
          </AdminForm>
        ) : (
          <p className="text-sm text-muted">
            Eklenebilecek kullanıcı yok. Üyelerin önce siteden <b>kayıt olması</b> gerekiyor.
          </p>
        )}
      </div>
    </Card>
  );
}
