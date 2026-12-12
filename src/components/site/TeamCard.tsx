import { Trophy, Users } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { Team, TeamMember } from "@/lib/types";
import { TeamPhoto } from "./TeamAvatar";

function initials(fullName: string) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toLocaleUpperCase("tr-TR");
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toLocaleUpperCase("tr-TR");
}

/** hsdturkiye.com kart yapısıyla uyumlu Teknofest takım kartı */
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
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-card transition-all hover:border-brand hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-brand"
    >
      <TeamPhoto
        name={team.name}
        photoUrl={team.photo_url}
        className="h-48 aspect-auto border-b border-line/60"
        imgClassName="transition-transform duration-500 group-hover:scale-105"
      />

      <div className="flex flex-grow flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand">
          {team.name}
        </h3>

        {team.summary && (
          <p className="mt-2 flex-grow line-clamp-3 text-sm leading-relaxed text-ink-soft">{team.summary}</p>
        )}

        <div className="mt-4 space-y-2 border-t border-line/70 pt-4 text-sm text-muted">
          <p className="flex items-center gap-2">
            <Trophy className="h-4 w-4 shrink-0 text-brand" />
            <span className="truncate">{team.category}</span>
          </p>

          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-2">
              <Users className="h-4 w-4 shrink-0 text-brand" />
              <span>{count !== undefined ? `${count} takım üyesi` : "Takım kadrosu"}</span>
            </p>
            {members && members.length > 0 && (
              <div className="flex -space-x-1.5">
                {members.slice(0, 4).map((m) => (
                  <span
                    key={m.id}
                    title={m.full_name}
                    className="grid h-6 w-6 place-items-center rounded-full border border-line bg-surface text-[10px] font-semibold text-ink-soft"
                  >
                    {initials(m.full_name)}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="inline-block rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-ink-soft">
              {siteConfig.name}
            </span>
            <span className="inline-block rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-ink-soft">
              Teknofest {team.season}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
