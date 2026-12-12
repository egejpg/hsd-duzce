import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

const VIDEO_ID = "oau5llTtxWM";

/** Ana sayfa: hsdturkiye.com video çerçeve kartı (rounded-3xl border shadow-md p-2 -> rounded-2xl aspect-video) */
export function AboutVideo() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <Reveal>
          <Eyebrow>Tanışalım</Eyebrow>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">HSD nedir?</h2>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-ink-soft">
            Huawei Student Developers (HSD), Huawei&apos;nin dünya genelindeki üniversite öğrencilerine yönelik
            geliştirici topluluğu programıdır. Öğrenciler atölyeler, yarışmalar ve takım projeleri aracılığıyla yeni
            teknolojileri öğrenir, sektörle tanışır ve birlikte üretir.
          </p>
          <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-ink-soft">
            HSD Düzce olarak bu programı Düzce Üniversitesi&apos;nde yürütüyoruz.
          </p>
          <Link
            href="/bizi-taniyin"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            Ekibi ve topluluğu tanı <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="overflow-hidden rounded-3xl border border-line bg-card p-2 shadow-card-hover">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
                title="HSD nedir? – Huawei Student Developers tanıtım videosu"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
