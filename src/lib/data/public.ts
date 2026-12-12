import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sampleBoard, sampleEvents, sampleStats, sampleTeams } from "@/data/sample";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import type { BoardMember, EventItem, SiteStat, Team, TeamWithMembers } from "@/lib/types";

/**
 * Herkese açık veriler. 'use cache' ile önbelleğe alınır;
 * admin panelindeki her değişiklik ilgili etiketi (tag) yeniler.
 */

export const TAGS = {
  events: "events",
  teams: "teams",
  board: "board",
  stats: "stats",
} as const;

export async function getEvents(): Promise<EventItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.events);

  if (!isSupabaseConfigured) return sampleEvents;
  const { data, error } = await createSupabasePublicClient()
    .from("events")
    .select("*")
    .eq("is_published", true)
    .order("starts_at", { ascending: true });
  if (error) console.error("getEvents", error.message);
  return data ?? [];
}

/** Etkinlikleri yaklaşan / geçmiş olarak ayırır (saatlik önbellek). */
export async function getEventBuckets() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.events);

  const events = await getEvents();
  const now = Date.now();
  const isPast = (ev: EventItem) => new Date(ev.ends_at ?? ev.starts_at).getTime() < now;
  return {
    upcoming: events.filter((ev) => !isPast(ev)),
    past: events.filter(isPast).reverse(),
  };
}

/** Ana sayfa: öne çıkanlar (önce yaklaşanlar). */
export async function getFeaturedEvents(limit = 3) {
  const { upcoming, past } = await getEventBuckets();
  return [...upcoming, ...past].filter((e) => e.is_featured).slice(0, limit);
}

export async function getEventBySlug(slug: string) {
  const events = await getEvents();
  return events.find((e) => e.slug === slug) ?? null;
}

export async function getTeams(): Promise<TeamWithMembers[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.teams);

  if (!isSupabaseConfigured) return sampleTeams;
  const { data, error } = await createSupabasePublicClient()
    .from("teams")
    // Ziyaretçi yalnızca bu kolonları okuyabilir (hesap bağlantısı gizli)
    .select("*, team_members(id, team_id, full_name, role, linkedin_url, is_captain, sort_order)")
    .eq("is_published", true)
    .order("sort_order")
    .order("sort_order", { referencedTable: "team_members" });
  if (error) console.error("getTeams", error.message);
  return (data as TeamWithMembers[] | null) ?? [];
}

export async function getTeamBySlug(slug: string) {
  const teams = await getTeams();
  return teams.find((t) => t.slug === slug) ?? null;
}

/** Navbar dropdown için hafif liste */
export async function getTeamNav(): Promise<Pick<Team, "slug" | "name" | "category" | "logo_url">[]> {
  const teams = await getTeams();
  return teams.map(({ slug, name, category, logo_url }) => ({ slug, name, category, logo_url }));
}

export async function getBoardMembers(): Promise<BoardMember[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.board);

  if (!isSupabaseConfigured) return sampleBoard;
  const { data, error } = await createSupabasePublicClient()
    .from("board_members")
    .select("*")
    .order("sort_order");
  if (error) console.error("getBoardMembers", error.message);
  return data ?? [];
}

export async function getStats(): Promise<SiteStat[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.stats);

  if (!isSupabaseConfigured) return sampleStats;
  const { data, error } = await createSupabasePublicClient()
    .from("site_stats")
    .select("*")
    .order("sort_order");
  if (error) console.error("getStats", error.message);
  return data ?? [];
}
