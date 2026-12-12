"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { TAGS } from "@/lib/data/public";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/");
}

export type ProfileActionState = { ok?: boolean; error?: string; message?: string };

/** Kullanıcı kendi adını günceller; bağlı olduğu takım kadrolarına da otomatik yansır. */
export async function updateOwnName(_prev: ProfileActionState, fd: FormData): Promise<ProfileActionState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Oturumunuz sona ermiş." };
  const fullName = String(fd.get("full_name") ?? "").trim();
  if (fullName.length < 2) return { error: "Lütfen geçerli bir ad soyad girin." };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("profiles").update({ full_name: fullName }).eq("id", user.id);
  if (error) return { error: error.message };

  updateTag(TAGS.teams);
  return { ok: true, message: "Adınız güncellendi." };
}
