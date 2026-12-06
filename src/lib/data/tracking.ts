import "server-only";
import { sampleStages, sampleTeams } from "@/data/sample";
import type { CurrentUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { TeamStage, TeamWithStages } from "@/lib/types";

const byOrder = (a: TeamStage, b: TeamStage) => a.sort_order - b.sort_order;

/** Demo modu: Supabase bağlı değilken tasarımı görebilmek için örnek takip verisi. */
export function getDemoTrackedTeams(): TeamWithStages[] {
  return sampleTeams.map(({ team_members: _m, ...team }) => ({
    ...team,
    team_stages: sampleStages.filter((s) => s.team_id === team.id).sort(byOrder),
    can_edit: false,
  }));
}

/**
 * Kullanıcının görebileceği takımlar + aşamaları.
 * Admin: tüm takımlar. Üye: yalnızca erişim verilen takımlar.
 * RLS ayrıca veritabanı seviyesinde aynı kuralı uygular.
 */
export async function getTrackedTeams(user: CurrentUser): Promise<TeamWithStages[]> {
  if (!isSupabaseConfigured) return getDemoTrackedTeams();
  const supabase = await createSupabaseServerClient();

  let query = supabase.from("teams").select("*, team_stages(*)").order("sort_order");
  const captainOf = new Set<string>();

  if (user.role !== "admin") {
    const { data: access } = await supabase
      .from("team_access")
      .select("team_id, is_captain")
      .eq("user_id", user.id);
    const ids = (access ?? []).map((a) => a.team_id as string);
    (access ?? []).forEach((a) => a.is_captain && captainOf.add(a.team_id as string));
    if (!ids.length) return [];
    query = query.in("id", ids);
  }

  const { data, error } = await query;
  if (error) console.error("getTrackedTeams", error.message);

  return ((data ?? []) as (TeamWithStages & { team_stages: TeamStage[] })[]).map((team) => ({
    ...team,
    team_stages: [...team.team_stages].sort(byOrder),
    can_edit: user.role === "admin" || captainOf.has(team.id),
  }));
}

export async function getTrackedTeam(user: CurrentUser, slug: string) {
  const teams = await getTrackedTeams(user);
  return teams.find((t) => t.slug === slug) ?? null;
}
