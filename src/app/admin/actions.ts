"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { DEFAULT_STAGES } from "@/data/sample";
import { assertAdmin } from "@/lib/auth";
import { TAGS } from "@/lib/data/public";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { StageStatus, UserRole } from "@/lib/types";
import { slugify } from "@/lib/utils";

export type ActionState = { ok?: boolean; error?: string; message?: string };

// ---------- yardımcılar ----------
const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const opt = (fd: FormData, key: string) => str(fd, key) || null;
const bool = (fd: FormData, key: string) => fd.get(key) === "on";
const int = (fd: FormData, key: string) => Number.parseInt(str(fd, key) || "0", 10) || 0;
/** <input type="datetime-local"> değeri İstanbul saati kabul edilir (UTC+3) */
const istanbul = (v: string | null) => (v ? `${v.length === 16 ? `${v}:00` : v}+03:00` : null);

const RESERVED_TEAM_SLUGS = ["takip"];
const STATUSES: StageStatus[] = ["not_started", "in_progress", "passed", "failed"];

async function db() {
  await assertAdmin();
  return createSupabaseServerClient();
}

function fail(error: { message: string; code?: string } | null): ActionState | null {
  if (!error) return null;
  if (error.code === "23505") return { error: "Bu kısa ad (slug) zaten kullanılıyor, farklı bir tane deneyin." };
  return { error: error.message };
}

// =====================================================================
// Etkinlikler
// =====================================================================
export async function saveEvent(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = str(fd, "id");
  const title = str(fd, "title");
  const startsAt = istanbul(opt(fd, "starts_at"));
  if (!title || !startsAt) return { error: "Başlık ve başlangıç tarihi zorunludur." };

  const row = {
    title,
    slug: slugify(str(fd, "slug") || title),
    category: str(fd, "category") || "Etkinlik",
    summary: str(fd, "summary"),
    description: str(fd, "description"),
    starts_at: startsAt,
    ends_at: istanbul(opt(fd, "ends_at")),
    location: str(fd, "location"),
    cover_url: opt(fd, "cover_url"),
    registration_url: opt(fd, "registration_url"),
    is_featured: bool(fd, "is_featured"),
    is_published: bool(fd, "is_published"),
  };

  const { error } = id
    ? await supabase.from("events").update(row).eq("id", id)
    : await supabase.from("events").insert(row);
  const failed = fail(error);
  if (failed) return failed;

  updateTag(TAGS.events);
  if (!id) redirect("/admin/etkinlikler");
  return { ok: true, message: "Etkinlik kaydedildi." };
}

export async function deleteEvent(fd: FormData) {
  const supabase = await db();
  await supabase.from("events").delete().eq("id", str(fd, "id"));
  updateTag(TAGS.events);
  if (str(fd, "redirect")) redirect("/admin/etkinlikler");
}

export async function toggleEventFlag(fd: FormData) {
  const supabase = await db();
  const field = str(fd, "field");
  if (field !== "is_featured" && field !== "is_published") return;
  await supabase
    .from("events")
    .update({ [field]: str(fd, "value") === "true" })
    .eq("id", str(fd, "id"));
  updateTag(TAGS.events);
}

// =====================================================================
// Takımlar
// =====================================================================
export async function saveTeam(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = str(fd, "id");
  const name = str(fd, "name");
  const category = str(fd, "category");
  if (!name || !category) return { error: "Takım adı ve kategori zorunludur." };
  const slug = slugify(str(fd, "slug") || name);
  if (RESERVED_TEAM_SLUGS.includes(slug)) return { error: `"${slug}" kısa adı kullanılamaz.` };

  const row = {
    name,
    slug,
    category,
    summary: str(fd, "summary"),
    description: str(fd, "description"),
    logo_url: opt(fd, "logo_url"),
    photo_url: opt(fd, "photo_url"),
    season: str(fd, "season") || String(new Date().getFullYear()),
    advisor: opt(fd, "advisor"),
    is_published: bool(fd, "is_published"),
    sort_order: int(fd, "sort_order"),
  };

  if (id) {
    const failed = fail((await supabase.from("teams").update(row).eq("id", id)).error);
    if (failed) return failed;
    updateTag(TAGS.teams);
    return { ok: true, message: "Takım bilgileri kaydedildi." };
  }

  const { data, error } = await supabase.from("teams").insert(row).select("id").single();
  const failed = fail(error);
  if (failed || !data) return failed ?? { error: "Takım oluşturulamadı." };

  if (bool(fd, "default_stages")) {
    await supabase
      .from("team_stages")
      .insert(DEFAULT_STAGES.map((title, i) => ({ team_id: data.id, title, sort_order: i })));
  }
  updateTag(TAGS.teams);
  redirect(`/admin/takimlar/${data.id}`);
}

export async function deleteTeam(fd: FormData) {
  const supabase = await db();
  await supabase.from("teams").delete().eq("id", str(fd, "id"));
  updateTag(TAGS.teams);
  redirect("/admin/takimlar");
}

// ---------- Aşamalar ----------
export async function addStage(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const teamId = str(fd, "team_id");
  const title = str(fd, "title");
  if (!title) return { error: "Aşama adı zorunludur." };

  const { data: last } = await supabase
    .from("team_stages")
    .select("sort_order")
    .eq("team_id", teamId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const failed = fail(
    (
      await supabase.from("team_stages").insert({
        team_id: teamId,
        title,
        due_date: opt(fd, "due_date"),
        sort_order: (last?.sort_order ?? -1) + 1,
      })
    ).error,
  );
  if (failed) return failed;
  refresh();
  return { ok: true };
}

export async function updateStageAdmin(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const status = str(fd, "status") as StageStatus;
  if (!STATUSES.includes(status)) return { error: "Geçersiz durum." };
  const failed = fail(
    (
      await supabase
        .from("team_stages")
        .update({
          title: str(fd, "title"),
          status,
          due_date: opt(fd, "due_date"),
          note: opt(fd, "note"),
        })
        .eq("id", str(fd, "id"))
    ).error,
  );
  if (failed) return failed;
  refresh();
  return { ok: true, message: "Kaydedildi" };
}

export async function deleteStage(fd: FormData) {
  const supabase = await db();
  await supabase.from("team_stages").delete().eq("id", str(fd, "id"));
  refresh();
}

export async function moveStage(fd: FormData) {
  const supabase = await db();
  const id = str(fd, "id");
  const teamId = str(fd, "team_id");
  const dir = str(fd, "dir") === "up" ? -1 : 1;
  const { data: stages } = await supabase
    .from("team_stages")
    .select("id, sort_order")
    .eq("team_id", teamId)
    .order("sort_order");
  if (!stages) return;
  const i = stages.findIndex((s) => s.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= stages.length) return;
  // sırayı normalize ederek iki aşamanın yerini değiştir
  const ordered = [...stages];
  [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
  await Promise.all(
    ordered.map((s, idx) => supabase.from("team_stages").update({ sort_order: idx }).eq("id", s.id)),
  );
  refresh();
}

export async function applyDefaultStages(fd: FormData) {
  const supabase = await db();
  const teamId = str(fd, "team_id");
  await supabase
    .from("team_stages")
    .insert(DEFAULT_STAGES.map((title, i) => ({ team_id: teamId, title, sort_order: i })));
  refresh();
}

// ---------- Kadro ----------
export async function addMember(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const fullName = str(fd, "full_name");
  if (!fullName) return { error: "Ad soyad zorunludur." };
  const failed = fail(
    (
      await supabase.from("team_members").insert({
        team_id: str(fd, "team_id"),
        full_name: fullName,
        role: str(fd, "role") || "Üye",
        linkedin_url: opt(fd, "linkedin_url"),
        sort_order: int(fd, "sort_order"),
      })
    ).error,
  );
  if (failed) return failed;
  updateTag(TAGS.teams);
  return { ok: true };
}

export async function deleteMember(fd: FormData) {
  const supabase = await db();
  await supabase.from("team_members").delete().eq("id", str(fd, "id"));
  updateTag(TAGS.teams);
}

// ---------- Erişim (durum takibini kimler görebilir) ----------
export async function grantAccess(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const userId = str(fd, "user_id");
  if (!userId) return { error: "Bir kullanıcı seçin." };
  const failed = fail(
    (
      await supabase.from("team_access").upsert({
        team_id: str(fd, "team_id"),
        user_id: userId,
        is_captain: bool(fd, "is_captain"),
      })
    ).error,
  );
  if (failed) return failed;
  refresh();
  return { ok: true };
}

export async function revokeAccess(fd: FormData) {
  const supabase = await db();
  await supabase.from("team_access").delete().eq("team_id", str(fd, "team_id")).eq("user_id", str(fd, "user_id"));
  refresh();
}

export async function toggleCaptain(fd: FormData) {
  const supabase = await db();
  await supabase
    .from("team_access")
    .update({ is_captain: str(fd, "value") === "true" })
    .eq("team_id", str(fd, "team_id"))
    .eq("user_id", str(fd, "user_id"));
  refresh();
}

// =====================================================================
// Kullanıcılar
// =====================================================================
export async function setUserRole(fd: FormData) {
  const me = await assertAdmin();
  const userId = str(fd, "user_id");
  const role = str(fd, "role") as UserRole;
  if (userId === me.id || (role !== "admin" && role !== "member")) return; // kendi yetkini düşüremezsin
  const supabase = await createSupabaseServerClient();
  await supabase.from("profiles").update({ role }).eq("id", userId);
  refresh();
}

// =====================================================================
// Yönetim ekibi
// =====================================================================
export async function saveBoardMember(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = str(fd, "id");
  const row = {
    full_name: str(fd, "full_name"),
    title: str(fd, "title"),
    photo_url: opt(fd, "photo_url"),
    linkedin_url: opt(fd, "linkedin_url"),
    sort_order: int(fd, "sort_order"),
  };
  if (!row.full_name || !row.title) return { error: "Ad soyad ve görev zorunludur." };
  const { error } = id
    ? await supabase.from("board_members").update(row).eq("id", id)
    : await supabase.from("board_members").insert(row);
  const failed = fail(error);
  if (failed) return failed;
  updateTag(TAGS.board);
  return { ok: true, message: "Kaydedildi" };
}

export async function deleteBoardMember(fd: FormData) {
  const supabase = await db();
  await supabase.from("board_members").delete().eq("id", str(fd, "id"));
  updateTag(TAGS.board);
}

// =====================================================================
// Rakamlarla HSD
// =====================================================================
export async function saveStat(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const supabase = await db();
  const id = str(fd, "id");
  const row = {
    label: str(fd, "label"),
    value: int(fd, "value"),
    suffix: str(fd, "suffix"),
    sort_order: int(fd, "sort_order"),
  };
  if (!row.label) return { error: "Başlık zorunludur." };
  const { error } = id
    ? await supabase.from("site_stats").update(row).eq("id", id)
    : await supabase.from("site_stats").insert(row);
  const failed = fail(error);
  if (failed) return failed;
  updateTag(TAGS.stats);
  return { ok: true, message: "Kaydedildi" };
}

export async function deleteStat(fd: FormData) {
  const supabase = await db();
  await supabase.from("site_stats").delete().eq("id", str(fd, "id"));
  updateTag(TAGS.stats);
}
