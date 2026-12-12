"use client";

import { CalendarX2 } from "lucide-react";
import { useState } from "react";
import type { EventItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { EventCard } from "./EventCard";

export function EventTabs({ upcoming, past }: { upcoming: EventItem[]; past: EventItem[] }) {
  const [tab, setTab] = useState<"upcoming" | "past">(upcoming.length ? "upcoming" : "past");
  const list = tab === "upcoming" ? upcoming : past;

  const tabs = [
    { key: "upcoming" as const, label: "Yaklaşan", count: upcoming.length },
    { key: "past" as const, label: "Arşiv", count: past.length },
  ];

  return (
    <div>
      <div className="inline-flex rounded-lg border border-line bg-card p-1">
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded px-3.5 py-1.5 text-sm font-medium transition-colors duration-150",
                active ? "bg-surface text-ink" : "text-muted hover:text-ink",
              )}
            >
              <span aria-hidden className={cn("font-mono text-xs font-semibold text-brand", !active && "opacity-0")}>
                &lt;
              </span>
              <span>{t.label}</span>
              <span className="font-mono text-xs text-muted">({t.count})</span>
              <span aria-hidden className={cn("font-mono text-xs font-semibold text-brand", !active && "opacity-0")}>
                &gt;
              </span>
            </button>
          );
        })}
      </div>

      {list.length ? (
        <div className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-card">
          {list.map((event) => (
            <EventCard key={`${tab}-${event.id}`} event={event} past={tab === "past"} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-line bg-card px-6 py-14 text-center">
          <CalendarX2 className="h-8 w-8 text-muted" />
          <p className="mt-3 font-medium text-ink">
            {tab === "upcoming" ? "Şu an planlanmış bir etkinlik yok" : "Henüz geçmiş etkinlik yok"}
          </p>
          <p className="mt-1 text-sm text-muted">Duyurular için sosyal medya hesaplarımızı takip edebilirsin.</p>
        </div>
      )}
    </div>
  );
}
