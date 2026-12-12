import { Activity, ArrowRight, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TeamGrid } from "@/components/site/TeamGrid";
import { buttonStyles } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/SectionHeading";
import { getTeams } from "@/lib/data/public";

export const metadata: Metadata = {
  title: "Teknofest Takımları",
  description: "HSD Düzce bünyesinde Teknofest'te yarışan takımlar.",
};

export default async function TeknofestPage() {
  const teams = await getTeams();
  return (
    <>
      <PageHeader
        eyebrow="Teknofest"
        title={
          <>
            Fikirden <span className="text-brand">finale</span>, yarışma takımlarımız.
          </>
        }
        description="Ziyaretçiler tüm takımların çalıştığı alanları ve üye kadrolarını burada inceleyebilir. Aşama ve rapor takibi takım üyeleri ile yetkili ekibe açıktır."
      >
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link href="/teknofest/takip" className={buttonStyles()}>
            <Activity className="h-4 w-4" /> Durum Takibi Panosu
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-muted shadow-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-brand" /> Takım üyeleri kendi takımını · Yetkili ekip tüm takımları görür
          </span>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <TeamGrid teams={teams} />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-card p-8 shadow-card sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="inline-block rounded-md bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand">
              Yeni Dönem
            </span>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink">
              Bir takıma katılmak ya da yeni takım kurmak ister misin?
            </h2>
            <p className="mt-1.5 max-w-[60ch] text-sm text-ink-soft">
              Yeni dönem Teknofest takımları kurulurken açık çağrı yapıyoruz. Ekip arkadaşı arayan takımlarla tanışmak
              için bize ulaşabilirsin.
            </p>
          </div>
          <Link href="/bizi-taniyin#iletisim" className={buttonStyles({ size: "lg" })}>
            İletişime geç <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
