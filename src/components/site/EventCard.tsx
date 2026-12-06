import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import type { EventItem } from "@/lib/types";
import { cn, formatDate, formatTime } from "@/lib/utils";
import { EventCover } from "./EventCover";

export function EventCard({ event, past = false }: { event: EventItem; past?: boolean }) {
  return (
    <Link
      href={`/etkinlikler/${event.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:border-ink/15 hover:shadow-card-hover",
        past && "opacity-90",
      )}
    >
      <EventCover
        title={event.title}
        coverUrl={event.cover_url}
        startsAt={event.starts_at}
        category={event.category}
        className={cn(past && "grayscale-[40%]")}
      />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold leading-snug text-ink transition group-hover:text-brand">
          {event.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{event.summary}</p>
        <div className="mt-auto space-y-1.5 pt-5 text-[13px] text-ink-soft">
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-brand" />
            {formatDate(event.starts_at, { weekday: "long" })} · {formatTime(event.starts_at)}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-brand" />
            <span className="truncate">{event.location}</span>
          </p>
        </div>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">
          {past ? "Etkinliği incele" : "Detaylar ve kayıt"}
          <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
