"use client";

import { motion } from "framer-motion";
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
    { key: "past" as const, label: "Geçmiş", count: past.length },
  ];

  return (
    <div>
      <div className="inline-flex rounded-full border border-line bg-white p-1 shadow-sm">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={cn(
              "relative rounded-full px-5 py-2 text-sm font-semibold transition-colors",
              tab === t.key ? "text-white" : "text-ink-soft hover:text-ink",
            )}
          >
            {tab === t.key && (
              <motion.span layoutId="event-tab" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", damping: 30, stiffness: 400 }} />
            )}
            <span className="relative">
              {t.label}
              <span className={cn("ml-1.5 text-xs", tab === t.key ? "text-white/75" : "text-muted")}>{t.count}</span>
            </span>
          </button>
        ))}
      </div>

      {list.length ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((event) => (
            <motion.div
              key={`${tab}-${event.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <EventCard event={event} past={tab === "past"} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-line bg-surface/50 px-6 py-16 text-center">
          <CalendarX2 className="h-10 w-10 text-muted" />
          <p className="mt-4 font-semibold text-ink">
            {tab === "upcoming" ? "Şu an planlanmış bir etkinlik yok" : "Henüz geçmiş etkinlik yok"}
          </p>
          <p className="mt-1 text-sm text-muted">Duyurular için sosyal medya hesaplarımızı takip et.</p>
        </div>
      )}
    </div>
  );
}
