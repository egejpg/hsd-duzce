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
            Fikirden <span className="text-brand">finale</span>, takımlarımız.
          </>
        }
        description="Topluluğumuzdan çıkan takımlar Teknofest'in farklı kategorilerinde yarışıyor. Takımları tanı, ilgini çeken ekiple iletişime geç."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/teknofest/takip" className={buttonStyles()}>
            <Activity className="h-4 w-4" /> Durum Takibi
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-medium text-muted">
            <ShieldCheck className="h-4 w-4 text-brand" /> Takip ekranı yalnızca takım üyeleri ve yetkililere açıktır
          </span>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <TeamGrid teams={teams} />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-surface/60 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold text-ink">Bir takıma katılmak ister misin?</h2>
            <p className="mt-2 max-w-xl text-muted">
              Yeni dönem takımları kurulurken duyuru yapıyoruz. Takım kurmak ya da bir takıma katılmak için bize ulaş.
            </p>
          </div>
          <Link href="/bizi-taniyin#iletisim" className={buttonStyles({ variant: "dark" })}>
            İletişime geç <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
