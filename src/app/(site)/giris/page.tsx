import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Giriş Yap", robots: { index: false } };

export default function LoginPage() {
  return (
    <AuthCard title="Tekrar hoş geldin" description="Teknofest durum takibi ve yönetim paneli için giriş yap.">
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
