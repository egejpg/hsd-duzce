import { LogIn } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { UserMenu } from "./UserMenu";

export function LoginLink() {
  return (
    <Link
      href="/giris"
      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-card px-3.5 text-sm font-medium text-ink transition hover:border-ink/40"
    >
      <LogIn className="h-3.5 w-3.5 text-brand" />
      Giriş
    </Link>
  );
}

/** Oturuma göre "Giriş" ya da kullanıcı menüsü. <Suspense> içinde render edilir. */
export async function AuthButton() {
  const user = await getCurrentUser();
  if (!user) return <LoginLink />;
  return <UserMenu name={user.full_name || user.email || "Üye"} email={user.email} role={user.role} />;
}
