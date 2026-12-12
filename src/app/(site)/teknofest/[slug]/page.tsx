import { Activity, ArrowLeft, Crown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LinkedinIcon } from "@/components/site/SocialIcons";
import { TeamAvatar, TeamPhoto } from "@/components/site/TeamAvatar";
import { TeamTracking, TrackingSkeleton } from "@/components/site/TeamTracking";
import { getTeamBySlug, getTeams } from "@/lib/data/public";

export async function generateStaticParams() {
  const teams = await getTeams();
  return teams.length ? teams.map((t) => ({ slug: t.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/teknofest/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);
  if (!team) return { title: "Takım bulunamadı" };
  return { title: `${team.name} – Teknofest`, description: team.summary };
}

export default function TeamPage(props: PageProps<"/teknofest/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto h-[70vh] max-w-6xl px-5" />}>
      <TeamDetail {...props} />
    </Suspense>
  );
}

async function TeamDetail({ params }: PageProps<"/teknofest/[slug]">) {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);
  if (!team) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-page">
        <div
          aria-hidden
          className="bg-blueprint pointer-events-none absolute inset-0 opacity-45 [mask-image:linear-gradient(to_left,black_10%,transparent_75%)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-10 lg:px-8 lg:py-14">
          <Link
            href="/teknofest"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted hover:text-brand"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Tüm takımlar
          </Link>

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-brand">
                &lt;TF&apos;{team.season.slice(-2)}&gt; // {team.category}
              </p>
              <div className="mt-4 flex items-center gap-4">
                {team.logo_url && <TeamAvatar name={team.name} logoUrl={team.logo_url} className="h-14 w-14" />}
                <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">{team.name}</h1>
              </div>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">{team.summary}</p>
            </div>
            <TeamPhoto
              name={team.name}
              photoUrl={team.photo_url}
              className="rounded-xl border border-line"
              sizes="(min-width: 1024px) 420px, 100vw"
              priority
            />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_280px] lg:px-8">
        <div className="space-y-12">
          <section>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">01 / PROJE ÖZETİ</p>
            <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">Çalışma alanı ve teknik kapsam</h2>
            <div className="mt-4 max-w-[68ch] space-y-4 text-[15px] leading-relaxed text-ink-soft">
              {(team.description || team.summary).split(/\n{2,}/).map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">02 / KADRO</p>
                <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">Takım üyeleri</h2>
              </div>
              <span className="font-mono text-xs text-muted">{team.team_members.length} kişi</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {team.team_members.map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-xl border border-line bg-card p-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-page font-mono text-xs font-semibold text-ink-soft">
                    {m.full_name
                      .split(" ")
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-ink">
                      <span className="truncate">{m.full_name}</span>
                      {m.is_captain && (
                        <span title="Takım Kaptanı" className="shrink-0 text-warning">
                          <Crown className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </p>
                    <p className="truncate font-mono text-xs text-muted">{m.role}</p>
                  </div>
                  {m.linkedin_url && (
                    <a
                      href={m.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.full_name} LinkedIn`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted hover:border-brand hover:text-brand"
                    >
                      <LinkedinIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
              {!team.team_members.length && <p className="text-sm text-muted">Takım üyeleri yakında eklenecek.</p>}
            </div>
          </section>

          <section id="takip" className="scroll-mt-24">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">03 / İÇ SÜREÇ HATTI</p>
            <div className="mt-1.5 flex items-center gap-2">
              <Activity className="h-4 w-4 text-brand" />
              <h2 className="text-xl font-semibold tracking-tight text-ink">Durum takibi</h2>
            </div>
            <div className="mt-4">
              <Suspense fallback={<TrackingSkeleton />}>
                <TeamTracking slug={team.slug} />
              </Suspense>
            </div>
          </section>
        </div>

        <aside className="h-fit overflow-hidden rounded-xl border border-line bg-card lg:sticky lg:top-24">
          <div className="border-b border-line bg-surface/50 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-muted">
            Takım Künyesi
          </div>
          <dl className="divide-y divide-line px-5">
            {[
              { label: "Yarışma Alanı", value: team.category },
              { label: "Sezon", value: `Teknofest ${team.season}`, mono: true },
              { label: "Akademik Danışman", value: team.advisor ?? "Belirtilmedi" },
              { label: "Kadro", value: `${team.team_members.length} üye`, mono: true },
            ].map(({ label, value, mono }) => (
              <div key={label} className="py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{label}</dt>
                <dd className={`mt-0.5 text-sm font-medium text-ink ${mono ? "font-mono" : ""}`}>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </>
  );
}
