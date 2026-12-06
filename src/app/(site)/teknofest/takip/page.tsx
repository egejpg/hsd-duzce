import { ArrowRight, Lock, ShieldAlert, ShieldCheck, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { DemoBanner } from "@/components/site/DemoBanner";
import { StageProgress } from "@/components/site/StageProgress";
import { StatusBadge } from "@/components/site/StatusBadge";
import { TeamAvatar, TeamPhoto } from "@/components/site/TeamAvatar";
import { PageHeader } from "@/components/ui/SectionHeading";
import { getCurrentUser } from "@/lib/auth";
import { getTeams } from "@/lib/data/public";
import { getDemoTrackedTeams, getTrackedTeams } from "@/lib/data/tracking";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Team, TeamWithStages } from "@/lib/types";
import { summarizeStages } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Teknofest Durum Takibi",
  robots: { index: false },
};

export default function TrackingPage(props: PageProps<"/teknofest/takip">) {
  return (
    <>
      <PageHeader
        eyebrow="Üyelere özel"
        title="Teknofest durum takibi"
        description="Takımların başvurudan finale kadar tüm aşamaları tek ekranda. Kaptanlar aşamaları güncelleyebilir."
      />
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <Suspense fallback={<GridSkeleton />}>
          <TrackingDashboard searchParams={props.searchParams} />
        </Suspense>
      </section>
    </>
  );
}

async function TrackingDashboard({ searchParams }: { searchParams: PageProps<"/teknofest/takip">["searchParams"] }) {
  if (!isSupabaseConfigured) {
    // Demo: ilk iki takımın üyesiymiş gibi göster
    const demo = getDemoTrackedTeams();
    return (
      <div className="space-y-12">
        <DemoBanner>
          <strong>Demo modu:</strong> Örnek veriler gösteriliyor. Burada ilk iki takımın üyesiymiş gibi görünüyorsun;
          diğer takımların yalnızca adı, fotoğrafı ve kategorisi görünür.
        </DemoBanner>
        <section>
          <SectionTitle>Takımların</SectionTitle>
          <TeamsGrid teams={demo.slice(0, 2).map((t, i) => ({ ...t, can_edit: i === 0 }))} />
        </section>
        <OtherTeams teams={demo.slice(2)} />
      </div>
    );
  }

  const user = await getCurrentUser();
  if (!user) redirect("/giris?next=/teknofest/takip");

  const [{ yetki }, teams, allTeams] = await Promise.all([searchParams, getTrackedTeams(user), getTeams()]);
  const isAdmin = user.role === "admin";
  const mine = new Set(teams.map((t) => t.id));
  const others = isAdmin ? [] : allTeams.filter((t) => !mine.has(t.id));

  return (
    <div className="space-y-12">
      {yetki === "yok" && (
        <div className="flex items-start gap-3 rounded-2xl border border-brand/20 bg-brand-50 px-4 py-3 text-sm text-brand">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Yönetim paneline erişim yetkin yok.
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-ink">Merhaba{user.full_name ? ` ${user.full_name.split(" ")[0]}` : ""}</p>
          <p className="flex items-center gap-1.5 text-sm text-muted">
            <ShieldCheck className="h-4 w-4 text-brand" />
            {isAdmin
              ? "Yönetici olarak tüm takımları görüyorsun."
              : `${teams.length} takımın sürecini görebilirsin. Diğer takımların yalnızca genel bilgileri görünür.`}
          </p>
        </div>
        {isAdmin && (
          <Link href="/admin/takimlar" className="text-sm font-semibold text-brand hover:underline">
            Takımları yönet →
          </Link>
        )}
      </div>

      {teams.length ? (
        <section>
          {!isAdmin && <SectionTitle>Takımların</SectionTitle>}
          <TeamsGrid teams={teams} />
        </section>
      ) : (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-line bg-surface/50 px-6 py-16 text-center">
          <UsersRound className="h-10 w-10 text-muted" />
          <p className="mt-4 font-semibold text-ink">Henüz bir takıma eklenmedin</p>
          <p className="mt-1 max-w-md text-sm text-muted">
            Hesabın oluşturuldu. Bir yönetici seni takımına eklediğinde takımının süreci burada görünecek.
          </p>
        </div>
      )}

      <OtherTeams teams={others} />
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-5 text-xl font-bold text-ink">{children}</h2>;
}

/** Diğer takımlar: yalnızca varlık, fotoğraf ve yarışma kategorisi — süreç gizli */
function OtherTeams({ teams }: { teams: Team[] }) {
  if (!teams.length) return null;
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <SectionTitle>Diğer takımlar</SectionTitle>
        <p className="mb-5 flex items-center gap-1.5 text-sm text-muted">
          <Lock className="h-3.5 w-3.5" /> Süreç bilgileri yalnızca takım üyelerine ve yetkililere açık
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {teams.map((team) => (
          <Link
            key={team.id}
            href={`/teknofest/${team.slug}`}
            className="group overflow-hidden rounded-2xl border border-line bg-white transition hover:border-ink/15"
          >
            <TeamPhoto name={team.name} photoUrl={team.photo_url} sizes="(min-width: 1024px) 25vw, 50vw" />
            <div className="p-4">
              <p className="font-semibold text-ink group-hover:text-brand">{team.name}</p>
              <p className="mt-0.5 truncate text-sm text-muted">{team.category}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function TeamsGrid({ teams }: { teams: TeamWithStages[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {teams.map((team) => {
        const summary = summarizeStages(team.team_stages);
        return (
          <article key={team.id} className="flex flex-col rounded-2xl border border-line bg-white p-6">
            <div className="flex items-start gap-4">
              <TeamAvatar name={team.name} logoUrl={team.logo_url} className="h-12 w-12 text-base" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-lg font-semibold text-ink">{team.name}</h2>
                  {team.can_edit && (
                    <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      Düzenleyebilirsin
                    </span>
                  )}
                </div>
                <p className="truncate text-sm text-muted">{team.category}</p>
              </div>
              <StatusBadge status={summary.overall} />
            </div>

            <div className="mt-6 flex items-end justify-between text-sm">
              <span className="text-muted">
                Güncel aşama: <strong className="font-semibold text-ink">{summary.current?.title ?? "—"}</strong>
              </span>
              <span className="font-bold text-ink">%{summary.percent}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface">
              <div className="h-full rounded-full bg-gradient-to-r from-brand to-brand-dark" style={{ width: `${summary.percent}%` }} />
            </div>

            <div className="mt-7 pb-2">
              <StageProgress stages={team.team_stages} />
            </div>

            {summary.current?.note && (
              <p className="mt-4 rounded-r-xl border-l-[3px] border-brand/40 bg-surface px-3 py-2 text-sm text-ink-soft">
                {summary.current.note}
              </p>
            )}

            <Link
              href={`/teknofest/${team.slug}#takip`}
              className="mt-auto inline-flex items-center gap-1 self-start pt-6 text-sm font-semibold text-brand"
            >
              {team.can_edit ? "Aşamaları güncelle" : "Detayları gör"} <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {[0, 1].map((i) => (
        <div key={i} className="h-72 animate-pulse rounded-3xl border border-line bg-surface/50" />
      ))}
    </div>
  );
}
