import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { StageStatus } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TZ = "Europe/Istanbul";

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
    ...opts,
  }).format(new Date(iso));
}

export function formatTime(iso: string) {
  return new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: TZ }).format(
    new Date(iso),
  );
}

export function dateParts(iso: string) {
  const d = new Date(iso);
  return {
    day: new Intl.DateTimeFormat("tr-TR", { day: "2-digit", timeZone: TZ }).format(d),
    month: new Intl.DateTimeFormat("tr-TR", { month: "short", timeZone: TZ }).format(d),
    weekday: new Intl.DateTimeFormat("tr-TR", { weekday: "long", timeZone: TZ }).format(d),
  };
}

/** "Yapay Zeka Atölyesi" -> "yapay-zeka-atolyesi" */
export function slugify(text: string) {
  const map: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u" };
  return text
    .trim()
    .replace(/[çğıİöşüÇĞÖŞÜ]/g, (c) => map[c] ?? map[c.toLowerCase()] ?? c)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const STAGE_STATUS: Record<
  StageStatus,
  { label: string; badge: string; dot: string; bar: string }
> = {
  passed: {
    label: "Geçti",
    badge: "bg-success-light text-success ring-success/20",
    dot: "bg-success",
    bar: "bg-success",
  },
  in_progress: {
    label: "Devam Ediyor",
    badge: "bg-warning-light text-warning ring-warning/20",
    dot: "bg-warning",
    bar: "bg-warning",
  },
  failed: {
    label: "Elendi",
    badge: "bg-brand-light text-brand ring-brand/20",
    dot: "bg-brand",
    bar: "bg-brand",
  },
  not_started: {
    label: "Başlamadı",
    badge: "bg-surface text-muted ring-line",
    dot: "bg-line",
    bar: "bg-line",
  },
};

export const STAGE_STATUS_OPTIONS = Object.entries(STAGE_STATUS).map(([value, v]) => ({
  value: value as StageStatus,
  label: v.label,
}));

/** Takımın genel durumu: ilerleme yüzdesi ve bulunduğu aşama */
export function summarizeStages<T extends { title: string; status: StageStatus }>(stages: T[]) {
  const total = stages.length;
  const passed = stages.filter((s) => s.status === "passed").length;
  const failed = stages.find((s) => s.status === "failed");
  const current =
    failed ??
    stages.find((s) => s.status === "in_progress") ??
    stages.find((s) => s.status === "not_started") ??
    stages[stages.length - 1];
  const percent = total ? Math.round((passed / total) * 100) : 0;
  const overall: StageStatus = failed
    ? "failed"
    : total && passed === total
      ? "passed"
      : passed > 0 || stages.some((s) => s.status === "in_progress")
        ? "in_progress"
        : "not_started";
  return { total, passed, percent, current, overall };
}

/** ISO tarihi <input type="datetime-local"> için İstanbul saatine çevirir */
export function toLocalInput(iso: string | null | undefined) {
  if (!iso) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date(iso));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour") === "24" ? "00" : get("hour")}:${get("minute")}`;
}
