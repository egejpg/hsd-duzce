import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { EventItem } from "@/lib/types";
import { dateParts, formatTime } from "@/lib/utils";

export function Hero({ upcoming }: { upcoming: EventItem[] }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      {/* Arka plandaki yumuşak kırmızı ışık lekeleri */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -right-40 -top-48 h-[560px] w-[560px] rounded-full bg-brand/[0.20] blur-3xl" />
        <div className="absolute -bottom-56 right-1/3 h-[420px] w-[420px] rounded-full bg-brand/[0.06] blur-3xl" />
        <div className="absolute -left-48 top-1/4 h-[380px] w-[380px] rounded-full bg-brand/[0.05] blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:px-8 lg:pb-24">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <span className="h-px w-8 bg-brand" />
            {siteConfig.university}
          </p>
          <h1 className="mt-6 text-[2.5rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-[3.4rem]">
            Teknolojiyi <span className="text-brand">birlikte</span> öğreniyor, birlikte üretiyoruz.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Atölyeler, yarışmalar ve projelerle öğrencileri Huawei teknolojileri ve güçlü bir toplulukla
            buluşturuyoruz.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/etkinlikler" className={buttonStyles({ size: "lg" })}>
              Etkinlikler <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={siteConfig.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ variant: "outline", size: "lg" })}
            >
              Bize katıl
            </a>
          </div>
        </div>

        {/* Ajanda */}
        <div className="rounded-2xl border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <h2 className="text-sm font-semibold text-ink">Yaklaşan etkinlikler</h2>
            <Link href="/etkinlikler" className="text-sm font-medium text-brand hover:underline">
              Tümü
            </Link>
          </div>
          {upcoming.length ? (
            <ul className="divide-y divide-line">
              {upcoming.slice(0, 3).map((event) => {
                const { day, month } = dateParts(event.starts_at);
                return (
                  <li key={event.id}>
                    <Link href={`/etkinlikler/${event.slug}`} className="group flex gap-5 px-6 py-5 transition hover:bg-surface/70">
                      <div className="w-12 shrink-0 text-center">
                        <p className="text-2xl font-bold leading-none text-ink">{day}</p>
                        <p className="mt-1 text-xs font-semibold uppercase text-brand">{month}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold leading-snug text-ink group-hover:text-brand">{event.title}</p>
                        <p className="mt-1 truncate text-sm text-muted">
                          {formatTime(event.starts_at)} · {event.location}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-6 py-8 text-sm text-muted">Yeni etkinlikler yakında duyurulacak.</p>
          )}
        </div>
      </div>
    </section>
  );
}
