import "server-only";
import { sampleActivity, sampleStages, sampleTeams } from "@/data/sample";
import { seesAllTeams, type CurrentUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { RosterMember, StageUpdate, TeamStage, TeamWithStages } from "@/lib/types";

const byOrder = (a: TeamStage, b: TeamStage) => a.sort_order - b.sort_order;

/** Demo modu: Supabase bağlı değilken tasarımı görebilmek için örnek takip verisi. */
export function getDemoTrackedTeams(): TeamWithStages[] {
  return sampleTeams.map(({ team_members: _m, ...team }) => ({
    ...team,
    team_stages: sampleStages.filter((s) => s.team_id === team.id).sort(byOrder),
    can_edit: false,
  }));
}

export function getDemoActivity(teamId?: string, limit = 10): StageUpdate[] {
  return sampleActivity.filter((a) => !teamId || a.team_id === teamId).slice(0, limit);
}

/**
 * Kullanıcının görebileceği takımlar + aşamaları.
 * Admin / core: tüm takımlar. Üye: kadrosunda hesabıyla yer aldığı takımlar.
 * RLS ayrıca veritabanı seviyesinde aynı kuralı uygular.
 * can_edit: admin veya o takımın kaptanı (core salt okunurdur).
 */
export async function getTrackedTeams(user: CurrentUser): Promise<TeamWithStages[]> {
  if (!isSupabaseConfigured) return getDemoTrackedTeams();
  const supabase = await createSupabaseServerClient();

  let query = supabase.from("teams").select("*, team_stages(*)").order("sort_order");
  const captainOf = new Set<string>();

  if (!seesAllTeams(user)) {
    const { data: memberships } = await supabase
      .from("team_members")
      .select("team_id, is_captain")
      .eq("profile_id", user.id);
    const ids = (memberships ?? []).map((m) => m.team_id as string);
    (memberships ?? []).forEach((m) => m.is_captain && captainOf.add(m.team_id as string));
    if (!ids.length) return [];
    query = query.in("id", ids);
  } else if (user.role === "core") {
    // Core üyesi aynı zamanda bir takımın kaptanı olabilir
    const { data: captaincies } = await supabase
      .from("team_members")
      .select("team_id")
      .eq("profile_id", user.id)
      .eq("is_captain", true);
    (captaincies ?? []).forEach((m) => captainOf.add(m.team_id as string));
  }

  const { data, error } = await query;
  if (error) console.error("getTrackedTeams", error.message);

  return ((data ?? []) as TeamWithStages[]).map((team) => ({
    ...team,
    team_stages: [...(team.team_stages ?? [])].sort(byOrder),
    can_edit: user.role === "admin" || captainOf.has(team.id),
  }));
}

export async function getTrackedTeam(user: CurrentUser, slug: string) {
  const teams = await getTrackedTeams(user);
  return teams.find((t) => t.slug === slug) ?? null;
}

/**
 * Son aşama hareketleri. RLS yalnızca kullanıcının görebildiği takımların
 * kayıtlarını döndürür; teamId verilirse tek takıma daraltılır.
 */
export async function getStageActivity(
  { teamId, limit = 10 }: { teamId?: string; limit?: number } = {},
): Promise<StageUpdate[]> {
  if (!isSupabaseConfigured) return getDemoActivity(teamId, limit);
  const supabase = await createSupabaseServerClient();
  let query = supabase
    .from("stage_updates")
    .select("*, teams(name, slug)")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (teamId) query = query.eq("team_id", teamId);
  const { data, error } = await query;
  if (error) console.error("getStageActivity", error.message);
  return (data as StageUpdate[] | null) ?? [];
}

/** Kadro yönetimi için tam liste (hesap bağlantısı + bekleyen davet). Kaptan ve admin görür. */
export async function getRoster(teamId: string): Promise<RosterMember[]> {
  if (!isSupabaseConfigured) {
    return (sampleTeams.find((t) => t.id === teamId)?.team_members ?? []).map((m) => ({
      ...m,
      profile_id: null,
      invite_email: null,
    }));
  }
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("team_members")
    .select("*, team_member_invites(email)")
    .eq("team_id", teamId)
    .order("sort_order");
  if (error) console.error("getRoster", error.message);
  type Row = RosterMember & { team_member_invites: { email: string } | { email: string }[] | null };
  return ((data ?? []) as Row[]).map(({ team_member_invites: inv, ...m }) => ({
    ...m,
    invite_email: (Array.isArray(inv) ? inv[0]?.email : inv?.email) ?? null,
  }));
}
