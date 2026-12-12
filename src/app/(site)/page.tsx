import { ArrowRight, ArrowUpRight, Cloud, Cpu, Lightbulb, Lock, Network } from "lucide-react";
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

const ICT_CARDS = [
  {
    icon: Network,
    tint: "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400",
    title: "Network",
    detail: "Yönlendirme, anahtarlama, WLAN ve kurumsal ağ güvenliği.",
  },
  {
    icon: Cloud,
    tint: "bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400",
    title: "Cloud",
    detail: "Huawei Cloud, yapay zeka servisleri ve büyük veri mimarileri.",
  },
  {
    icon: Cpu,
    tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400",
    title: "Computing",
    detail: "openEuler, openGauss ve bulut-yerel sistem altyapıları.",
  },
  {
    icon: Lightbulb,
    tint: "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400",
    title: "Innovation",
    detail: "Takım halinde gerçek dünya problemi çözen ürün geliştirme.",
  },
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

      {/* Rakamlarla HSD — hsdturkiye.com kart stili */}
      {stats.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-line bg-card p-6 shadow-card transition-all hover:border-brand hover:shadow-card-hover"
              >
                <p className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  <StatCounter value={stat.value} suffix="" />
                  {stat.suffix && <span className="text-brand">{stat.suffix}</span>}
                </p>
                <p className="mt-1.5 text-sm font-medium text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* HSD nedir? */}
      <AboutVideo />

      {/* Öne çıkan etkinlikler — hsdturkiye.com 3 sütunlu etkinlik kartları */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Etkinlikler"
          title="Öne çıkan etkinlikler"
          description="Atölyeler, yarışma hazırlık buluşmaları ve sektör söyleşileri."
          action={
            <Link href="/etkinlikler" className={buttonStyles({ variant: "outline" })}>
              Tüm etkinlikler <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        {featured.length ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((event, i) => (
              <Reveal key={event.id} delay={i * 0.04}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-line bg-card py-12 text-center text-sm text-muted shadow-card">
            Yakında yeni etkinlikler duyurulacak.
          </div>
        )}
      </section>

      {/* Teknofest */}
      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Teknofest"
            title={
              <>
                Teknofest&apos;te <span className="text-brand">Düzce&apos;yi</span> temsil eden takımlar
              </>
            }
            description="Ziyaretçiler tüm takımların çalışma alanlarını ve kadrolarını inceleyebilir; takım üyeleri kendi takımlarının durumunu içeriden takip eder."
            action={
              <Link href="/teknofest" className={buttonStyles({ variant: "outline" })}>
                Tüm takımlar ({teams.length}) <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teams.slice(0, 5).map((team, i) => (
              <Reveal key={team.id} delay={i * 0.03}>
                <TeamCard team={team} members={team.team_members} />
              </Reveal>
            ))}
            <Reveal delay={0.12}>
              <Link
                href="/teknofest/takip"
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-page p-6 shadow-card transition-all hover:border-brand hover:shadow-card-hover"
              >
                <div>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-light text-brand">
                    <Lock className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-ink transition-colors group-hover:text-brand">
                    Teknofest Durum Takibi
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    Başvurudan finale tüm rapor ve eleme aşamaları. Bu pano yalnızca takım üyelerine ve yetkili ekibe
                    açıktır.
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5 text-xs font-medium">
                    <span className="rounded-md bg-success-light px-2.5 py-1 text-success">✓ Başvuru</span>
                    <span className="rounded-md bg-warning-light px-2.5 py-1 text-warning">● ÖTR</span>
                    <span className="rounded-md bg-surface px-2.5 py-1 text-muted">○ KTR</span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    Giriş yap ve takip et <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ICT Competition — hsdturkiye.com #vision özellik kartları stili */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Huawei ICT Competition"
          title="Ulusal finalden global finale birlikte hazırlanıyoruz"
          description="Çalışma grupları, deneme sınavları ve akran mentorluğu ile uluslararası bilişim yarışmasına dönem boyunca hazırlanıyoruz."
          action={
            <Link href="/ict-competition" className={buttonStyles()}>
              Yarışmayı incele <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ICT_CARDS.map(({ icon: Icon, tint, title, detail }) => (
            <div
              key={title}
              className="rounded-3xl border border-line bg-card p-7 shadow-card transition-all hover:border-brand/50 hover:shadow-card-hover"
            >
              <span className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${tint}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bize Katıl */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-card p-8 shadow-card sm:p-10 lg:flex-row lg:items-center">
          <div>
            <span className="inline-block rounded-md bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand">
              Açık Üyelik Çağrısı
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Bölümün veya sınıfın fark etmez — aramıza katıl.
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-soft">
              Atölyelere katılmak, Teknofest takımlarında görev almak veya komitelerde yer almak için formu doldurman
              yeterli.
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
