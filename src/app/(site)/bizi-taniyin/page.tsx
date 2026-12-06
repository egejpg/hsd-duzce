import { ArrowRight, Eye, HeartHandshake, Lightbulb, Code2, Mail, MapPin, Target, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { LinkedinIcon, SocialIcons } from "@/components/site/SocialIcons";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader, SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { getBoardMembers, getStats } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Bizi Tanıyın",
  description: "HSD Düzce kimdir, ne yapar? Misyonumuz, vizyonumuz ve yönetim ekibimiz.",
};

const values = [
  { icon: Lightbulb, title: "Merak", text: "Yeni teknolojileri keşfetmeyi ve sorgulamayı seviyoruz." },
  { icon: Users, title: "Paylaşım", text: "Bildiğimizi öğretiyor, birlikte büyüyoruz." },
  { icon: Code2, title: "Üretkenlik", text: "Öğrendiğimizi projelere ve yarışmalara dönüştürüyoruz." },
  { icon: HeartHandshake, title: "Kapsayıcılık", text: "Her bölümden ve seviyeden öğrenciye kapımız açık." },
];

export default async function AboutPage() {
  const [board, stats] = await Promise.all([getBoardMembers(), getStats()]);

  return (
    <>
      <PageHeader
        eyebrow="Bizi Tanıyın"
        title={
          <>
            Biz <span className="text-brand">HSD Düzce</span>&apos;yiz.
          </>
        }
        description={`Huawei Student Developers (HSD), Huawei'nin dünya genelindeki üniversite öğrencilerine yönelik geliştirici topluluğu programıdır. ${siteConfig.university} topluluğu olarak öğrencileri teknolojiyle, sektörle ve birbirleriyle buluşturuyoruz.`}
      />

      {/* Misyon / Vizyon */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-line bg-white p-8 shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white">
                <Target className="h-6 w-6" />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-ink">Misyonumuz</h2>
              <p className="mt-3 leading-relaxed text-muted">
                Öğrencilerin güncel teknolojileri uygulamalı olarak öğrenebileceği, fikirlerini projeye dönüştürebileceği
                ve sektörle tanışabileceği bir ortam oluşturmak.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl bg-ink p-8 text-white">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                <Eye className="h-6 w-6" />
              </span>
              <h2 className="mt-6 text-2xl font-bold">Vizyonumuz</h2>
              <p className="mt-3 leading-relaxed text-white/65">
                Düzce&apos;den çıkan genç geliştiricilerin ulusal ve uluslararası yarışmalarda ses getirdiği, teknoloji
                üreten bir topluluk olmak.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-line bg-white p-5">
                <Icon className="h-5 w-5 text-brand" />
                <h3 className="mt-3 font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {stats.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.id} className="rounded-2xl bg-brand-50 p-5 text-center">
                <p className="text-3xl font-extrabold text-brand">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-1 text-sm font-medium text-ink-soft">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Yönetim ekibi */}
      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Ekip"
            title="Yönetim ekibimiz"
            description="Topluluğu ayakta tutan, etkinlikleri planlayan ve takımlara destek olan ekip."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {board.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) * 0.06}>
                <div className="group flex items-center gap-4 rounded-3xl border border-line bg-white p-5 shadow-card transition hover:shadow-card-hover">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-light to-white">
                    {m.photo_url ? (
                      <Image src={m.photo_url} alt={m.full_name} fill sizes="64px" className="object-cover" />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-lg font-bold text-brand">
                        {m.full_name
                          .split(" ")
                          .map((p) => p[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{m.full_name}</p>
                    <p className="truncate text-sm text-brand">{m.title}</p>
                  </div>
                  {m.linkedin_url && (
                    <a
                      href={m.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.full_name} LinkedIn`}
                      className="grid h-9 w-9 place-items-center rounded-full bg-surface text-ink-soft transition hover:bg-brand hover:text-white"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* İletişim */}
      <section id="iletisim" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 lg:px-8">
        <div className="grid gap-10 rounded-[32px] border border-line bg-white p-8 shadow-card sm:p-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="İletişim" title="Bize ulaşın" description="Soruların, iş birliği teklifleri ya da etkinlik önerilerin için bize yazabilirsin." />
            <SocialIcons className="mt-8" />
          </div>
          <div className="space-y-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-4 rounded-2xl border border-line p-5 transition hover:border-brand/40"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-light text-brand">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-muted">E-posta</p>
                <p className="font-semibold text-ink">{siteConfig.email}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-line p-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-light text-brand">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-muted">Adres</p>
                <p className="font-semibold text-ink">{siteConfig.university}, Konuralp Yerleşkesi, Düzce</p>
              </div>
            </div>
            <a
              href={siteConfig.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ size: "lg", className: "w-full" })}
            >
              Topluluğa katıl <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
