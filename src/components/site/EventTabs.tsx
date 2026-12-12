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
    { key: "past" as const, label: "Geçmiş Etkinlikler", count: past.length },
  ];

  return (
    <div>
      <div className="inline-flex gap-1 rounded-xl border border-line bg-card p-1 shadow-card">
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors",
                active ? "bg-brand text-white" : "text-ink-soft hover:bg-surface hover:text-ink",
              )}
            >
              <span>{t.label}</span>
              <span className={cn("text-[11px]", active ? "text-white/80" : "text-muted")}>({t.count})</span>
            </button>
          );
        })}
      </div>

      {list.length ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((event) => (
            <EventCard key={`${tab}-${event.id}`} event={event} past={tab === "past"} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-line bg-card px-6 py-16 text-center shadow-card">
          <CalendarX2 className="h-9 w-9 text-muted" />
          <p className="mt-3 font-semibold text-ink">
            {tab === "upcoming" ? "Şu an planlanmış bir etkinlik yok" : "Henüz geçmiş etkinlik yok"}
          </p>
          <p className="mt-1 text-sm text-muted">Duyurular için sosyal medya hesaplarımızı takip edebilirsin.</p>
        </div>
      )}
    </div>
  );
}
