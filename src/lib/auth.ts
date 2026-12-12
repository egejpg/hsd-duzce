import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { UserRole } from "@/lib/types";

export type CurrentUser = {
  id: string;
  email: string | null;
  full_name: string;
  role: UserRole;
};

/** Oturumdaki kullanıcı (istek başına bir kez okunur). Mutlaka <Suspense> içinde çağırın. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  if (!isSupabaseConfigured) return null;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email, role")
    .eq("id", claims.sub)
    .maybeSingle();

  return {
    id: claims.sub,
    email: (claims.email as string | undefined) ?? profile?.email ?? null,
    full_name: profile?.full_name ?? "",
    role: (profile?.role as UserRole | undefined) ?? "member",
  };
});

/** Core team ve adminler tüm takımların durum takibini görür. */
export function seesAllTeams(user: Pick<CurrentUser, "role"> | null) {
  return user?.role === "admin" || user?.role === "core";
}

/** Sayfalarda: admin değilse yönlendirir. */
export async function requireAdminPage(next = "/admin") {
  const user = await getCurrentUser();
  if (!user) redirect(`/giris?next=${encodeURIComponent(next)}`);
  if (user.role !== "admin") redirect("/teknofest/takip?yetki=yok");
  return user;
}

/** Server Action'larda: admin değilse hata fırlatır. RLS zaten ikinci kilit. */
export async function assertAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") throw new Error("Bu işlem için yetkiniz yok.");
  return user;
}
