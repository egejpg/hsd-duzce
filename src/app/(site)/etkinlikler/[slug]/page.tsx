import { ArrowLeft, CalendarDays, Clock, ExternalLink, MapPin } from "lucide-react";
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
      <Link
        href="/etkinlikler"
        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted hover:text-brand"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Tüm etkinlikler
      </Link>

      <EventCover
        title={event.title}
        coverUrl={event.cover_url}
        startsAt={event.starts_at}
        category={event.category}
        className="mt-6 aspect-[21/9] rounded-xl"
        sizes="(min-width: 1024px) 1024px, 100vw"
        priority
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          <h1 className="text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">{event.title}</h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">{event.summary}</p>
          <div className="mt-8 max-w-[68ch] space-y-4 border-t border-line pt-6 text-[15px] leading-relaxed text-ink-soft">
            {event.description.split(/\n{2,}/).map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
        </div>

        <aside className="h-fit overflow-hidden rounded-xl border border-line bg-card lg:sticky lg:top-24">
          <div className="border-b border-line bg-surface/50 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-muted">
            Oturum Bilgisi
          </div>
          <dl className="divide-y divide-line px-5 text-sm">
            <div className="flex gap-3 py-4">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Tarih</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {formatDate(event.starts_at, { weekday: "long" })}
                  {event.ends_at && !sameDay && ` – ${formatDate(event.ends_at)}`}
                </dd>
              </div>
            </div>
            <div className="flex gap-3 py-4">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Saat</dt>
                <dd className="mt-0.5 font-mono text-xs font-medium text-ink">
                  {formatTime(event.starts_at)}
                  {event.ends_at && sameDay && ` – ${formatTime(event.ends_at)}`}
                </dd>
              </div>
            </div>
            <div className="flex gap-3 py-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Konum</dt>
                <dd className="mt-0.5 text-ink">{event.location}</dd>
              </div>
            </div>
          </dl>

          {isPast && (
            <div className="border-t border-line bg-surface/50 px-5 py-3 text-center font-mono text-xs uppercase tracking-wider text-muted">
              [TAMAMLANDI]
            </div>
          )}
          {!isPast && event.registration_url && (
            <div className="border-t border-line p-4">
              <a
                href={event.registration_url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ className: "w-full" })}
              >
                Kayıt ol <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
