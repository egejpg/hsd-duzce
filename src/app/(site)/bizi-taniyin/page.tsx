import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { StatCounter } from "@/components/home/StatCounter";
import { LinkedinIcon, SocialIcons } from "@/components/site/SocialIcons";
import { buttonStyles } from "@/components/ui/button";
import { PageHeader, SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { getBoardMembers, getStats } from "@/lib/data/public";
import type { BoardMember } from "@/lib/types";

export const metadata: Metadata = {
  title: "Bizi Tanıyın",
  description: "HSD Düzce kimdir, ne yapar? Misyonumuz, vizyonumuz ve yönetim ekibimiz.",
};

const PRINCIPLES = [
  { code: "01", title: "Merak", text: "Yeni teknolojileri yüzeyde bırakmaz, dokümantasyonuna ve koduna ineriz." },
  { code: "02", title: "Paylaşım", text: "Öğrendiğimizi atölye ve çalışma notlarıyla topluluğa aktarırız." },
  { code: "03", title: "Üretkenlik", text: "Bilgiyi Teknofest ve ICT Competition gibi somut çıktılara dönüştürürüz." },
  { code: "04", title: "Kapsayıcılık", text: "Bölüm veya sınıf ayrımı olmadan üretmek isteyen herkese kapımız açık." },
];

function personInitials(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toLocaleUpperCase("tr-TR");
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toLocaleUpperCase("tr-TR");
}

function groupBoard(members: BoardMember[]) {
  const groups: { key: string; label: string; items: BoardMember[] }[] = [
    { key: "lead", label: "Kampüs Elçiliği", items: [] },
    { key: "arge", label: "Ar-Ge Ekibi", items: [] },
    { key: "org", label: "Organizasyon Komitesi", items: [] },
    { key: "social", label: "Sosyal Medya Komitesi", items: [] },
    { key: "sponsor", label: "Etkinlik & Sponsorluk Komitesi", items: [] },
    { key: "other", label: "Diğer Üyeler", items: [] },
  ];
  const byKey = Object.fromEntries(groups.map((g) => [g.key, g]));

  for (const m of members) {
    const t = m.title.toLocaleLowerCase("tr-TR");
    if (t.includes("elçi")) byKey.lead.items.push(m);
    else if (t.includes("ar-ge") || t.includes("arge")) byKey.arge.items.push(m);
    else if (t.includes("organizasyon") || t.includes("org ")) byKey.org.items.push(m);
    else if (t.includes("sosyal medya")) byKey.social.items.push(m);
    else if (t.includes("sponsor")) byKey.sponsor.items.push(m);
    else byKey.other.items.push(m);
  }

  return groups.filter((g) => g.items.length > 0);
}

export default async function AboutPage() {
  const [board, stats] = await Promise.all([getBoardMembers(), getStats()]);

  return (
    <>
      <PageHeader
        eyebrow="Bizi Tanıyın"
        title="Düzce Üniversitesi'nde mühendislik ve üretim kültürü."
        description={`Huawei Student Developers (HSD), Huawei'nin dünya genelindeki üniversite öğrencilerine yönelik geliştirici topluluğu programıdır. ${siteConfig.university} topluluğu olarak öğrencileri teknolojiyle, sektörle ve takım kültürüyle buluşturuyoruz.`}
      />

      {/* Misyon / Vizyon + İlkeler */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid divide-y divide-line overflow-hidden rounded-xl border border-line bg-card md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-7 sm:p-9">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">01 // MİSYON</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink">Uygulamalı öğrenme ortamı</h2>
            <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-muted">
              Öğrencilerin güncel teknolojileri uygulamalı olarak öğrenebileceği, fikirlerini takım disipliniyle projeye
              dönüştürebileceği ve sektörle tanışabileceği sürdürülebilir bir ortam oluşturmak.
            </p>
          </div>
          <div className="p-7 sm:p-9">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">02 // VİZYON</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink">Ulusal ve global yarışma kültürü</h2>
            <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-muted">
              Düzce&apos;den çıkan genç geliştiricilerin Teknofest ve Huawei ICT Competition başta olmak üzere ulusal ve
              uluslararası sahnelerde ses getirdiği, üreten bir topluluk olmak.
            </p>
          </div>
        </div>

        <div className="mt-6 grid divide-y divide-line overflow-hidden rounded-xl border border-line bg-card sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <div key={p.code} className={`p-6 ${i >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : ""}`}>
              <span className="font-mono text-xs font-semibold text-brand">{p.code}</span>
              <h3 className="mt-2 text-sm font-semibold text-ink">{p.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>

        {stats.length > 0 && (
          <div className="mt-6 grid grid-cols-2 divide-x divide-line overflow-hidden rounded-xl border border-line bg-card lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.id} className={`p-5 ${i >= 2 ? "border-t border-line lg:border-t-0" : ""}`}>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">{s.label}</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-ink">
                  <StatCounter value={s.value} suffix="" />
                  <span className="text-brand">{s.suffix}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Yönetim ekibi */}
      <section className="border-y border-line bg-surface/45">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            index="03"
            eyebrow="Ekip"
            title="Yönetim ve komitelerimiz"
            description="Kampüs elçiliğimiz, Ar-Ge ekibimiz ve etkinlik/iletişim komitelerimiz."
          />

          <div className="mt-10 space-y-9">
            {groupBoard(board).map((group) => (
              <div key={group.key}>
                <div className="mb-3.5 flex items-center gap-2.5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    &lt;{group.label}/&gt;
                  </h3>
                  <span className="h-px flex-1 bg-line" />
                  <span className="font-mono text-[11px] text-muted">{group.items.length} kişi</span>
                </div>
                <div
                  className={
                    group.key === "lead"
                      ? "grid gap-4 sm:grid-cols-2"
                      : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  }
                >
                  {group.items.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center gap-4 rounded-xl border border-line bg-card p-4 transition hover:border-ink/30"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-line bg-surface">
                        {m.photo_url ? (
                          <Image src={m.photo_url} alt={m.full_name} fill sizes="48px" className="object-cover" />
                        ) : (
                          <span className="grid h-full w-full place-items-center font-mono text-xs font-semibold text-ink-soft">
                            {personInitials(m.full_name)}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink">{m.full_name}</p>
                        <p className="mt-0.5 truncate font-mono text-xs text-brand">{m.title}</p>
                      </div>
                      {m.linkedin_url && (
                        <a
                          href={m.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${m.full_name} LinkedIn`}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition hover:border-brand hover:text-brand"
                        >
                          <LinkedinIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* İletişim */}
      <section id="iletisim" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 lg:px-8">
        <div className="grid divide-y divide-line overflow-hidden rounded-xl border border-line bg-card lg:grid-cols-[1.1fr_1fr] lg:divide-x lg:divide-y-0">
          <div className="p-7 sm:p-10">
            <SectionHeading
              index="04"
              eyebrow="İletişim"
              title="Bize ulaşın"
              description="Soruların, sponsorluk / iş birliği teklifleri veya atölye önerilerin için doğrudan yazabilirsin."
            />
            <SocialIcons className="mt-8" />
          </div>
          <div className="divide-y divide-line">
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 p-6 transition hover:bg-surface/50">
              <Mail className="h-4 w-4 shrink-0 text-brand" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">E-posta</p>
                <p className="mt-0.5 font-mono text-sm font-medium text-ink">{siteConfig.email}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 p-6">
              <MapPin className="h-4 w-4 shrink-0 text-brand" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Yerleşke</p>
                <p className="mt-0.5 text-sm font-medium text-ink">{siteConfig.university}, Konuralp Yerleşkesi, Düzce</p>
              </div>
            </div>
            <div className="p-6">
              <a
                href={siteConfig.joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ size: "lg", className: "w-full" })}
              >
                Topluluğa katıl <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
