import { ArrowUpRight, Award, BookOpen, Cloud, Cpu, GraduationCap, Lightbulb, Network, Plus, Trophy, Users } from "lucide-react";
import type { Metadata } from "next";
import { buttonStyles } from "@/components/ui/button";
import { PageHeader, SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { ictAchievements, ictFaq, ictSupport, ictTimeline, ictTracks } from "@/data/ict";

export const metadata: Metadata = {
  title: "Huawei ICT Competition",
  description: "Huawei ICT Competition nedir, nasıl katılınır ve HSD Düzce olarak nasıl hazırlanıyoruz.",
};

const trackMeta = {
  network: { icon: Network, tint: "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400" },
  cloud: { icon: Cloud, tint: "bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400" },
  computing: { icon: Cpu, tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400" },
  innovation: { icon: Lightbulb, tint: "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400" },
} as const;

const supportIcons = [Users, BookOpen, GraduationCap, Award];

export default function IctPage() {
  return (
    <>
      <PageHeader
        eyebrow="Huawei ICT Competition"
        title={
          <>
            Global sahneye <span className="text-brand">birlikte</span> hazırlanıyoruz.
          </>
        }
        description="Huawei ICT Competition, dünya genelinde binlerce üniversiteden öğrencinin ağ, bulut, sistem ve yapay zeka alanlarında yarıştığı uluslararası bir bilişim yarışmasıdır."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={siteConfig.joinUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ size: "lg" })}>
            Çalışma grubuna başvur <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#takvim" className={buttonStyles({ variant: "outline", size: "lg" })}>
            Yarışma takvimi
          </a>
        </div>
      </PageHeader>

      {/* Kategoriler — hsdturkiye.com #vision özellik kartları */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Kategoriler"
          title="Hangi alanda yarışabilirsin?"
          description="Yarışma, Practice (uygulama sınavı + laboratuvar) ve Innovation (ürün geliştirme) olmak üzere iki ana bölümden oluşur."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ictTracks.map((track) => {
            const meta = trackMeta[track.key as keyof typeof trackMeta] ?? trackMeta.computing;
            const Icon = meta.icon;
            return (
              <div
                key={track.key}
                className="rounded-3xl border border-line bg-card p-7 shadow-card transition-all hover:border-brand/50 hover:shadow-card-hover"
              >
                <span className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${meta.tint}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-xl font-bold text-ink">{track.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{track.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Takvim */}
      <section id="takvim" className="scroll-mt-20 border-y border-line bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Takvim"
            title="Başvurudan global finale 5 adım"
            description="Kesin tarihler her dönem başında kulüp duyuru kanallarımızda paylaşılır."
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {ictTimeline.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col rounded-2xl border border-line bg-card p-5 shadow-card transition-all hover:border-brand hover:shadow-card-hover"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="rounded-md bg-surface px-2 py-0.5 text-xs font-semibold text-ink-soft">
                    {step.period}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Hazırlık + Başarılar */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading eyebrow="Hazırlık" title="HSD Düzce ile nasıl hazırlanırsın?" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ictSupport.map((item, i) => {
              const Icon = supportIcons[i % supportIcons.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-line bg-card p-5 shadow-card transition-all hover:border-brand hover:shadow-card-hover"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Başarılarımız" title="Düzce'den finale kalanlar" />
          <ul className="mt-8 space-y-3">
            {ictAchievements.map((a) => (
              <li
                key={a.title + a.season}
                className="flex items-start gap-4 rounded-2xl border border-line bg-card p-5 shadow-card transition-all hover:border-brand hover:shadow-card-hover"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <Trophy className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-md bg-surface px-2 py-0.5 text-xs font-semibold text-brand">
                    {a.season}
                  </span>
                  <p className="mt-1 font-bold text-ink">{a.title}</p>
                  <p className="mt-0.5 text-sm text-ink-soft">{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SSS */}
      <section className="mx-auto max-w-3xl px-5 pb-24 lg:px-8">
        <SectionHeading eyebrow="SSS" title="Sıkça sorulan sorular" align="center" />
        <div className="mt-10 space-y-3">
          {ictFaq.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-line bg-card px-5 py-4 shadow-card transition-all hover:border-brand/50 open:border-brand"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-ink">
                {item.q}
                <Plus className="h-4 w-4 shrink-0 text-brand transition-transform duration-150 group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
