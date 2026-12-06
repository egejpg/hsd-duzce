"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight, Activity } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { mainNav } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { TeamAvatar } from "./TeamAvatar";

export type NavTeam = { slug: string; name: string; category: string; logo_url: string | null };

type Props = {
  pathname: string | null;
  teams: NavTeam[];
  authSlot: ReactNode;
};

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** usePathname'i okuyan sarmalayıcı — layout'ta <Suspense> içinde kullanılır. */
export function NavbarWithPath(props: Omit<Props, "pathname">) {
  const pathname = usePathname();
  return <NavbarView {...props} pathname={pathname} />;
}

export function NavbarView({ pathname, teams, authSlot }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Sayfa değişince mobil menüyü kapat
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md transition-shadow",
        scrolled ? "shadow-[0_1px_0_0_var(--color-line),0_8px_24px_-12px_rgb(15_15_16/0.12)]" : "",
      )}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />

        {/* Masaüstü */}
        <div className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) =>
            "dropdown" in item && item.dropdown ? (
              <TeamsDropdown
                key={item.href}
                label={item.label}
                href={item.href}
                teams={teams}
                active={isActive(pathname, item.href)}
              />
            ) : (
              <NavLink key={item.href} href={item.href} active={isActive(pathname, item.href)}>
                {item.label}
              </NavLink>
            ),
          )}
          <div className="ml-3 border-l border-line pl-4">{authSlot}</div>
        </div>

        {/* Mobil */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-xl text-ink hover:bg-surface lg:hidden"
          aria-label="Menüyü aç"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu pathname={pathname} teams={teams} authSlot={authSlot} onClose={() => setMobileOpen(false)} />
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "relative rounded-lg px-3.5 py-2 text-[14.5px] font-medium transition-colors",
        active ? "text-brand" : "text-ink-soft hover:text-ink",
      )}
    >
      {children}
      {active && (
        <motion.span
          layoutId="nav-underline"
          className="absolute inset-x-3.5 -bottom-[17px] h-[3px] rounded-t-full bg-brand"
        />
      )}
    </Link>
  );
}

function TeamsDropdown({
  label,
  href,
  teams,
  active,
}: {
  label: string;
  href: string;
  teams: NavTeam[];
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const show = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <div ref={ref} className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "relative flex items-center gap-1 rounded-lg px-3.5 py-2 text-[14.5px] font-medium transition-colors",
          active || open ? "text-brand" : "text-ink-soft hover:text-ink",
        )}
      >
        {label}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        {active && (
          <motion.span
            layoutId="nav-underline"
            className="absolute inset-x-3.5 -bottom-[17px] h-[3px] rounded-t-full bg-brand"
          />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-4"
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card-hover">
              <div className="max-h-[360px] overflow-y-auto p-2">
                {teams.length === 0 && <p className="px-3 py-4 text-sm text-muted">Henüz takım eklenmedi.</p>}
                {teams.map((team) => (
                  <Link
                    key={team.slug}
                    href={`/teknofest/${team.slug}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-brand-50"
                  >
                    <TeamAvatar name={team.name} logoUrl={team.logo_url} className="h-9 w-9 rounded-lg text-[11px]" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink">{team.name}</span>
                      <span className="block truncate text-xs text-muted">{team.category}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-px border-t border-line bg-line">
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 bg-surface px-3 py-3 text-xs font-semibold text-ink hover:text-brand"
                >
                  Tüm Takımlar <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/teknofest/takip"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 bg-surface px-3 py-3 text-xs font-semibold text-ink hover:text-brand"
                >
                  <Activity className="h-3.5 w-3.5" /> Durum Takibi
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({
  pathname,
  teams,
  authSlot,
  onClose,
}: {
  pathname: string | null;
  teams: NavTeam[];
  authSlot: ReactNode;
  onClose: () => void;
}) {
  const [teamsOpen, setTeamsOpen] = useState(isActive(pathname, "/teknofest"));

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.aside
        className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl lg:hidden"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-xl hover:bg-surface"
            aria-label="Menüyü kapat"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {mainNav.map((item) =>
            "dropdown" in item && item.dropdown ? (
              <div key={item.href}>
                <button
                  type="button"
                  onClick={() => setTeamsOpen((v) => !v)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium",
                    isActive(pathname, item.href) ? "bg-brand-50 text-brand" : "text-ink hover:bg-surface",
                  )}
                >
                  {item.label}
                  <ChevronDown className={cn("h-4 w-4 transition-transform", teamsOpen && "rotate-180")} />
                </button>
                <AnimatePresence initial={false}>
                  {teamsOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-brand-light pl-3">
                        {teams.map((team) => (
                          <Link
                            key={team.slug}
                            href={`/teknofest/${team.slug}`}
                            className="block rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-surface hover:text-ink"
                          >
                            {team.name}
                          </Link>
                        ))}
                        <Link
                          href="/teknofest"
                          className="block rounded-lg px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-50"
                        >
                          Tüm Takımlar
                        </Link>
                        <Link
                          href="/teknofest/takip"
                          className="block rounded-lg px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-50"
                        >
                          Durum Takibi
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-xl px-4 py-3 text-[15px] font-medium",
                  isActive(pathname, item.href) ? "bg-brand-50 text-brand" : "text-ink hover:bg-surface",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </div>
        <div className="border-t border-line p-4">{authSlot}</div>
      </motion.aside>
    </>
  );
}
