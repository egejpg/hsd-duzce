import { Crown, Eye, ShieldCheck, User } from "lucide-react";
import { setUserRole } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { AdminPageHeader } from "@/components/admin/fields";
import { getCurrentUser } from "@/lib/auth";
import { adminGetProfiles } from "@/lib/data/admin";
import type { UserRole } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

const ROLE_META: Record<UserRole, { label: string; badge: string; desc: string }> = {
  admin: {
    label: "Yönetici",
    badge: "bg-night text-white",
    desc: "Tüm içerikleri ve yetkileri yönetir",
  },
  core: {
    label: "Core Team",
    badge: "bg-brand-light text-brand",
    desc: "Tüm takımların durum takibini görür (salt okunur)",
  },
  member: {
    label: "Üye",
    badge: "bg-surface text-ink-soft",
    desc: "Yalnızca kadrosunda olduğu takımın takibini görür",
  },
};

export default async function AdminUsersPage() {
  const [me, profiles] = await Promise.all([getCurrentUser(), adminGetProfiles()]);
  return (
    <>
      <AdminPageHeader
        title="Kullanıcılar"
        description="Siteye kayıt olan hesaplar. Core Team üyeleri tüm takımların durumunu görür; takım erişimi takım kadrosundan bağlanır."
      />
      <div className="overflow-hidden rounded-xl border border-line bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Kullanıcı</th>
                <th className="px-5 py-3 font-semibold">Bağlı takımlar</th>
                <th className="px-5 py-3 font-semibold">Rol</th>
                <th className="px-5 py-3 font-semibold">Kayıt</th>
                <th className="px-5 py-3 text-right font-semibold">Yetki değiştir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {profiles.map((p) => {
                const isMe = p.id === me?.id;
                const meta = ROLE_META[p.role];
                return (
                  <tr key={p.id}>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink">
                        {p.full_name || "İsimsiz"} {isMe && <span className="text-xs text-muted">(sen)</span>}
                      </p>
                      <p className="text-xs text-muted">{p.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1">
                        {p.team_members.map((m, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-xs text-ink-soft"
                          >
                            {m.is_captain && <Crown className="h-3 w-3 text-warning" />}
                            {m.teams?.name}
                          </span>
                        ))}
                        {!p.team_members.length && <span className="text-xs text-muted">—</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span title={meta.desc} className={cn("rounded px-2 py-0.5 font-mono text-[11px] font-semibold uppercase", meta.badge)}>
                        {meta.label}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-muted">{formatDate(p.created_at)}</td>
                    <td className="px-5 py-4 text-right">
                      {!isMe && (
                        <div className="inline-flex flex-wrap justify-end gap-1">
                          {p.role !== "member" && (
                            <ActionButton
                              action={setUserRole}
                              fields={{ user_id: p.id, role: "member" }}
                              confirmText={`${p.full_name || p.email} normal üye yapılsın mı?`}
                              className="text-muted hover:bg-surface hover:text-ink"
                            >
                              <User className="h-3.5 w-3.5" /> Üye
                            </ActionButton>
                          )}
                          {p.role !== "core" && (
                            <ActionButton
                              action={setUserRole}
                              fields={{ user_id: p.id, role: "core" }}
                              confirmText={`${p.full_name || p.email} Core Team üyesi yapılsın mı? Tüm takımların durum takibini salt okunur görebilecek.`}
                              className="text-ink-soft hover:bg-brand-50 hover:text-brand"
                            >
                              <Eye className="h-3.5 w-3.5" /> Core Team
                            </ActionButton>
                          )}
                          {p.role !== "admin" && (
                            <ActionButton
                              action={setUserRole}
                              fields={{ user_id: p.id, role: "admin" }}
                              confirmText={`${p.full_name || p.email} yönetici yapılsın mı? Sitedeki tüm içerikleri düzenleyebilecek.`}
                              className="text-ink-soft hover:bg-surface hover:text-ink"
                            >
                              <ShieldCheck className="h-3.5 w-3.5" /> Yönetici
                            </ActionButton>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!profiles.length && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-muted">
                    Henüz kayıtlı kullanıcı yok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
