import { Calendar, CheckCircle2, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { EventItem } from "@/lib/types";
import { cn, formatDate, formatTime } from "@/lib/utils";

/** hsdturkiye.com etkinlik kartı düzeni: üst görsel, kalın başlık, 3 satır özet, ayırıcı çizgi altında tarih/konum ve kulüp etiketi. */
export function EventCard({ event, past = false }: { event: EventItem; past?: boolean }) {
  const isOnline = event.location.toLocaleLowerCase("tr-TR").includes("online");
  const shortDate = formatDate(event.starts_at, { day: "numeric", month: "short", year: "numeric" });

  return (
    <Link
      href={`/etkinlikler/${event.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-card transition-all hover:border-brand hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-brand",
        past && "opacity-90",
      )}
    >
      {/* Görsel üst alanı */}
      <div className="relative h-48 w-full overflow-hidden border-b border-line/60 bg-surface">
        {event.cover_url ? (
          <Image
            src={event.cover_url}
            alt={event.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className={cn(
              "object-cover transition-transform duration-500 group-hover:scale-105",
              past && "grayscale opacity-70",
            )}
          />
        ) : (
          <div
            className={cn(
              "flex h-full w-full items-center justify-center bg-card p-8 transition-transform duration-500 group-hover:scale-105",
              past && "grayscale opacity-70",
            )}
          >
            <Image src="/logo.svg" alt="HSD" width={220} height={66} className="h-14 w-auto dark:hidden" />
            <Image src="/logo-white.svg" alt="HSD" width={220} height={66} className="hidden h-14 w-auto dark:block" />
          </div>
        )}

        {past && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-ink-soft shadow-xs">
            <CheckCircle2 className="h-3.5 w-3.5 text-muted" />
            Sona Erdi
          </span>
        )}
      </div>

      {/* Gövde */}
      <div className="flex flex-grow flex-col p-5">
        <h3
          className={cn(
            "text-lg font-bold leading-snug transition-colors",
            past ? "text-ink-soft group-hover:text-ink" : "text-ink group-hover:text-brand",
          )}
        >
          {event.title}
        </h3>

        {event.summary && (
          <p className="mt-2 flex-grow line-clamp-3 text-sm leading-relaxed text-ink-soft">{event.summary}</p>
        )}

        {/* Alt meta alanı */}
        <div className="mt-4 space-y-2 border-t border-line/70 pt-4 text-sm text-muted">
          <p className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-brand" />
            <span>
              {shortDate} {formatTime(event.starts_at)}
            </span>
          </p>

          <p className="flex items-center gap-2">
            {isOnline ? (
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-brand text-[10px] font-bold leading-none text-white">
                @
              </span>
            ) : (
              <MapPin className="h-4 w-4 shrink-0 text-brand" />
            )}
            <span className="truncate">{event.location}</span>
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="inline-block rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-ink-soft">
              {siteConfig.name}
            </span>
            <span className="inline-block rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-ink-soft">
              {event.category}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
