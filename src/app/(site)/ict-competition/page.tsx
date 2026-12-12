import { ArrowUpRight, Plus } from "lucide-react";
import type { Metadata } from "next";
import { buttonStyles } from "@/components/ui/button";
import { PageHeader, SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { ictAchievements, ictFaq, ictSupport, ictTimeline, ictTracks } from "@/data/ict";

export const metadata: Metadata = {
  title: "Huawei ICT Competition",
  description: "Huawei ICT Competition nedir, nasıl katılınır ve HSD Düzce olarak nasıl hazırlanıyoruz.",
};

export default function IctPage() {
  return (
    <>
      <PageHeader
        eyebrow="Huawei ICT Competition"
        title="Global sahneye çalışma gruplarıyla hazırlanıyoruz."
        description="Huawei ICT Competition, dünya genelinde binlerce üniversiteden öğrencinin ağ, bulut, sistem ve yapay zeka alanlarında yarıştığı uluslararası bir mühendislik yarışmasıdır."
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

      {/* 01 / Kategoriler — ince çizgili 4 sütunlu teknik tablo */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="Alanlar"
          title="Hangi kategoride yarışabilirsin?"
          description="Yarışma, Practice (uygulama sınavı + laboratuvar) ve Innovation (ürün geliştirme) olmak üzere iki ana hattan oluşur."
        />
        <div className="mt-10 grid divide-y divide-line overflow-hidden rounded-xl border border-line bg-card sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {ictTracks.map((track, i) => (
            <div key={track.key} className={`p-6 ${i >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : ""}`}>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                0{i + 1} / {track.key}
              </p>
              <h3 className="mt-3 text-base font-semibold text-ink">{track.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{track.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 / Takvim — yatay süreç hattı */}
      <section id="takvim" className="scroll-mt-20 border-y border-line bg-surface/45">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            index="02"
            eyebrow="Süreç"
            title="Başvurudan global finale 5 adım"
            description="Kesin tarihler her dönem başında kulüp duyuru kanallarımızda paylaşılır."
          />
          <ol className="mt-10 grid divide-y divide-line overflow-hidden rounded-xl border border-line bg-card md:grid-cols-5 md:divide-x md:divide-y-0">
            {ictTimeline.map((step, i) => (
              <li key={step.title} className="flex flex-col p-5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-brand">ADIM 0{i + 1}</span>
                  <span className="text-muted">{step.period}</span>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 / Hazırlık + Başarılar */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading index="03" eyebrow="Hazırlık" title="HSD Düzce ile nasıl çalışıyoruz?" />
          <div className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
            {ictSupport.map((item, i) => (
              <div key={item.title} className="grid grid-cols-[36px_1fr] gap-3 p-5">
                <span className="font-mono text-xs font-semibold text-brand">0{i + 1}</span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading index="04" eyebrow="Kayıtlar" title="Düzce'den finale kalanlar" />
          <ul className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
            {ictAchievements.map((a) => (
              <li key={a.title + a.season} className="flex items-baseline justify-between gap-4 p-5">
                <div>
                  <p className="text-sm font-semibold text-ink">{a.title}</p>
                  <p className="mt-1 text-sm text-muted">{a.detail}</p>
                </div>
                <span className="shrink-0 rounded border border-line bg-page px-2 py-0.5 font-mono text-xs font-medium text-brand">
                  {a.season}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 / SSS */}
      <section className="mx-auto max-w-3xl px-5 pb-24 lg:px-8">
        <SectionHeading index="05" eyebrow="SSS" title="Sıkça sorulan sorular" />
        <div className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
          {ictFaq.map((item) => (
            <details key={item.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink">
                {item.q}
                <Plus className="h-4 w-4 shrink-0 text-brand transition-transform duration-150 group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
