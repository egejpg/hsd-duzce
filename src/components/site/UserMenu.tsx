"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Activity, LayoutDashboard, LogOut } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { signOut } from "@/app/actions/auth";

export function UserMenu({ name, email, isAdmin }: { name: string; email: string | null; isAdmin: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("tr-TR");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2.5 rounded-full border border-line py-1 pl-1 pr-3 text-left transition hover:border-brand/40"
        aria-expanded={open}
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-xs font-bold text-white">
          {initials}
        </span>
        <span className="max-w-[120px] truncate text-sm font-medium text-ink">{name.split(" ")[0]}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-card-hover max-lg:bottom-full max-lg:mb-2 max-lg:left-0 max-lg:right-auto"
          >
            <div className="px-3 py-2.5">
              <p className="truncate text-sm font-semibold text-ink">{name}</p>
              {email && <p className="truncate text-xs text-muted">{email}</p>}
            </div>
            <div className="my-1 h-px bg-line" />
            <Link
              href="/teknofest/takip"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-soft hover:bg-surface hover:text-ink"
            >
              <Activity className="h-4 w-4" /> Teknofest Durum Takibi
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-soft hover:bg-surface hover:text-ink"
              >
                <LayoutDashboard className="h-4 w-4" /> Yönetim Paneli
              </Link>
            )}
            <form action={signOut}>
              <button
                type="submit"
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-brand hover:bg-brand-50"
              >
                <LogOut className="h-4 w-4" /> Çıkış Yap
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
