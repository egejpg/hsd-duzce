"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Activity, Check, LayoutDashboard, Loader2, LogOut, Pencil, X } from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { signOut, updateOwnName, type ProfileActionState } from "@/app/actions/auth";
import type { UserRole } from "@/lib/types";

export function UserMenu({ name, email, role }: { name: string; email: string | null; role: UserRole }) {
  const [open, setOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isAdmin = role === "admin";
  const isCore = role === "core";

  const [state, nameAction, pending] = useActionState(async (prev: ProfileActionState, fd: FormData) => {
    const res = await updateOwnName(prev, fd);
    if (res.ok) setEditingName(false);
    return res;
  }, {});

  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("tr-TR");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setEditingName(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-full items-center gap-2 rounded-lg border border-line bg-card pl-1.5 pr-3 text-left transition hover:border-ink/40"
        aria-expanded={open}
      >
        <span className="grid h-6 w-6 place-items-center rounded bg-brand font-mono text-[11px] font-semibold text-white">
          {initials}
        </span>
        <span className="max-w-[120px] truncate text-sm font-medium text-ink">{name.split(" ")[0]}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-line bg-card p-1.5 shadow-card-hover max-lg:bottom-full max-lg:mb-2 max-lg:left-0 max-lg:right-auto"
          >
            <div className="px-2.5 py-2">
              {!editingName ? (
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-ink">{name}</p>
                  <button
                    type="button"
                    onClick={() => setEditingName(true)}
                    title="Adı düzenle"
                    className="rounded p-1 text-muted hover:bg-surface hover:text-ink"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <form action={nameAction} className="space-y-1.5">
                  <div className="flex items-center gap-1">
                    <input
                      name="full_name"
                      defaultValue={name === email ? "" : name}
                      placeholder="Ad Soyad"
                      required
                      autoFocus
                      className="input h-8 px-2.5 py-1 text-xs"
                    />
                    <button
                      type="submit"
                      disabled={pending}
                      title="Kaydet"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand text-white"
                    >
                      {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingName(false)}
                      title="Vazgeç"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted hover:bg-surface"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {state.error && <p className="text-[11px] text-brand">{state.error}</p>}
                </form>
              )}
              {email && <p className="mt-0.5 truncate font-mono text-[11px] text-muted">{email}</p>}
              {(isAdmin || isCore) && (
                <span className="mt-1.5 inline-block rounded bg-brand-light px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-brand">
                  {isAdmin ? "YÖNETİCİ" : "CORE TEAM"}
                </span>
              )}
            </div>
            <div className="my-1 h-px bg-line" />
            <Link
              href="/teknofest/takip"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-soft hover:bg-surface hover:text-ink"
            >
              <Activity className="h-4 w-4 text-brand" /> Teknofest Durum Takibi
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ink-soft hover:bg-surface hover:text-ink"
              >
                <LayoutDashboard className="h-4 w-4 text-brand" /> Yönetim Paneli
              </Link>
            )}
            <form action={signOut}>
              <button
                type="submit"
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-brand hover:bg-brand-50"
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
