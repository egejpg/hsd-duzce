import { Crown, ShieldCheck, ShieldOff } from "lucide-react";
import { setUserRole } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { AdminPageHeader } from "@/components/admin/fields";
import { getCurrentUser } from "@/lib/auth";
import { adminGetProfiles } from "@/lib/data/admin";
import { cn, formatDate } from "@/lib/utils";

export default async function AdminUsersPage() {
  const [me, profiles] = await Promise.all([getCurrentUser(), adminGetProfiles()]);
  return (
    <>
      <AdminPageHeader
        title="Kullanıcılar"
        description="Siteye kayıt olan hesaplar. Takımlara erişim, takım düzenleme sayfasından verilir."
      />
      <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Kullanıcı</th>
                <th className="px-5 py-3 font-semibold">Takımlar</th>
                <th className="px-5 py-3 font-semibold">Rol</th>
                <th className="px-5 py-3 font-semibold">Kayıt</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {profiles.map((p) => {
                const isMe = p.id === me?.id;
                const isAdmin = p.role === "admin";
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
                        {p.team_access.map((a, i) => (
                          <span key={i} className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-xs text-ink-soft">
                            {a.is_captain && <Crown className="h-3 w-3 text-warning" />}
                            {a.teams?.name}
                          </span>
                        ))}
                        {!p.team_access.length && <span className="text-xs text-muted">—</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-xs font-semibold",
                          isAdmin ? "bg-ink text-white" : "bg-surface text-ink-soft",
                        )}
                      >
                        {isAdmin ? "Yönetici" : "Üye"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-muted">{formatDate(p.created_at)}</td>
                    <td className="px-5 py-4 text-right">
                      {!isMe && (
                        <ActionButton
                          action={setUserRole}
                          fields={{ user_id: p.id, role: isAdmin ? "member" : "admin" }}
                          confirmText={
                            isAdmin
                              ? `${p.full_name || p.email} yönetici yetkisi kaldırılsın mı?`
                              : `${p.full_name || p.email} yönetici yapılsın mı? Tüm içerikleri düzenleyebilecek.`
                          }
                          className={isAdmin ? "text-brand hover:bg-brand-50" : "text-ink-soft hover:bg-surface"}
                        >
                          {isAdmin ? <ShieldOff className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                          {isAdmin ? "Yetkiyi kaldır" : "Yönetici yap"}
                        </ActionButton>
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
