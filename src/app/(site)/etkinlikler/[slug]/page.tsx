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
  // Cache Components en az bir parametre ister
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

  const sameDay =
    event.ends_at && formatDate(event.ends_at) === formatDate(event.starts_at);

  return (
    <article className="mx-auto max-w-5xl px-5 py-10 lg:px-8 lg:py-14">
      <Link href="/etkinlikler" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand">
        <ArrowLeft className="h-4 w-4" /> Tüm etkinlikler
      </Link>

      <EventCover
        title={event.title}
        coverUrl={event.cover_url}
        startsAt={event.starts_at}
        category={event.category}
        className="mt-6 aspect-[21/9] rounded-[28px]"
        sizes="(min-width: 1024px) 1024px, 100vw"
        priority
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">{event.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{event.summary}</p>
          <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-ink-soft">
            {event.description.split(/\n{2,}/).map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-line bg-white p-6 shadow-card lg:sticky lg:top-24">
          <dl className="space-y-4 text-sm">
            <div className="flex gap-3">
              <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <dt className="font-semibold text-ink">Tarih</dt>
                <dd className="text-muted">
                  {formatDate(event.starts_at, { weekday: "long" })}
                  {event.ends_at && !sameDay && ` – ${formatDate(event.ends_at)}`}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <dt className="font-semibold text-ink">Saat</dt>
                <dd className="text-muted">
                  {formatTime(event.starts_at)}
                  {event.ends_at && sameDay && ` – ${formatTime(event.ends_at)}`}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <div>
                <dt className="font-semibold text-ink">Konum</dt>
                <dd className="text-muted">{event.location}</dd>
              </div>
            </div>
          </dl>
          {isPast && (
            <p className="mt-6 rounded-2xl bg-surface px-4 py-3 text-center text-sm font-medium text-muted">
              Bu etkinlik tamamlandı.
            </p>
          )}
          {!isPast && event.registration_url && (
            <a
              href={event.registration_url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ className: "mt-6 w-full" })}
            >
              Kayıt ol <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </aside>
      </div>
    </article>
  );
}
