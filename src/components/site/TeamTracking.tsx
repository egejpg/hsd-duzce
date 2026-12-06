import { Lock, LogIn } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { getDemoTrackedTeams, getTrackedTeam } from "@/lib/data/tracking";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { TeamWithStages } from "@/lib/types";
import { summarizeStages } from "@/lib/utils";
import { DemoBanner } from "./DemoBanner";
import { StageTimeline } from "./StageTimeline";
import { StatusBadge } from "./StatusBadge";

/** Takım detayındaki gizli "Durum Takibi" bölümü. <Suspense> içinde render edilir. */
export async function TeamTracking({ slug }: { slug: string }) {
  if (!isSupabaseConfigured) {
    const team = getDemoTrackedTeams().find((t) => t.slug === slug);
    return (
      <div className="space-y-5">
        <DemoBanner />
        {team && <TrackingBody team={team} />}
      </div>
    );
  }

  const user = await getCurrentUser();
  if (!user) {
    return (
      <Locked
        title="Bu bölüm üyelere özel"
        text="Takımın yarışma sürecini yalnızca takım üyeleri ve yetkililer görebilir. Görüntülemek için giriş yap."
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
        text="Bu takımın durum takibini görmek için takıma eklenmiş olman gerekiyor. Bir hata olduğunu düşünüyorsan yöneticilerle iletişime geç."
      />
    );
  }
  return <TrackingBody team={team} />;
}

function TrackingBody({ team }: { team: TeamWithStages }) {
  const summary = summarizeStages(team.team_stages);
  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Genel durum</p>
          <div className="mt-1 flex items-center gap-3">
            <span className="text-2xl font-bold text-ink">%{summary.percent}</span>
            <StatusBadge status={summary.overall} />
          </div>
        </div>
        {summary.current && (
          <div className="text-right">
            <p className="text-sm text-muted">Güncel aşama</p>
            <p className="mt-1 font-semibold text-ink">{summary.current.title}</p>
          </div>
        )}
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
        <div className="h-full rounded-full bg-gradient-to-r from-brand to-brand-dark" style={{ width: `${summary.percent}%` }} />
      </div>
      <div className="mt-8">
        <StageTimeline stages={team.team_stages} canEdit={team.can_edit} />
      </div>
      {team.can_edit && (
        <p className="mt-6 border-t border-line pt-4 text-xs text-muted">
          Kaptan veya yönetici olduğun için aşamaları güncelleyebilirsin. Aşama ekleme/silme yönetim panelinden yapılır.
        </p>
      )}
    </div>
  );
}

function Locked({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-8 text-center sm:p-12">
      <div className="relative mx-auto max-w-md">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-surface text-ink-soft">
          <Lock className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    </div>
  );
}

export function TrackingSkeleton() {
  return (
    <div className="animate-pulse rounded-3xl border border-line bg-white p-8">
      <div className="h-6 w-40 rounded bg-surface" />
      <div className="mt-6 h-2 rounded bg-surface" />
      <div className="mt-8 space-y-6">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-4">
            <div className="h-8 w-8 rounded-full bg-surface" />
            <div className="h-5 w-48 rounded bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}
