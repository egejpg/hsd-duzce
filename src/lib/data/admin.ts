import "server-only";
import { requireAdminPage } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  BoardMember,
  EventItem,
  Profile,
  SiteStat,
  Team,
  TeamMember,
  TeamStage,
} from "@/lib/types";

/**
 * Yönetim paneli okumaları — oturumlu istemciyle yapılır,
 * RLS sayesinde yalnızca adminler taslak/gizli kayıtları görebilir.
 * Layout'taki kontrol sayfalarla paralel çalıştığı için her okuma ayrıca yetki kontrol eder.
 */
async function client() {
  if (!isSupabaseConfigured) return null;
  await requireAdminPage();
  return createSupabaseServerClient();
}

export async function adminGetEvents(): Promise<EventItem[]> {
  const supabase = await client();
  if (!supabase) return [];
  const { data } = await supabase.from("events").select("*").order("starts_at", { ascending: false });
  return data ?? [];
}

export async function adminGetEvent(id: string): Promise<EventItem | null> {
  const supabase = await client();
  if (!supabase) return null;
  const { data } = await supabase.from("events").select("*").eq("id", id).maybeSingle();
  return data;
}

export type AdminTeamRow = Team & {
  team_members: { count: number }[];
  team_stages: Pick<TeamStage, "status" | "title">[];
};

export async function adminGetTeams(): Promise<AdminTeamRow[]> {
  const supabase = await client();
  if (!supabase) return [];
  const { data } = await supabase
    .from("teams")
    .select("*, team_members(count), team_stages(status, title, sort_order)")
    .order("sort_order")
    .order("sort_order", { referencedTable: "team_stages" });
  return (data as AdminTeamRow[] | null) ?? [];
}

export type TeamAccessRow = {
  user_id: string;
  is_captain: boolean;
  profiles: Pick<Profile, "full_name" | "email"> | null;
};

export async function adminGetTeam(id: string) {
  const supabase = await client();
  if (!supabase) return null;
  const [team, members, stages, access] = await Promise.all([
    supabase.from("teams").select("*").eq("id", id).maybeSingle(),
    supabase.from("team_members").select("*").eq("team_id", id).order("sort_order"),
    supabase.from("team_stages").select("*").eq("team_id", id).order("sort_order"),
    supabase
      .from("team_access")
      .select("user_id, is_captain, profiles(full_name, email)")
      .eq("team_id", id)
      .order("created_at"),
  ]);
  if (!team.data) return null;
  return {
    team: team.data as Team,
    members: (members.data ?? []) as TeamMember[],
    stages: (stages.data ?? []) as TeamStage[],
    access: (access.data ?? []) as unknown as TeamAccessRow[],
  };
}

export type ProfileWithTeams = Profile & {
  team_access: { is_captain: boolean; teams: { name: string } | null }[];
};

export async function adminGetProfiles(): Promise<ProfileWithTeams[]> {
  const supabase = await client();
  if (!supabase) return [];
  const { data } = await supabase
    .from("profiles")
    .select("*, team_access(is_captain, teams(name))")
    .order("created_at", { ascending: false });
  return (data as ProfileWithTeams[] | null) ?? [];
}

export async function adminGetBoard(): Promise<BoardMember[]> {
  const supabase = await client();
  if (!supabase) return [];
  const { data } = await supabase.from("board_members").select("*").order("sort_order");
  return data ?? [];
}

export async function adminGetStats(): Promise<SiteStat[]> {
  const supabase = await client();
  if (!supabase) return [];
  const { data } = await supabase.from("site_stats").select("*").order("sort_order");
  return data ?? [];
}

export async function adminGetCounts() {
  const supabase = await client();
  if (!supabase) return { events: 0, teams: 0, users: 0, board: 0 };
  const count = async (table: string) =>
    (await supabase.from(table).select("*", { count: "exact", head: true })).count ?? 0;
  const [events, teams, users, board] = await Promise.all([
    count("events"),
    count("teams"),
    count("profiles"),
    count("board_members"),
  ]);
  return { events, teams, users, board };
}
