import { ArrowRight, CalendarDays, CalendarPlus, Trophy, UserSquare2, Users } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/admin/fields";
import { StatusBadge } from "@/components/site/StatusBadge";
import { getCurrentUser } from "@/lib/auth";
import { adminGetCounts, adminGetTeams } from "@/lib/data/admin";
import { summarizeStages } from "@/lib/utils";

export default async function AdminHome() {
  const [user, counts, teams] = await Promise.all([getCurrentUser(), adminGetCounts(), adminGetTeams()]);

  const cards = [
    { label: "Etkinlik", value: counts.events, icon: CalendarDays, href: "/admin/etkinlikler" },
    { label: "Teknofest takımı", value: counts.teams, icon: Trophy, href: "/admin/takimlar" },
    { label: "Kayıtlı kullanıcı", value: counts.users, icon: Users, href: "/admin/kullanicilar" },
    { label: "Yönetim ekibi", value: counts.board, icon: UserSquare2, href: "/admin/yonetim-ekibi" },
  ];

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Hoş geldin{user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}
        </h1>
        <p className="mt-1 text-sm text-muted">Sitedeki tüm içerikleri buradan yönetebilirsin.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-3xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-4 text-3xl font-bold text-ink">{value}</p>
            <p className="text-sm text-muted">{label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card
          title="Takımların durumu"
          action={
            <Link href="/teknofest/takip" className="text-sm font-semibold text-brand">
              Takip ekranı →
            </Link>
          }
        >
          <ul className="divide-y divide-line">
            {teams.map((t) => {
              const s = summarizeStages(t.team_stages);
              return (
                <li key={t.id} className="flex items-center gap-4 py-3">
                  <div className="min-w-0 flex-1">
                    <Link href={`/admin/takimlar/${t.id}`} className="font-medium text-ink hover:text-brand">
                      {t.name}
                    </Link>
                    <p className="truncate text-xs text-muted">{s.current?.title ?? "Aşama yok"}</p>
                  </div>
                  <div className="hidden w-28 sm:block">
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface">
                      <div className="h-full bg-brand" style={{ width: `${s.percent}%` }} />
                    </div>
                  </div>
                  <StatusBadge status={s.overall} />
                </li>
              );
            })}
            {!teams.length && <li className="py-3 text-sm text-muted">Henüz takım yok.</li>}
          </ul>
        </Card>

        <Card title="Hızlı işlemler">
          <div className="space-y-2">
            {[
              { href: "/admin/etkinlikler/yeni", label: "Yeni etkinlik ekle", icon: CalendarPlus },
              { href: "/admin/takimlar/yeni", label: "Yeni takım oluştur", icon: Trophy },
              { href: "/admin/kullanicilar", label: "Kullanıcı yetkilerini düzenle", icon: Users },
            ].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm font-medium text-ink transition hover:border-brand/40"
              >
                <Icon className="h-4 w-4 text-brand" />
                {label}
                <ArrowRight className="ml-auto h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand" />
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
