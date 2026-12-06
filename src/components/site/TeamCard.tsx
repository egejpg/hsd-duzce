import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Team } from "@/lib/types";
import { TeamPhoto } from "./TeamAvatar";

export function TeamCard({ team, memberCount }: { team: Team; memberCount?: number }) {
  return (
    <Link
      href={`/teknofest/${team.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:border-ink/15 hover:shadow-card-hover"
    >
      <TeamPhoto name={team.name} photoUrl={team.photo_url} className="transition duration-500 group-hover:scale-[1.02]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand">{team.category}</p>
        <h3 className="mt-1.5 flex items-center justify-between gap-2 text-lg font-semibold text-ink">
          {team.name}
          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:text-brand" />
        </h3>
        {team.summary && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{team.summary}</p>}
        <p className="mt-auto pt-4 text-xs text-muted">
          Teknofest {team.season}
          {memberCount !== undefined && ` · ${memberCount} üye`}
        </p>
      </div>
    </Link>
  );
}
