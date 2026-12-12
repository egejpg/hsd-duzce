import { ArrowUpRight, Code2, Eye, HeartHandshake, Lightbulb, Mail, MapPin, Target, Users } from "lucide-react";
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
  description: "HSD Düzce kimdir, ne yapar? Misyonumuz, vizyonumuz ve komitelerimiz.",
};

const PRINCIPLES = [
  {
    icon: Lightbulb,
    tint: "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400",
    title: "Merak",
    text: "Yeni teknolojileri yüzeyde bırakmaz, dokümantasyonuna ve koduna ineriz.",
  },
  {
    icon: Users,
    tint: "bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400",
    title: "Paylaşım",
    text: "Öğrendiğimizi atölye ve çalışma notlarıyla topluluğa aktarırız.",
  },
  {
    icon: Code2,
    tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400",
    title: "Üretkenlik",
    text: "Bilgiyi Teknofest ve ICT Competition gibi somut çıktılara dönüştürürüz.",
  },
  {
    icon: HeartHandshake,
    tint: "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400",
    title: "Kapsayıcılık",
    text: "Bölüm veya sınıf ayrımı olmadan üretmek isteyen herkese kapımız açık.",
  },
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
        title={
          <>
            Biz <span className="text-brand">HSD Düzce</span>&apos;yiz.
          </>
        }
        description={`Huawei Student Developers (HSD), Huawei'nin dünya genelindeki üniversite öğrencilerine yönelik geliştirici topluluğu programıdır. ${siteConfig.university} topluluğu olarak öğrencileri teknolojiyle, sektörle ve takım kültürüyle buluşturuyoruz.`}
      />

      {/* Misyon / Vizyon — hsdturkiye.com #vision kartları */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-card p-8 shadow-card transition-all hover:shadow-card-hover sm:p-10">
            <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand">
              <Target className="h-6 w-6" />
            </span>
            <h2 className="text-2xl font-bold text-ink">Misyonumuz</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Öğrencilerin güncel teknolojileri uygulamalı olarak öğrenebileceği, fikirlerini takım disipliniyle projeye
              dönüştürebileceği ve sektörle tanışabileceği sürdürülebilir bir ortam oluşturmak.
            </p>
          </div>

          <div className="rounded-3xl border border-line bg-card p-8 shadow-card transition-all hover:shadow-card-hover sm:p-10">
            <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
              <Eye className="h-6 w-6" />
            </span>
            <h2 className="text-2xl font-bold text-ink">Vizyonumuz</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Düzce&apos;den çıkan genç geliştiricilerin Teknofest ve Huawei ICT Competition başta olmak üzere ulusal ve
              uluslararası sahnelerde ses getirdiği, üreten bir topluluk olmak.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(({ icon: Icon, tint, title, text }) => (
            <div
              key={title}
              className="rounded-3xl border border-line bg-card p-7 shadow-card transition-all hover:border-brand/50 hover:shadow-card-hover"
            >
              <span className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${tint}`}>
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
            </div>
          ))}
        </div>

        {stats.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.id}
                className="rounded-2xl border border-line bg-card p-6 shadow-card transition-all hover:border-brand hover:shadow-card-hover"
              >
                <p className="text-3xl font-extrabold text-ink">
                  <StatCounter value={s.value} suffix="" />
                  <span className="text-brand">{s.suffix}</span>
                </p>
                <p className="mt-1 text-sm font-medium text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Yönetim ve komiteler — hsdturkiye.com kulüp öğesi kartları */}
      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Ekip"
            title="Yönetim ve komitelerimiz"
            description="Kampüs elçiliğimiz, Ar-Ge ekibimiz ve etkinlik/iletişim komitelerimiz."
          />

          <div className="mt-10 space-y-9">
            {groupBoard(board).map((group) => (
              <div key={group.key}>
                <div className="mb-3.5 flex items-center gap-3">
                  <h3 className="text-sm font-bold text-ink">{group.label}</h3>
                  <span className="h-px flex-1 bg-line" />
                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-muted">
                    {group.items.length} kişi
                  </span>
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
                      className="flex items-center gap-3.5 rounded-xl border border-line bg-card p-4 shadow-card transition-all hover:border-brand hover:bg-page"
                    >
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-surface">
                        {m.photo_url ? (
                          <Image src={m.photo_url} alt={m.full_name} fill sizes="48px" className="object-cover" />
                        ) : (
                          <span className="grid h-full w-full place-items-center text-xs font-bold text-brand">
                            {personInitials(m.full_name)}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink">{m.full_name}</p>
                        <p className="mt-0.5 truncate text-xs text-muted">{m.title}</p>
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
        <div className="grid gap-10 rounded-3xl border border-line bg-card p-8 shadow-card sm:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="İletişim"
              title="Bize ulaşın"
              description="Soruların, sponsorluk / iş birliği teklifleri veya atölye önerilerin için doğrudan yazabilirsin."
            />
            <SocialIcons className="mt-8" />
          </div>
          <div className="space-y-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-4 rounded-xl border border-line bg-card p-4 shadow-card transition-all hover:border-brand hover:bg-page"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-brand">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-muted">E-posta</p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{siteConfig.email}</p>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-xl border border-line bg-card p-4 shadow-card">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-brand">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-muted">Yerleşke</p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  {siteConfig.university}, Konuralp Yerleşkesi, Düzce
                </p>
              </div>
            </div>
            <a
              href={siteConfig.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ size: "lg", className: "mt-1 w-full" })}
            >
              Topluluğa katıl <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
