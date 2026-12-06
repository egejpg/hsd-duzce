import { LogIn } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { UserMenu } from "./UserMenu";

export function LoginLink() {
  return (
    <Link
      href="/giris"
      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
    >
      <LogIn className="h-4 w-4" />
      Giriş
    </Link>
  );
}

/** Oturuma göre "Giriş" ya da kullanıcı menüsü. <Suspense> içinde render edilir. */
export async function AuthButton() {
  const user = await getCurrentUser();
  if (!user) return <LoginLink />;
  return <UserMenu name={user.full_name || user.email || "Üye"} email={user.email} isAdmin={user.role === "admin"} />;
}
