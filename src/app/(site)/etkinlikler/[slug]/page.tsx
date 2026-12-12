import { ArrowLeft, CalendarDays, CheckCircle2, Clock, ExternalLink, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EventCover } from "@/components/site/EventCover";
import { buttonStyles } from "@/components/ui/button";
import { getEventBuckets, getEventBySlug, getEvents } from "@/lib/data/public";
import { formatDate, formatTime } from "@/lib/utils";

export async function generateStaticParams() {
  const events = await getEvents();
  return events.length ? events.map((e) => ({ slug: e.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/etkinlikler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Etkinlik bulunamadı" };
  return { title: event.title, description: event.summary };
}

export default function EventDetailPage(props: PageProps<"/etkinlikler/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto h-[60vh] max-w-5xl animate-pulse px-5 py-16" />}>
      <EventDetail {...props} />
    </Suspense>
  );
}

async function EventDetail({ params }: PageProps<"/etkinlikler/[slug]">) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  const { past } = await getEventBuckets();
  const isPast = past.some((e) => e.id === event.id);

  const sameDay = event.ends_at && formatDate(event.ends_at) === formatDate(event.starts_at);

  return (
    <article className="mx-auto max-w-5xl px-5 py-10 lg:px-8 lg:py-14">
      <Link href="/etkinlikler" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-brand">
        <ArrowLeft className="h-4 w-4" /> Tüm etkinlikler
      </Link>

      <EventCover
        title={event.title}
        coverUrl={event.cover_url}
        startsAt={event.starts_at}
        category={event.category}
        className="mt-6 aspect-[21/9]"
        sizes="(min-width: 1024px) 1024px, 100vw"
        priority
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <h1 className="text-2xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">{event.title}</h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-soft sm:text-lg">{event.summary}</p>
          <div className="mt-8 max-w-[68ch] space-y-4 border-t border-line pt-6 text-[15px] leading-relaxed text-ink-soft">
            {event.description.split(/\n{2,}/).map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* hsdturkiye.com etkinlik detay ikon kartları */}
        <aside className="h-fit space-y-4 rounded-3xl border border-line bg-card p-6 shadow-card lg:sticky lg:top-24">
          <dl className="space-y-4 text-sm">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-page text-brand shadow-xs">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs font-medium text-muted">Ne Zaman?</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {formatDate(event.starts_at, { weekday: "long" })}
                  {event.ends_at && !sameDay && ` – ${formatDate(event.ends_at)}`}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-page text-brand shadow-xs">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs font-medium text-muted">Saat</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {formatTime(event.starts_at)}
                  {event.ends_at && sameDay && ` – ${formatTime(event.ends_at)}`}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-page text-brand shadow-xs">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs font-medium text-muted">Nerede?</dt>
                <dd className="mt-0.5 font-semibold text-ink">{event.location}</dd>
              </div>
            </div>
          </dl>

          {isPast && (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-line bg-page p-4 text-sm font-semibold text-muted">
              <CheckCircle2 className="h-4 w-4" /> Bu etkinlik sona erdi
            </div>
          )}

          {!isPast && event.registration_url && (
            <a
              href={event.registration_url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ size: "lg", className: "mt-2 w-full" })}
            >
              Kayıt ol <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </aside>
      </div>
    </article>
  );
}
