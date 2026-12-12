"use server";

import { updateTag } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { TAGS } from "@/lib/data/public";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Kadro işlemleri — takım kaptanları ve adminler kullanır.
 * Yetki kontrolü veritabanında: RPC'ler (add/link/unlink_team_member) ve RLS.
 * Kadro herkese açık listelendiği için her değişiklik "teams" önbelleğini yeniler.
 */

export type RosterState = { ok?: boolean; error?: string; message?: string };

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

async function db() {
  if (!isSupabaseConfigured) throw new Error("Supabase henüz bağlanmadı (demo modu).");
  const user = await getCurrentUser();
  if (!user) throw new Error("Oturumunuz sona ermiş, lütfen tekrar giriş yapın.");
  return { supabase: await createSupabaseServerClient(), user };
}

function statusMessage(status: string, email: string) {
  if (status === "linked") return "Üye eklendi ve kullanıcı hesabına bağlandı.";
  if (status === "invited")
    return `Üye eklendi. ${email} henüz kayıtlı değil; bu adresle kayıt olup e-postasını doğruladığında hesabı otomatik bağlanacak.`;
  return "Üye eklendi.";
}

export async function addRosterMember(_prev: RosterState, fd: FormData): Promise<RosterState> {
  try {
    const { supabase, user } = await db();
    const email = str(fd, "email") || str(fd, "account_email");
    const fullName = str(fd, "full_name");
    if (!fullName && !email) return { error: "Ad soyad veya kullanıcı e-postası girin." };

    const { data, error } = await supabase.rpc("add_team_member", {
      p_team: str(fd, "team_id"),
      p_full_name: fullName,
      p_role: str(fd, "role") || null,
      p_linkedin: str(fd, "linkedin_url") || null,
      p_email: email || null,
    });
    if (error) return { error: error.message };

    const result = data as { id: string; status: string };
    if (user.role === "admin" && fd.get("is_captain") === "on") {
      await supabase.from("team_members").update({ is_captain: true }).eq("id", result.id);
    }

    updateTag(TAGS.teams);
    return { ok: true, message: statusMessage(result.status, email) };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export async function linkRosterMember(_prev: RosterState, fd: FormData): Promise<RosterState> {
  try {
    const { supabase } = await db();
    const email = str(fd, "email") || str(fd, "account_email");
    if (!email) return { error: "E-posta girin." };
    const { data, error } = await supabase.rpc("link_team_member", {
      p_member: str(fd, "member_id"),
      p_email: email,
    });
    if (error) return { error: error.message };

    updateTag(TAGS.teams);
    return {
      ok: true,
      message:
        data === "linked"
          ? "Kullanıcı hesabı bağlandı."
          : `${email} henüz kayıtlı değil; kayıt olup doğruladığında otomatik bağlanacak.`,
    };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export async function unlinkRosterMember(fd: FormData) {
  const { supabase } = await db();
  const { error } = await supabase.rpc("unlink_team_member", { p_member: str(fd, "member_id") });
  if (error) throw new Error(error.message);
  updateTag(TAGS.teams);
}

export async function updateRosterMember(_prev: RosterState, fd: FormData): Promise<RosterState> {
  try {
    const { supabase } = await db();
    const isLinked = fd.get("is_linked") === "true";
    const fullName = str(fd, "full_name");
    if (!isLinked && !fullName) return { error: "Ad soyad zorunludur." };

    const patch: { full_name?: string; role: string; linkedin_url: string | null } = {
      role: str(fd, "role") || "Üye",
      linkedin_url: str(fd, "linkedin_url") || null,
    };
    if (!isLinked) patch.full_name = fullName;

    const { data, error } = await supabase
      .from("team_members")
      .update(patch)
      .eq("id", str(fd, "member_id"))
      .select("id");
    if (error) return { error: error.message };
    if (!data?.length) return { error: "Bu üyeyi düzenleme yetkiniz yok." };

    updateTag(TAGS.teams);
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export async function removeRosterMember(fd: FormData) {
  const { supabase } = await db();
  const { data, error } = await supabase
    .from("team_members")
    .delete()
    .eq("id", str(fd, "member_id"))
    .select("id");
  if (error) throw new Error(error.message);
  if (!data?.length) throw new Error("Bu üyeyi çıkarma yetkiniz yok (kaptanları yalnızca yöneticiler çıkarabilir).");
  updateTag(TAGS.teams);
}
