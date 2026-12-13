import { Lock, LogIn } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { getDemoActivity, getDemoTrackedTeams, getRoster, getStageActivity, getTrackedTeam } from "@/lib/data/tracking";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { RosterMember, StageUpdate, TeamWithStages } from "@/lib/types";
import { summarizeStages } from "@/lib/utils";
import { DemoBanner } from "./DemoBanner";
import { RosterManager } from "./RosterManager";
import { StageActivityFeed } from "./StageActivityFeed";
import { StageTimeline } from "./StageTimeline";
import { StatusBadge } from "./StatusBadge";
import { TeamInfoEditor } from "./TeamInfoEditor";

/** Takım detayındaki gizli "Durum Takibi" bölümü. <Suspense> içinde render edilir. */
export async function TeamTracking({ slug }: { slug: string }) {
  if (!isSupabaseConfigured) {
    const team = getDemoTrackedTeams().find((t) => t.slug === slug);
    const activity = team ? getDemoActivity(team.id, 6) : [];
    return (
      <div className="space-y-5">
        <DemoBanner />
        {team && <TrackingBody team={team} activity={activity} roster={[]} isAdmin={false} />}
      </div>
    );
  }

  const user = await getCurrentUser();
  if (!user) {
    return (
      <Locked
        title="Bu bölüm üyelere özel"
        text="Takımın yarışma sürecini yalnızca takım üyeleri ve Core Team görebilir. Görüntülemek için giriş yap."
        action={
          <Link href={`/giris?next=/teknofest/${slug}`} className={buttonStyles()}>
            <LogIn className="h-4 w-4" /> Giriş yap
          </Link>
        }
      />
    );
  }

  const team = await getTrackedTeam(user, slug);
  if (!team) {
    return (
      <Locked
        title="Erişim yetkin yok"
        text="Bu takımın durum takibini görmek için takım kadrosuna hesabının bağlanmış olması veya Core Team üyesi olman gerekiyor."
      />
    );
  }

  const [activity, roster] = await Promise.all([
    getStageActivity({ teamId: team.id, limit: 8 }),
    team.can_edit ? getRoster(team.id) : Promise.resolve([]),
  ]);

  return <TrackingBody team={team} activity={activity} roster={roster} isAdmin={user.role === "admin"} />;
}

function TrackingBody({
  team,
  activity,
  roster,
  isAdmin,
}: {
  team: TeamWithStages;
  activity: StageUpdate[];
  roster: RosterMember[];
  isAdmin: boolean;
}) {
  const summary = summarizeStages(team.team_stages);
  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface/40 px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">İlerleme</p>
            <div className="mt-1 flex items-center gap-2.5">
              <span className="font-mono text-2xl font-semibold text-ink">%{summary.percent}</span>
              <StatusBadge status={summary.overall} />
              <span className="font-mono text-xs text-muted">
                ({summary.passed}/{summary.total} tamamlandı)
              </span>
            </div>
          </div>
          {summary.current && (
            <div className="text-left sm:text-right">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Aktif Aşama</p>
              <p className="mt-1 text-sm font-semibold text-ink">
                <span className="font-mono text-brand">&lt;</span> {summary.current.title}{" "}
                <span className="font-mono text-brand">&gt;</span>
              </p>
            </div>
          )}
        </div>

        <div className="px-5 py-5 sm:px-6">
          {/* Parçalı mühendislik ilerleme çubuğu (gradient yok) */}
          <div className="mb-6 grid grid-flow-col gap-1">
            {team.team_stages.map((s) => (
              <span
                key={s.id}
                className={
                  s.status === "passed"
                    ? "h-1.5 rounded-xs bg-success"
                    : s.status === "in_progress"
                      ? "h-1.5 rounded-xs bg-warning"
                      : s.status === "failed"
                        ? "h-1.5 rounded-xs bg-brand"
                        : "h-1.5 rounded-xs bg-line"
                }
              />
            ))}
          </div>

          <StageTimeline stages={team.team_stages} canEdit={team.can_edit} />

          {team.can_edit && (
            <p className="mt-5 border-t border-line pt-3.5 text-xs text-muted">
              Kaptan veya yönetici olduğun için aşama durumlarını, danışman/proje bilgilerini ve takım kadrosunu
              güncelleyebilirsin.
            </p>
          )}
        </div>
      </div>

      <StageActivityFeed items={activity} title="Aşama geçmişi" />

      {team.can_edit && (
        <>
          <TeamInfoEditor team={team} />
          <RosterManager teamId={team.id} members={roster} isAdmin={isAdmin} />
        </>
      )}
    </div>
  );
}

function Locked({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-card p-8 text-center shadow-card sm:p-10">
      <div className="mx-auto max-w-md">
        <span className="mx-auto grid h-10 w-10 place-items-center rounded-lg border border-line bg-page text-ink-soft">
          <Lock className="h-4 w-4 text-brand" />
        </span>
        <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
        {action && <div className="mt-5 flex justify-center">{action}</div>}
      </div>
    </div>
  );
}

export function TrackingSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-line bg-card p-6">
      <div className="h-5 w-36 rounded bg-surface" />
      <div className="mt-5 h-1.5 rounded bg-surface" />
      <div className="mt-6 space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-3">
            <div className="h-7 w-7 rounded bg-surface" />
            <div className="h-5 w-48 rounded bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}
