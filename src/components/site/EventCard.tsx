import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import type { EventItem } from "@/lib/types";
import { cn, dateParts, formatTime } from "@/lib/utils";

/**
 * Kart yığını yerine takvim / ajanda satırı:
 * Sol sütunda mono tarih damgası, ortada kategori + başlık + özet, sağda konum ve < > odak işareti.
 */
export function EventCard({ event, past = false }: { event: EventItem; past?: boolean }) {
  const { day, month, weekday } = dateParts(event.starts_at);
  const year = new Date(event.starts_at).getFullYear();

  return (
    <Link
      href={`/etkinlikler/${event.slug}`}
      className={cn(
        "group grid gap-4 bg-card px-5 py-5 transition-colors duration-150 hover:bg-surface/55 sm:px-6 md:grid-cols-[136px_1fr_220px] md:items-center md:gap-6",
        past && "opacity-80",
      )}
    >
      {/* Mono tarih sütunu */}
      <div className="flex items-baseline gap-3 font-mono md:flex-col md:gap-0.5">
        <span className="text-xl font-semibold tracking-tight text-ink">
          {day} <span className="uppercase text-brand">{month}</span>
        </span>
        <span className="text-xs text-muted">
          {year} · {formatTime(event.starts_at)}
        </span>
        <span className="hidden text-[11px] capitalize text-muted md:block">{weekday}</span>
      </div>

      {/* Başlık ve özet */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded border border-line bg-page px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
            {event.category}
          </span>
          {past && <span className="font-mono text-[11px] uppercase text-muted">[TAMAMLANDI]</span>}
        </div>
        <h3 className="mt-2 text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand sm:text-lg">
          {event.title}
        </h3>
        {event.summary && <p className="mt-1 line-clamp-2 max-w-[68ch] text-sm leading-relaxed text-muted">{event.summary}</p>}
      </div>

      {/* Konum + eylem */}
      <div className="flex items-center justify-between gap-3 md:flex-col md:items-end md:justify-center md:text-right">
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" />
          <span className="line-clamp-1 md:line-clamp-2">{event.location}</span>
        </p>
        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-ink-soft transition group-hover:text-brand">
          <span aria-hidden className="text-brand opacity-0 transition group-hover:opacity-100">
            &lt;
          </span>
          {past ? "incele" : "detay"}
          <ArrowUpRight className="h-3.5 w-3.5" />
          <span aria-hidden className="text-brand opacity-0 transition group-hover:opacity-100">
            &gt;
          </span>
        </span>
      </div>
    </Link>
  );
}
