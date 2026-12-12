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
                  "inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150",
                  selected
                    ? "border-ink/30 bg-card text-ink"
                    : "border-line bg-page text-muted hover:border-line hover:bg-card hover:text-ink",
                )}
              >
                {selected && <span className="font-mono font-semibold text-brand">&lt;</span>}
                <span>{c ?? `Tümü (${teams.length})`}</span>
                {selected && <span className="font-mono font-semibold text-brand">&gt;</span>}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((team) => (
          <TeamCard key={team.id} team={team} members={team.team_members} />
        ))}
      </div>
      {!teams.length && <p className="mt-8 text-sm text-muted">Henüz takım eklenmedi.</p>}
    </div>
  );
}
