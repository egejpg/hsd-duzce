import { Activity, ArrowLeft, CalendarRange, GraduationCap, Tag, Users } from "lucide-react";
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
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_65%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-10 lg:px-8 lg:py-14">
          <Link href="/teknofest" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand">
            <ArrowLeft className="h-4 w-4" /> Tüm takımlar
          </Link>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_440px]">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                <span className="h-px w-8 bg-brand" />
                {team.category}
              </p>
              <div className="mt-5 flex items-center gap-4">
                {team.logo_url && <TeamAvatar name={team.name} logoUrl={team.logo_url} className="h-16 w-16" />}
                <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{team.name}</h1>
              </div>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{team.summary}</p>
            </div>
            <TeamPhoto
              name={team.name}
              photoUrl={team.photo_url}
              className="rounded-2xl border border-line"
              sizes="(min-width: 1024px) 440px, 100vw"
              priority
            />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_300px] lg:px-8">
        <div className="space-y-14">
          <section>
            <h2 className="text-xl font-bold text-ink">Proje hakkında</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
              {(team.description || team.summary).split(/\n{2,}/).map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Takım</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {team.team_members.map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface text-sm font-bold text-ink-soft">
                    {m.full_name
                      .split(" ")
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{m.full_name}</p>
                    <p className="truncate text-sm text-muted">{m.role}</p>
                  </div>
                  {m.linkedin_url && (
                    <a
                      href={m.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.full_name} LinkedIn`}
                      className="text-muted hover:text-brand"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              ))}
              {!team.team_members.length && <p className="text-sm text-muted">Takım üyeleri yakında eklenecek.</p>}
            </div>
          </section>

          <section id="takip" className="scroll-mt-24">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-brand" />
              <h2 className="text-xl font-bold text-ink">Durum takibi</h2>
            </div>
            <div className="mt-5">
              <Suspense fallback={<TrackingSkeleton />}>
                <TeamTracking slug={team.slug} />
              </Suspense>
            </div>
          </section>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-line bg-white p-6 lg:sticky lg:top-24">
          {[
            { icon: Tag, label: "Kategori", value: team.category },
            { icon: CalendarRange, label: "Sezon", value: `Teknofest ${team.season}` },
            { icon: GraduationCap, label: "Danışman", value: team.advisor ?? "Belirtilmedi" },
            { icon: Users, label: "Üye sayısı", value: `${team.team_members.length} kişi` },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-light text-brand">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-muted">{label}</p>
                <p className="text-sm font-semibold text-ink">{value}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
