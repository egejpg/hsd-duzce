"use client";

import { BarChart3, CalendarDays, ExternalLink, LayoutDashboard, LogOut, Trophy, UserSquare2, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Genel Bakış", icon: LayoutDashboard },
  { href: "/admin/etkinlikler", label: "Etkinlikler", icon: CalendarDays },
  { href: "/admin/takimlar", label: "Teknofest Takımları", icon: Trophy },
  { href: "/admin/kullanicilar", label: "Kullanıcılar", icon: Users },
  { href: "/admin/yonetim-ekibi", label: "Yönetim Ekibi", icon: UserSquare2 },
  { href: "/admin/istatistikler", label: "Rakamlarla HSD", icon: BarChart3 },
];

const active = (pathname: string | null, href: string) =>
  !!pathname && (href === "/admin" ? pathname === href : pathname.startsWith(href));

export function AdminSidebarWithPath() {
  return <AdminSidebar pathname={usePathname()} />;
}

export function AdminSidebar({ pathname }: { pathname: string | null }) {
  return (
    <>
      {/* Masaüstü */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-white lg:flex">
        <Link href="/admin" className="flex h-[72px] items-center gap-2.5 border-b border-line px-5">
          <Image src="/logo-mark.svg" alt="HSD" width={98} height={20} className="h-5 w-auto" />
          <span className="h-6 w-px bg-line" />
          <span className="text-xs font-semibold text-muted">Yönetim</span>
        </Link>
        <nav className="flex-1 space-y-1 p-3">
          {items.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active(pathname, href) ? "bg-brand text-white shadow-sm" : "text-ink-soft hover:bg-surface hover:text-ink",
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="space-y-1 border-t border-line p-3">
          <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface">
            <ExternalLink className="h-4 w-4" /> Siteye dön
          </Link>
          <form action={signOut}>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-brand hover:bg-brand-50">
              <LogOut className="h-4 w-4" /> Çıkış yap
            </button>
          </form>
        </div>
      </aside>

      {/* Mobil */}
      <div className="sticky top-0 z-40 border-b border-line bg-white lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <Image src="/logo-mark.svg" alt="HSD" width={88} height={18} className="h-[18px] w-auto" />
            <span className="text-xs font-semibold text-muted">Yönetim</span>
          </Link>
          <Link href="/" className="text-xs font-semibold text-brand">
            Siteye dön
          </Link>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2">
          {items.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold",
                active(pathname, href) ? "bg-brand text-white" : "bg-surface text-ink-soft",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
