import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { mainNav, siteConfig } from "@/config/site";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-7xl divide-y divide-line px-5 md:grid-cols-[1.4fr_1fr_1.1fr] md:divide-x md:divide-y-0 lg:px-8">
        <div className="py-10 md:pr-10">
          <Link href="/" aria-label="HSD Düzce ana sayfa" className="inline-block">
            <Image src="/logo.svg" alt="HSD - Huawei Student Developers" width={200} height={60} className="h-12 w-auto dark:hidden" />
            <Image src="/logo-white.svg" alt="HSD - Huawei Student Developers" width={200} height={60} className="hidden h-12 w-auto dark:block" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {siteConfig.university} bünyesinde teknolojiye meraklı öğrencileri Huawei ekosistemiyle buluşturan,
            birlikte öğrenip üreten geliştirici topluluğu.
          </p>
          <SocialIcons className="mt-5" />
        </div>

        <div className="py-10 md:px-10">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted">Dizin</h3>
          <ul className="mt-4 space-y-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group inline-flex items-center gap-1.5 text-sm text-ink-soft transition hover:text-brand">
                  <span aria-hidden className="font-mono text-xs text-muted transition group-hover:text-brand">
                    &gt;
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="py-10 md:pl-10">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted">İletişim</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`mailto:${siteConfig.email}`} className="font-mono text-xs text-ink-soft hover:text-brand">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{siteConfig.university}, Konuralp Yerleşkesi, Düzce</span>
            </li>
          </ul>
          <a
            href={siteConfig.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles({ size: "sm", className: "mt-5" })}
          >
            Topluluğa Katıl <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="border-t border-line bg-page">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-4 font-mono text-xs text-muted sm:flex-row lg:px-8">
          <p>&lt;HSD/&gt; {siteConfig.fullName}</p>
          <p>DÜZCE ÜNİVERSİTESİ · KONURALP</p>
        </div>
      </div>
    </footer>
  );
}
