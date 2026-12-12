import { Activity, ArrowLeft, CalendarRange, Crown, GraduationCap, Tag, Users } from "lucide-react";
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

function initials(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toLocaleUpperCase("tr-TR");
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toLocaleUpperCase("tr-TR");
}

async function TeamDetail({ params }: PageProps<"/teknofest/[slug]">) {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);
  if (!team) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-page">
        <div className="relative mx-auto max-w-6xl px-5 py-10 lg:px-8 lg:py-14">
          <Link href="/teknofest" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-brand">
            <ArrowLeft className="h-4 w-4" /> Tüm takımlar
          </Link>

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-[1fr_430px]">
            <div>
              <span className="inline-block rounded-md bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand">
                {team.category}
              </span>
              <div className="mt-4 flex items-center gap-4">
                {team.logo_url && <TeamAvatar name={team.name} logoUrl={team.logo_url} className="h-14 w-14" />}
                <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">{team.name}</h1>
              </div>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft sm:text-lg">{team.summary}</p>
            </div>
            <div className="overflow-hidden rounded-3xl border border-line bg-card p-2 shadow-card-hover">
              <TeamPhoto
                name={team.name}
                photoUrl={team.photo_url}
                className="rounded-2xl"
                sizes="(min-width: 1024px) 430px, 100vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_320px] lg:px-8">
        <div className="space-y-12">
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card sm:p-8">
            <h2 className="text-xl font-bold text-ink">Proje Hakkında</h2>
            <div className="mt-4 max-w-[68ch] space-y-4 text-[15px] leading-relaxed text-ink-soft">
              {(team.description || team.summary).split(/\n{2,}/).map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* hsdturkiye.com kulüp öğesi kartlarıyla aynı yapı */}
          <section>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-bold text-ink">Takım Üyeleri</h2>
              <span className="rounded-full bg-surface px-3 py-0.5 text-xs font-semibold text-ink-soft">
                {team.team_members.length} kişi
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {team.team_members.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3.5 rounded-xl border border-line bg-card p-3.5 shadow-card transition-colors hover:border-brand hover:bg-page"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface text-xs font-bold text-brand">
                    {initials(m.full_name)}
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
                    <p className="truncate text-xs text-muted">{m.role}</p>
                  </div>
                  {m.linkedin_url && (
                    <a
                      href={m.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.full_name} LinkedIn`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition hover:border-brand hover:text-brand"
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
            <div className="mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-brand" />
              <h2 className="text-xl font-bold text-ink">Durum Takibi</h2>
            </div>
            <Suspense fallback={<TrackingSkeleton />}>
              <TeamTracking slug={team.slug} />
            </Suspense>
          </section>
        </div>

        <aside className="h-fit space-y-4 rounded-3xl border border-line bg-card p-6 shadow-card lg:sticky lg:top-24">
          {[
            { icon: Tag, label: "Yarışma Alanı", value: team.category },
            { icon: CalendarRange, label: "Sezon", value: `Teknofest ${team.season}` },
            { icon: GraduationCap, label: "Akademik Danışman", value: team.advisor ?? "Belirtilmedi" },
            { icon: Users, label: "Kadro", value: `${team.team_members.length} üye` },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-page text-brand shadow-xs">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-medium text-muted">{label}</p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{value}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
