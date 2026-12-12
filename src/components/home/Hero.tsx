import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { EventItem } from "@/lib/types";
import { dateParts, formatTime } from "@/lib/utils";

export function Hero({ upcoming }: { upcoming: EventItem[] }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-page">
      <div
        aria-hidden
        className="bg-blueprint pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black_15%,transparent_70%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.95fr] lg:gap-14 lg:px-8 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
            <span className="font-semibold text-brand">&lt;HSD&gt;</span>
            <span aria-hidden className="text-line">
              /
            </span>
            <span>{siteConfig.university}</span>
          </p>

          <h1 className="mt-5 text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-ink sm:text-[3.35rem]">
            Teknolojiyi{" "}
            <span className="inline-flex items-baseline whitespace-nowrap">
              <span aria-hidden className="font-mono font-normal text-brand">
                &lt;
              </span>
              <span className="px-1">birlikte</span>
              <span aria-hidden className="font-mono font-normal text-brand">
                &gt;
              </span>
            </span>{" "}
            öğreniyor, takımlarla üretiyoruz.
          </h1>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg">
            Atölyeler, Teknofest takımları ve Huawei ICT Competition çalışma gruplarıyla öğrencileri mühendislik
            kültürü ve üretimle buluşturuyoruz.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/teknofest" className={buttonStyles({ size: "lg" })}>
              Teknofest Takımları <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/etkinlikler" className={buttonStyles({ variant: "outline", size: "lg" })}>
              Etkinlik Takvimi
            </Link>
            <a
              href={siteConfig.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-ink-soft hover:text-brand"
            >
              Üyelik formu <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Ajanda */}
        <div className="overflow-hidden rounded-xl border border-line bg-card">
          <div className="flex items-center justify-between border-b border-line bg-surface/50 px-5 py-3">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-ink-soft">
              Yaklaşan Takvim ({upcoming.length})
            </span>
            <Link href="/etkinlikler" className="font-mono text-xs font-medium text-brand hover:underline">
              tümü →
            </Link>
          </div>
          {upcoming.length ? (
            <ul className="divide-y divide-line">
              {upcoming.slice(0, 3).map((event) => {
                const { day, month } = dateParts(event.starts_at);
                return (
                  <li key={event.id}>
                    <Link
                      href={`/etkinlikler/${event.slug}`}
                      className="group grid grid-cols-[56px_1fr_auto] items-start gap-4 px-5 py-4 transition hover:bg-surface/60"
                    >
                      <div className="rounded border border-line bg-page px-2 py-1.5 text-center font-mono">
                        <p className="text-lg font-semibold leading-none text-ink">{day}</p>
                        <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-brand">{month}</p>
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                          {event.category} · {formatTime(event.starts_at)}
                        </span>
                        <p className="mt-0.5 font-medium leading-snug text-ink group-hover:text-brand">{event.title}</p>
                        <p className="mt-1 truncate text-xs text-muted">{event.location}</p>
                      </div>
                      <span
                        aria-hidden
                        className="pt-1 font-mono text-xs text-brand opacity-0 transition group-hover:opacity-100"
                      >
                        &gt;
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-5 py-8 text-sm text-muted">Yeni dönem etkinlikleri yakında duyurulacak.</p>
          )}
        </div>
      </div>
    </section>
  );
}
