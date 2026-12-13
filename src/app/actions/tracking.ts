"use server";

import { refresh, updateTag } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { TAGS } from "@/lib/data/public";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { StageStatus } from "@/lib/types";

export type ActionState = { ok?: boolean; error?: string; message?: string };

const STATUSES: StageStatus[] = ["not_started", "in_progress", "passed", "failed"];

/** Takım kaptanı veya admin bir aşamanın durumunu/notunu günceller. */
export async function updateStage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Oturumunuz sona ermiş, lütfen tekrar giriş yapın." };

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as StageStatus;
  const note = String(formData.get("note") ?? "").trim() || null;
  const dueDate = String(formData.get("due_date") ?? "") || null;
  if (!id || !STATUSES.includes(status)) return { error: "Geçersiz istek." };

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("team_stages")
    .update({ status, note, due_date: dueDate })
    .eq("id", id)
    .select("id");

  if (error) return { error: error.message };
  if (!data?.length) return { error: "Bu aşamayı düzenleme yetkiniz yok." };

  refresh();
  return { ok: true, message: "Kaydedildi" };
}

/** Takım kaptanı veya admin takımın danışmanını ve proje açıklamasını günceller. */
export async function updateTeamDetails(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Oturumunuz sona ermiş, lütfen tekrar giriş yapın." };

  const teamId = String(formData.get("team_id") ?? "").trim();
  const advisor = String(formData.get("advisor") ?? "").trim() || null;
  const summary = String(formData.get("summary") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (!teamId) return { error: "Geçersiz takım." };

  const supabase = await createSupabaseServerClient();

  if (user.role === "admin") {
    const { error } = await supabase.from("teams").update({ advisor, summary, description }).eq("id", teamId);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.rpc("update_team_details", {
      p_team: teamId,
      p_advisor: advisor ?? "",
      p_summary: summary,
      p_description: description,
    });
    if (error) return { error: error.message };
  }

  updateTag(TAGS.teams);
  return { ok: true, message: "Takım bilgileri güncellendi." };
}
