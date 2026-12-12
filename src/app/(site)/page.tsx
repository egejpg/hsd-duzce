import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";
import { AboutVideo } from "@/components/home/AboutVideo";
import { Hero } from "@/components/home/Hero";
import { StatCounter } from "@/components/home/StatCounter";
import { EventCard } from "@/components/site/EventCard";
import { TeamCard } from "@/components/site/TeamCard";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { getEventBuckets, getFeaturedEvents, getStats, getTeams } from "@/lib/data/public";

const ICT_SPECS = [
  { code: "01", title: "Network", detail: "Yönlendirme, anahtarlama, WLAN ve ağ güvenliği" },
  { code: "02", title: "Cloud", detail: "Huawei Cloud, yapay zeka servisleri ve büyük veri" },
  { code: "03", title: "Computing", detail: "openEuler, openGauss ve sistem mimarisi" },
  { code: "04", title: "Innovation", detail: "Takım halinde gerçek dünya problemi çözen ürün geliştirme" },
];

export default async function HomePage() {
  const [featured, { upcoming }, teams, stats] = await Promise.all([
    getFeaturedEvents(3),
    getEventBuckets(),
    getTeams(),
    getStats(),
  ]);

  return (
    <>
      <Hero upcoming={upcoming} />

      {/* Rakamlarla HSD — ince çizgili teknik şerit */}
      {stats.length > 0 && (
        <section className="border-b border-line bg-card">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-line px-5 lg:grid-cols-4 lg:px-8">
            {stats.map((stat, i) => (
              <div
                key={stat.id}
                className={`py-6 ${i % 2 === 0 ? "pr-5" : "pl-5"} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} lg:px-6 first:lg:pl-0 last:lg:pr-0`}
              >
                <p className="font-mono text-xs uppercase tracking-wider text-muted">{stat.label}</p>
                <p className="mt-1.5 font-mono text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  <StatCounter value={stat.value} suffix="" />
                  {stat.suffix && <span className="text-brand">{stat.suffix}</span>}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 01 / HSD nedir? */}
      <AboutVideo />

      {/* 02 / Öne çıkan etkinlikler — kart yığını yerine takvim/ajanda satırları */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Etkinlikler"
          title="Öne çıkan oturumlar ve atölyeler"
          description="Uygulamalı teknik atölyeler, yarışma hazırlık buluşmaları ve sektör söyleşileri."
          action={
            <Link href="/etkinlikler" className={buttonStyles({ variant: "outline" })}>
              Tüm takvim <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        {featured.length ? (
          <div className="mt-10 divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
            {featured.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-xl border border-line bg-card p-8 text-center text-sm text-muted">
            Yakında yeni etkinlikler duyurulacak.
          </p>
        )}
      </section>

      {/* 03 / Teknofest */}
      <section className="border-y border-line bg-surface/45">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            index="03"
            eyebrow="Teknofest"
            title="Teknofest'te Düzce'yi temsil eden takımlar"
            description="Ziyaretçiler tüm takımların çalışma alanlarını ve kadrolarını inceleyebilir; takım üyeleri ve Core Team aşama sürecini içeriden takip eder."
            action={
              <Link href="/teknofest" className={buttonStyles({ variant: "outline" })}>
                Tüm takımlar ({teams.length}) <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teams.slice(0, 5).map((team, i) => (
              <Reveal key={team.id} delay={i * 0.03}>
                <TeamCard team={team} members={team.team_members} />
              </Reveal>
            ))}
            <Reveal delay={0.12}>
              <Link
                href="/teknofest/takip"
                className="group flex h-full flex-col justify-between rounded-xl border border-night bg-night p-6 text-white transition hover:bg-night-soft dark:border-line"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-white/60">
                    <span>&lt;PIPELINE/&gt;</span>
                    <Lock className="h-3.5 w-3.5 text-brand" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">İç Durum Takibi Panosu</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    Başvurudan finale tüm rapor ve eleme aşamaları. Takım üyeleri kendi takımını, Core Team tüm
                    takımların hattını görür.
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px]">
                    <span className="rounded bg-white/10 px-2 py-0.5 text-emerald-400">✓ Başvuru</span>
                    <span className="text-white/30">→</span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-amber-300">● ÖTR</span>
                    <span className="text-white/30">→</span>
                    <span className="rounded bg-white/5 px-2 py-0.5 text-white/45">○ KTR</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-white group-hover:text-brand">
                    Giriş yap ve hattı aç <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 / ICT Competition — cam efektli ikon kutuları yerine teknik şartname tablosu */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-line bg-card">
          <div className="grid divide-y divide-line lg:grid-cols-[1.15fr_1fr] lg:divide-x lg:divide-y-0">
            <div className="p-7 sm:p-10">
              <SectionHeading
                index="04"
                eyebrow="Huawei ICT Competition"
                title="Ulusal finalden global finale uzanan çalışma programı."
                description="Çalışma grupları, çıkmış soru çözümleri ve akran mentorluğu ile uluslararası bilişim yarışmasına dönem boyunca düzenli hazırlanıyoruz."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/ict-competition" className={buttonStyles({ size: "lg" })}>
                  Programı incele <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: "outline", size: "lg" })}
                >
                  Çalışma grubuna başvur <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <dl className="divide-y divide-line bg-page/50">
              {ICT_SPECS.map((track) => (
                <div key={track.code} className="grid grid-cols-[44px_1fr] items-baseline gap-3 px-6 py-4 sm:px-8">
                  <dt className="font-mono text-xs font-semibold text-brand">{track.code}</dt>
                  <dd>
                    <p className="text-sm font-semibold text-ink">{track.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{track.detail}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Bize Katıl — büyük kırmızı blok yok; %8 vurgu kuralına uygun editoryal davet */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-card p-7 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              <span className="font-semibold text-brand">&lt;JOIN/&gt;</span> · Açık Üyelik Çağrısı
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Bölümün veya sınıfın fark etmez — üretime katıl.
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
              Atölyelere katılmak, Teknofest takımlarında görev almak veya topluluk ekibinde yer almak için formu
              doldurman yeterli.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={siteConfig.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ size: "lg" })}
            >
              Üyelik formunu doldur <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link href="/bizi-taniyin" className={buttonStyles({ variant: "outline", size: "lg" })}>
              Bizi tanıyın
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
