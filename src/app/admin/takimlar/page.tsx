import { EyeOff, Plus, Users } from "lucide-react";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/fields";
import { StatusBadge } from "@/components/site/StatusBadge";
import { TeamAvatar } from "@/components/site/TeamAvatar";
import { buttonStyles } from "@/components/ui/button";
import { adminGetTeams } from "@/lib/data/admin";
import { summarizeStages } from "@/lib/utils";

export default async function AdminTeamsPage() {
  const teams = await adminGetTeams();
  return (
    <>
      <AdminPageHeader
        title="Teknofest takımları"
        description="Takım bilgilerini, aşamaları, kadroyu ve takip erişimlerini yönet."
        action={
          <Link href="/admin/takimlar/yeni" className={buttonStyles()}>
            <Plus className="h-4 w-4" /> Yeni takım
          </Link>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {teams.map((t) => {
          const s = summarizeStages(t.team_stages);
          return (
            <Link
              key={t.id}
              href={`/admin/takimlar/${t.id}`}
              className="group rounded-3xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <div className="flex items-start gap-4">
                <TeamAvatar name={t.name} logoUrl={t.logo_url} className="h-12 w-12 text-base" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-semibold text-ink group-hover:text-brand">
                    {t.name}
                    {!t.is_published && <EyeOff className="h-4 w-4 text-muted" aria-label="Gizli" />}
                  </p>
                  <p className="truncate text-sm text-muted">{t.category}</p>
                </div>
                <StatusBadge status={s.overall} />
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-muted">
                <span>
                  {s.current?.title ?? "Aşama yok"} · %{s.percent}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" /> {t.team_members[0]?.count ?? 0}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface">
                <div className="h-full bg-brand" style={{ width: `${s.percent}%` }} />
              </div>
            </Link>
          );
        })}
      </div>
      {!teams.length && <p className="rounded-3xl bg-white p-10 text-center text-muted">Henüz takım yok.</p>}
    </>
  );
}
