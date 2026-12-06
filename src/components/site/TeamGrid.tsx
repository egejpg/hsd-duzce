"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { TeamWithMembers } from "@/lib/types";
import { cn } from "@/lib/utils";
import { TeamCard } from "./TeamCard";

export function TeamGrid({ teams }: { teams: TeamWithMembers[] }) {
  const categories = useMemo(() => Array.from(new Set(teams.map((t) => t.category))), [teams]);
  const [active, setActive] = useState<string | null>(null);
  const list = active ? teams.filter((t) => t.category === active) : teams;

  return (
    <div>
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {[null, ...categories].map((c) => (
            <button
              key={c ?? "all"}
              type="button"
              onClick={() => setActive(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                active === c
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-ink-soft hover:border-brand/40 hover:text-ink",
              )}
            >
              {c ?? "Tümü"}
            </button>
          ))}
        </div>
      )}
      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((team) => (
            <motion.div
              key={team.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              <TeamCard team={team} memberCount={team.team_members.length} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {!teams.length && <p className="mt-8 text-muted">Henüz takım eklenmedi.</p>}
    </div>
  );
}
