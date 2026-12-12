import { ArrowRight, Eye, Lock, ShieldAlert, ShieldCheck, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { DemoBanner } from "@/components/site/DemoBanner";
import { StageActivityFeed } from "@/components/site/StageActivityFeed";
import { StageProgress } from "@/components/site/StageProgress";
import { StatusBadge } from "@/components/site/StatusBadge";
import { TeamAvatar, TeamPhoto } from "@/components/site/TeamAvatar";
import { PageHeader } from "@/components/ui/SectionHeading";
import { getCurrentUser, seesAllTeams } from "@/lib/auth";
import { getTeams } from "@/lib/data/public";
import { getDemoActivity, getDemoTrackedTeams, getStageActivity, getTrackedTeams } from "@/lib/data/tracking";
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
        eyebrow="İç Süreç Panosu"
        title="Teknofest durum takibi"
        description="Başvurudan finale tüm rapor ve eleme adımları. Takım üyeleri kendi takımlarını, Core Team üyeleri tüm takımların hattını karşılaştırmalı olarak takip eder."
      />
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <Suspense fallback={<BoardSkeleton />}>
          <TrackingDashboard searchParams={props.searchParams} />
        </Suspense>
      </section>
    </>
  );
}

async function TrackingDashboard({ searchParams }: { searchParams: PageProps<"/teknofest/takip">["searchParams"] }) {
  if (!isSupabaseConfigured) {
    const demo = getDemoTrackedTeams();
    const myDemo = demo.slice(0, 2).map((t, i) => ({ ...t, can_edit: i === 0 }));
    const myIds = new Set(myDemo.map((t) => t.id));
    const activity = getDemoActivity().filter((a) => myIds.has(a.team_id));
    return (
      <div className="space-y-10">
        <DemoBanner>
          <strong>Demo modu:</strong> Örnek veriler gösteriliyor. Burada ilk iki takımın üyesiymiş gibi görünüyorsun
          (birincisinde kaptan yetkisiyle). Core Team rolündeki hesaplar tüm takımların hattını tek tabloda görür.
        </DemoBanner>
        <PipelineBoard title="Takımlarının Süreç Hattı" teams={myDemo} />
        <StageActivityFeed items={activity} showTeam />
        <OtherTeams teams={demo.slice(2)} />
      </div>
    );
  }

  const user = await getCurrentUser();
  if (!user) redirect("/giris?next=/teknofest/takip");

  const [{ yetki }, teams, allTeams, activity] = await Promise.all([
    searchParams,
    getTrackedTeams(user),
    getTeams(),
    getStageActivity({ limit: 10 }),
  ]);

  const isAdmin = user.role === "admin";
  const isCore = user.role === "core";
  const allVisible = seesAllTeams(user);
  const mine = new Set(teams.map((t) => t.id));
  const others = allVisible ? [] : allTeams.filter((t) => !mine.has(t.id));

  return (
    <div className="space-y-10">
      {yetki === "yok" && (
        <div className="flex items-start gap-3 rounded-lg border border-brand/30 bg-brand-50 px-4 py-3 text-sm text-brand">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Yönetim paneline erişim yetkin yok.
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card px-5 py-4 shadow-card">
        <div>
          <p className="text-sm font-semibold text-ink">
            Merhaba{user.full_name ? ` ${user.full_name.split(" ")[0]}` : ""}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            {isCore ? <Eye className="h-3.5 w-3.5 text-brand" /> : <ShieldCheck className="h-3.5 w-3.5 text-brand" />}
            {isAdmin
              ? "Yönetici olarak tüm takımların sürecini görüyor ve düzenleyebiliyorsun."
              : isCore
                ? "Core Team üyesi olarak tüm takımların sürecini salt okunur görüntülüyorsun."
                : `${teams.length} takımın sürecini görebilirsin. Diğer takımların yalnızca genel bilgileri görünür.`}
          </p>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="rounded border border-line bg-page px-2.5 py-1 uppercase text-ink-soft">
            ROL: {isAdmin ? "YÖNETİCİ" : isCore ? "CORE TEAM" : "ÜYE"}
          </span>
          {isAdmin && (
            <Link href="/admin/takimlar" className="font-semibold text-brand hover:underline">
              Takımları yönet →
            </Link>
          )}
        </div>
      </div>

      {teams.length ? (
        <PipelineBoard title={allVisible ? `Tüm Takımlar (${teams.length})` : "Takımların"} teams={teams} />
      ) : (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-line bg-card px-6 py-14 text-center">
          <UsersRound className="h-8 w-8 text-muted" />
          <p className="mt-3 font-semibold text-ink">Henüz bir takıma bağlanmadın</p>
          <p className="mt-1 max-w-md text-sm text-muted">
            Hesabın oluşturuldu. Takım kaptanın veya bir yönetici seni e-posta adresinle takım kadrosuna eklediğinde
            takımının süreci burada görünecek.
          </p>
        </div>
      )}

      <StageActivityFeed items={activity} showTeam />

      <OtherTeams teams={others} />
    </div>
  );
}

/**
 * CI/CD Pipeline tablosu: takımlar alt alta hizalanır, Core Team tek bakışta
 * hangi takım hangi raporda veya aşamada karşılaştırabilir.
 */
function PipelineBoard({ title, teams }: { title: string; teams: TeamWithStages[] }) {
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        <div className="flex items-center gap-3 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-success" /> Geçti
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-warning" /> Devam
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand" /> Elendi
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {teams.map((team) => {
          const summary = summarizeStages(team.team_stages);
          return (
            <article
              key={team.id}
              className="rounded-2xl border border-line bg-card p-5 shadow-card transition-all hover:border-brand/60 hover:shadow-card-hover sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <TeamAvatar name={team.name} logoUrl={team.logo_url} className="h-11 w-11 text-xs" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/teknofest/${team.slug}#takip`}
                        className="truncate text-base font-semibold text-ink hover:text-brand"
                      >
                        {team.name}
                      </Link>
                      {team.can_edit && (
                        <span className="rounded border border-brand/30 bg-brand-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand">
                          Kaptan / Yetkili
                        </span>
                      )}
                    </div>
                    <p className="truncate font-mono text-xs text-muted">{team.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-ink">%{summary.percent}</span>
                  <StatusBadge status={summary.overall} />
                  <Link
                    href={`/teknofest/${team.slug}#takip`}
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-page px-3 py-1.5 font-mono text-xs font-medium text-ink transition hover:border-brand hover:text-brand"
                  >
                    {team.can_edit ? "Yönet" : "Detay"} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="mt-4">
                <StageProgress stages={team.team_stages} />
              </div>

              {summary.current?.note && (
                <p className="mt-3 rounded-r-lg border-l-2 border-brand bg-page px-3 py-2 text-xs text-ink-soft">
                  <span className="font-mono font-semibold text-ink">{summary.current.title}:</span>{" "}
                  {summary.current.note}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** Diğer takımlar: yalnızca varlık, fotoğraf ve yarışma kategorisi — süreç gizli */
function OtherTeams({ teams }: { teams: Team[] }) {
  if (!teams.length) return null;
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-lg font-semibold text-ink">Diğer kulüp takımları</h2>
        <p className="flex items-center gap-1.5 font-mono text-xs text-muted">
          <Lock className="h-3.5 w-3.5 text-brand" /> Süreç bilgileri yalnızca kendi üyelerine ve Core Team&apos;e açık
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {teams.map((team) => (
          <Link
            key={team.id}
            href={`/teknofest/${team.slug}`}
            className="group overflow-hidden rounded-2xl border border-line bg-card shadow-card transition-all hover:border-brand hover:shadow-card-hover"
          >
            <TeamPhoto
              name={team.name}
              photoUrl={team.photo_url}
              className="border-b border-line/60"
              imgClassName="transition-transform duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
            <div className="p-4">
              <p className="text-sm font-bold text-ink transition-colors group-hover:text-brand">{team.name}</p>
              <p className="mt-1 truncate text-xs text-muted">{team.category}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function BoardSkeleton() {
  return (
    <div className="space-y-4">
      {[0, 1].map((i) => (
        <div key={i} className="h-44 animate-pulse rounded-xl border border-line bg-card" />
      ))}
    </div>
  );
}
