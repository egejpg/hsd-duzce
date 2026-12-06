import { Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { mainNav, siteConfig } from "@/config/site";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" aria-label="HSD Düzce ana sayfa" className="inline-block">
            <Image src="/logo.svg" alt="HSD - Huawei Student Developers" width={200} height={60} className="h-14 w-auto" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {siteConfig.university} bünyesinde teknolojiye meraklı öğrencileri Huawei ekosistemiyle buluşturan,
            birlikte öğrenip üreten bir topluluğuz.
          </p>
          <SocialIcons className="mt-5" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Sayfalar</h3>
          <ul className="mt-4 space-y-2.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted transition hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">İletişim</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-brand">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              {siteConfig.university}, Konuralp Yerleşkesi, Düzce
            </li>
          </ul>
          <a
            href={siteConfig.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Topluluğa Katıl
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-muted sm:flex-row lg:px-8">
          <p>© {siteConfig.fullName}. Tüm hakları saklıdır.</p>
          <p>
            Huawei Student Developers programının bir parçasıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
