import { ArrowRight, Award, Cloud, Lock, Network, Users } from "lucide-react";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { StatCounter } from "@/components/home/StatCounter";
import { BrandChevrons } from "@/components/site/BrandChevrons";
import { EventCard } from "@/components/site/EventCard";
import { TeamCard } from "@/components/site/TeamCard";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { getEventBuckets, getFeaturedEvents, getStats, getTeams } from "@/lib/data/public";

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

      {/* Rakamlarla HSD */}
      {stats.length > 0 && (
        <section className="relative z-10 mx-auto -mt-6 max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-white shadow-card lg:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.id}
                  className={`px-6 py-8 text-center ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
                >
                  <p className="text-4xl font-extrabold tracking-tight text-brand sm:text-5xl">
                    <StatCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm font-medium text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* Öne çıkan etkinlikler */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading
          eyebrow="Etkinlikler"
          title="Öne çıkan etkinlikler"
          description="Atölyeler, söyleşiler ve buluşmalar. Kaçırmak istemeyeceğin etkinlikler burada."
          action={
            <Link href="/etkinlikler" className={buttonStyles({ variant: "outline" })}>
              Tüm etkinlikler <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        {featured.length ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((event, i) => (
              <Reveal key={event.id} delay={i * 0.08}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-2xl bg-surface p-8 text-center text-muted">Yakında yeni etkinlikler duyurulacak.</p>
        )}
      </section>

      {/* Teknofest */}
      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <SectionHeading
            eyebrow="Teknofest"
            title={
              <>
                Teknofest&apos;te <span className="text-brand">Düzce&apos;yi</span> temsil ediyoruz
              </>
            }
            description="Topluluğumuzdan çıkan takımlar farklı kategorilerde yarışıyor. Takımları tanı, ekibe katıl."
            action={
              <Link href="/teknofest" className={buttonStyles({ variant: "outline" })}>
                Tüm takımlar <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teams.slice(0, 5).map((team, i) => (
              <Reveal key={team.id} delay={i * 0.06}>
                <TeamCard team={team} memberCount={team.team_members.length} />
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <Link
                href="/teknofest/takip"
                className="group flex h-full flex-col justify-between rounded-2xl bg-ink p-6 text-white transition hover:bg-ink-soft"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <Lock className="h-5 w-5" />
                </span>
                <div className="mt-8">
                  <h3 className="text-lg font-semibold">Durum Takibi</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    Takımların rapor ve yarışma aşamalarını takip et. Bu alan yalnızca takım üyeleri ve yetkililere
                    açıktır.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white">
                    Giriş yap ve takip et
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ICT Competition */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-7 py-14 text-white sm:px-14">
            <BrandChevrons className="pointer-events-none absolute -right-16 bottom-8 w-[520px] text-white/[0.04]" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                  <span className="h-px w-8 bg-brand" /> Huawei ICT Competition
                </p>
                <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                  Dünyanın en büyük öğrenci bilişim yarışmasına birlikte hazırlanıyoruz.
                </h2>
                <p className="mt-4 max-w-xl text-white/65">
                  Network, Cloud ve Computing kategorilerinde çalışma grupları, deneme sınavları ve mentorluk ile
                  ulusal finalden global finale uzanan yolda yanındayız.
                </p>
                <Link href="/ict-competition" className={buttonStyles({ size: "lg", className: "mt-8" })}>
                  Yarışmayı incele <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Network, label: "Network" },
                  { icon: Cloud, label: "Cloud" },
                  { icon: Users, label: "Takım çalışması" },
                  { icon: Award, label: "Global final" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <Icon className="h-6 w-6 text-brand" />
                    <p className="mt-3 text-sm font-semibold">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Bize Katıl */}
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-brand px-7 py-14 text-center text-white sm:px-14">
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Sen de aramıza katıl!</h2>
              <p className="mt-4 text-white/80">
                Bölümün ya da sınıfın fark etmez. Öğrenmeye ve üretmeye hevesliysen {siteConfig.name} seni bekliyor.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={siteConfig.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: "white", size: "lg" })}
                >
                  Üyelik formunu doldur <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/bizi-taniyin"
                  className={buttonStyles({
                    size: "lg",
                    className: "border border-white/40 bg-transparent shadow-none hover:bg-white/10",
                  })}
                >
                  Bizi tanıyın
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
