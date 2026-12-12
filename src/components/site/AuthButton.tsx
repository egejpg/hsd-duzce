import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { UserMenu } from "./UserMenu";

export function LoginLink() {
  return (
    <Link
      href="/giris"
      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-dark"
    >
      Giriş
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  );
}

/** Oturuma göre "Giriş" ya da kullanıcı menüsü. <Suspense> içinde render edilir. */
export async function AuthButton() {
  const user = await getCurrentUser();
  if (!user) return <LoginLink />;
  return <UserMenu name={user.full_name || user.email || "Üye"} email={user.email} role={user.role} />;
}
