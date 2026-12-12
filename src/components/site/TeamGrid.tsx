"use client";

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
        <div className="flex flex-wrap gap-1.5">
          {[null, ...categories].map((c) => {
            const selected = active === c;
            return (
              <button
                key={c ?? "all"}
                type="button"
                onClick={() => setActive(c)}
                className={cn(
                  "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  selected
                    ? "bg-brand text-white shadow-xs"
                    : "border border-line bg-card text-ink-soft hover:border-brand/50 hover:bg-surface hover:text-ink",
                )}
              >
                {c ?? `Tümü (${teams.length})`}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((team) => (
          <TeamCard key={team.id} team={team} members={team.team_members} />
        ))}
      </div>
      {!teams.length && <p className="mt-8 text-sm text-muted">Henüz takım eklenmedi.</p>}
    </div>
  );
}
