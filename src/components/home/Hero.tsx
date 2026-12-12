import { ArrowRight, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { EventItem } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/utils";

export function Hero({ upcoming }: { upcoming: EventItem[] }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-page">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-brand/[0.06] blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.95fr] lg:gap-14 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1 text-xs font-semibold text-ink-soft shadow-xs">
            <span className="h-2 w-2 rounded-full bg-brand" />
            {siteConfig.university}
          </span>

          <h1 className="mt-5 text-[2.4rem] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[3.4rem]">
            HUAWEI Student Developers <span className="text-brand">Düzce</span>
          </h1>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-soft sm:text-lg">
            Öncü teknolojilere ilgi duyan üniversite öğrencilerini atölyeler, Teknofest takımları ve Huawei ICT
            Competition çalışma gruplarıyla bir araya getiriyor; birlikte öğrenip birlikte üretiyoruz.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/etkinlikler" className={buttonStyles({ size: "lg" })}>
              Etkinlikleri Keşfet <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/teknofest" className={buttonStyles({ variant: "outline", size: "lg" })}>
              Teknofest Takımları
            </Link>
          </div>
        </div>

        {/* hsdturkiye.com yan panel kompakt etkinlik kartları */}
        <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-card">
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <h2 className="text-sm font-bold text-ink">Yaklaşan Etkinlikler</h2>
            <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-white">
              {upcoming.length} etkinlik
            </span>
          </div>

          {upcoming.length ? (
            <div className="space-y-3 p-4">
              {upcoming.slice(0, 3).map((event) => {
                const isOnline = event.location.toLocaleLowerCase("tr-TR").includes("online");
                return (
                  <Link
                    key={event.id}
                    href={`/etkinlikler/${event.slug}`}
                    className="group block rounded-xl border border-line bg-card p-4 transition-all hover:border-brand hover:shadow-card-hover"
                  >
                    <p className="line-clamp-2 text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
                      {event.title}
                    </p>
                    <div className="mt-2.5 flex flex-col gap-1.5 text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-brand" />
                        {formatDate(event.starts_at, { day: "numeric", month: "long" })} · {formatTime(event.starts_at)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        {isOnline ? (
                          <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded bg-brand text-[9px] font-bold text-white">
                            @
                          </span>
                        ) : (
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" />
                        )}
                        <span className="truncate">{event.location}</span>
                      </span>
                    </div>
                  </Link>
                );
              })}
              <Link
                href="/etkinlikler"
                className="block pt-1 text-center text-xs font-semibold text-brand hover:underline"
              >
                Tüm etkinlikleri gör →
              </Link>
            </div>
          ) : (
            <p className="px-5 py-10 text-center text-sm text-muted">Yeni dönem etkinlikleri yakında duyurulacak.</p>
          )}
        </div>
      </div>
    </section>
  );
}
