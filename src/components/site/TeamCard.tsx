import Link from "next/link";
import type { Team, TeamMember } from "@/lib/types";
import { TeamPhoto } from "./TeamAvatar";

function initials(fullName: string) {
  return fullName
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("tr-TR");
}

export function TeamCard({
  team,
  members,
  memberCount,
}: {
  team: Team;
  members?: Pick<TeamMember, "id" | "full_name">[];
  memberCount?: number;
}) {
  const count = members?.length ?? memberCount;

  return (
    <Link
      href={`/teknofest/${team.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition-colors duration-150 hover:border-ink/35"
    >
      {/* Hover'da beliren kırmızı < > köşe odak işaretleri */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-3 top-2.5 z-10 rounded bg-card/90 px-1.5 py-0.5 font-mono text-xs font-semibold text-brand opacity-0 ring-1 ring-line transition-opacity duration-150 group-hover:opacity-100"
      >
        &lt;/&gt;
      </span>

      <TeamPhoto name={team.name} photoUrl={team.photo_url} className="border-b border-line" />

      <div className="flex flex-1 flex-col p-5">
        <p className="truncate font-mono text-[11px] uppercase tracking-wider text-brand">{team.category}</p>

        <h3 className="mt-1.5 flex items-baseline justify-between gap-2 text-lg font-semibold tracking-tight text-ink">
          <span>{team.name}</span>
          <span
            aria-hidden
            className="font-mono text-xs font-normal text-muted transition-colors group-hover:text-brand"
          >
            &gt;
          </span>
        </h3>

        {team.summary && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{team.summary}</p>}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3.5 mt-4">
          {members && members.length > 0 ? (
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex -space-x-1.5">
                {members.slice(0, 4).map((m) => (
                  <span
                    key={m.id}
                    title={m.full_name}
                    className="grid h-6 w-6 place-items-center rounded border border-line bg-page font-mono text-[10px] font-medium text-ink-soft"
                  >
                    {initials(m.full_name)}
                  </span>
                ))}
              </div>
              <span className="truncate font-mono text-[11px] text-muted">{members.length} üye</span>
            </div>
          ) : (
            <span className="font-mono text-[11px] text-muted">
              {count !== undefined ? `${count} üye` : "Kadro"}
            </span>
          )}
          <span className="shrink-0 font-mono text-[11px] text-muted">TF&apos;{team.season.slice(-2)}</span>
        </div>
      </div>
    </Link>
  );
}
