import { ArrowRight, Award, BookOpen, Cloud, Cpu, GraduationCap, Lightbulb, Network, Plus, Trophy, Users } from "lucide-react";
import type { Metadata } from "next";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader, SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { ictAchievements, ictFaq, ictSupport, ictTimeline, ictTracks } from "@/data/ict";

export const metadata: Metadata = {
  title: "Huawei ICT Competition",
  description: "Huawei ICT Competition nedir, nasıl katılınır ve HSD Düzce olarak nasıl hazırlanıyoruz.",
};

const trackIcons = { network: Network, cloud: Cloud, computing: Cpu, innovation: Lightbulb } as const;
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
        description="Huawei ICT Competition, dünya genelinde binlerce üniversiteden öğrencinin bilgi ve iletişim teknolojileri alanında yarıştığı uluslararası bir yarışmadır."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={siteConfig.joinUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ size: "lg" })}>
            Çalışma grubuna katıl <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#takvim" className={buttonStyles({ variant: "outline", size: "lg" })}>
            Takvimi gör
          </a>
        </div>
      </PageHeader>

      {/* Kategoriler */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Kategoriler"
          title="Hangi alanda yarışabilirsin?"
          description="Yarışma, Practice (uygulama) ve Innovation (yenilik) olmak üzere iki ana bölümden oluşur."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ictTracks.map((track, i) => {
            const Icon = trackIcons[track.key as keyof typeof trackIcons] ?? Cpu;
            return (
              <Reveal key={track.key} delay={i * 0.06}>
                <div className="group h-full rounded-3xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-card-hover">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{track.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{track.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Takvim */}
      <section id="takvim" className="scroll-mt-20 border-y border-line bg-surface/60">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Takvim"
            title="Yarışma süreci"
            description="Tarihler her dönem değişebilir; kesin takvim duyurularımızda paylaşılır."
          />
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {ictTimeline.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.07}>
                <li className="relative h-full rounded-3xl border border-line bg-white p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand">{step.period}</p>
                  <h3 className="mt-1 font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Destek + Başarılar */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading eyebrow="Hazırlık" title="HSD Düzce ile nasıl hazırlanırsın?" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ictSupport.map((item, i) => {
              const Icon = supportIcons[i % supportIcons.length];
              return (
                <div key={item.title} className="rounded-2xl border border-line bg-white p-5">
                  <Icon className="h-5 w-5 text-brand" />
                  <h3 className="mt-3 font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Başarılarımız" title="Bizden finale kalanlar" />
          <ul className="mt-8 space-y-3">
            {ictAchievements.map((a) => (
              <li key={a.title + a.season} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-white">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-brand">{a.season}</p>
                  <p className="font-semibold text-ink">{a.title}</p>
                  <p className="text-sm text-muted">{a.detail}</p>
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
              className="group rounded-2xl border border-line bg-white px-5 py-4 transition open:border-brand/30 open:shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                {item.q}
                <Plus className="h-5 w-5 shrink-0 text-brand transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
