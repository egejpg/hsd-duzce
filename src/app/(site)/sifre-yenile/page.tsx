import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard";
import { NewPasswordForm } from "@/components/auth/NewPasswordForm";

export const metadata: Metadata = { title: "Şifre Yenile", robots: { index: false } };

export default function NewPasswordPage() {
  return (
    <AuthCard title="Yeni şifre belirle" description="Hesabın için yeni bir şifre oluştur.">
      <NewPasswordForm />
    </AuthCard>
  );
}
