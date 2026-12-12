"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Activity, ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { mainNav } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { TeamAvatar } from "./TeamAvatar";
import { ThemeToggle } from "./ThemeToggle";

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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-page/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />

        {/* Masaüstü */}
        <div className="hidden items-center gap-0.5 lg:flex">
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
          <div className="ml-3 flex items-center gap-1.5 border-l border-line pl-3">
            <ThemeToggle />
            {authSlot}
          </div>
        </div>

        {/* Mobil */}
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-lg text-ink hover:bg-surface"
            aria-label="Menüyü aç"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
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
        "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-150",
        active ? "bg-card text-ink ring-1 ring-inset ring-line" : "text-ink-soft hover:text-ink",
      )}
    >
      <span aria-hidden className={cn("font-mono text-xs font-semibold text-brand", !active && "opacity-0")}>
        &lt;
      </span>
      <span>{children}</span>
      <span aria-hidden className={cn("font-mono text-xs font-semibold text-brand", !active && "opacity-0")}>
        &gt;
      </span>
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
          "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-150",
          active ? "bg-card text-ink ring-1 ring-inset ring-line" : open ? "text-ink" : "text-ink-soft hover:text-ink",
        )}
      >
        <span aria-hidden className={cn("font-mono text-xs font-semibold text-brand", !active && "opacity-0")}>
          &lt;
        </span>
        <span>{label}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-muted transition-transform duration-150", open && "rotate-180")} />
        <span aria-hidden className={cn("font-mono text-xs font-semibold text-brand", !active && "opacity-0")}>
          &gt;
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14 }}
            className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-3"
          >
            <div className="overflow-hidden rounded-xl border border-line bg-card shadow-card-hover">
              <div className="border-b border-line px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                Teknofest kadroları ({teams.length})
              </div>
              <div className="max-h-[340px] overflow-y-auto p-1.5">
                {teams.length === 0 && <p className="px-3 py-4 text-sm text-muted">Henüz takım eklenmedi.</p>}
                {teams.map((team) => (
                  <Link
                    key={team.slug}
                    href={`/teknofest/${team.slug}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-lg px-2.5 py-2 transition hover:bg-surface"
                  >
                    <TeamAvatar name={team.name} logoUrl={team.logo_url} className="h-8 w-8 rounded text-[11px]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink group-hover:text-brand">
                        {team.name}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-muted">{team.category}</span>
                    </span>
                    <span
                      aria-hidden
                      className="font-mono text-xs text-brand opacity-0 transition group-hover:opacity-100"
                    >
                      &gt;
                    </span>
                  </Link>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-px border-t border-line bg-line">
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 bg-surface/70 px-3 py-2.5 text-xs font-medium text-ink hover:bg-surface hover:text-brand"
                >
                  Tüm Takımlar <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/teknofest/takip"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 bg-surface/70 px-3 py-2.5 text-xs font-medium text-ink hover:bg-surface hover:text-brand"
                >
                  <Activity className="h-3.5 w-3.5 text-brand" /> Durum Takibi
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
        className="fixed inset-0 z-50 bg-black/45 lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={onClose}
      />
      <motion.aside
        className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col border-l border-line bg-card lg:hidden"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-lg hover:bg-surface"
            aria-label="Menüyü kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 space-y-1 overflow-y-auto p-4">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            return "dropdown" in item && item.dropdown ? (
              <div key={item.href}>
                <button
                  type="button"
                  onClick={() => setTeamsOpen((v) => !v)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium",
                    active ? "bg-surface text-ink" : "text-ink-soft hover:bg-surface hover:text-ink",
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {active && <span className="font-mono text-xs text-brand">&lt;&gt;</span>}
                    {item.label}
                  </span>
                  <ChevronDown className={cn("h-4 w-4 transition-transform", teamsOpen && "rotate-180")} />
                </button>
                {teamsOpen && (
                  <div className="ml-3 mt-1 space-y-0.5 border-l border-line pl-3">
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
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-brand hover:bg-surface"
                    >
                      Tüm Takımlar →
                    </Link>
                    <Link
                      href="/teknofest/takip"
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-brand hover:bg-surface"
                    >
                      Durum Takibi →
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium",
                  active ? "bg-surface text-ink" : "text-ink-soft hover:bg-surface hover:text-ink",
                )}
              >
                {active && <span className="font-mono text-xs text-brand">&lt;&gt;</span>}
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="border-t border-line p-4">{authSlot}</div>
      </motion.aside>
    </>
  );
}
