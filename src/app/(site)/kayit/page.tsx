import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Kayıt Ol", robots: { index: false } };

export default function RegisterPage() {
  return (
    <AuthCard
      title="Hesap oluştur"
      description="Hesabını oluşturduktan sonra bir yönetici seni takımına ekleyecek ve takımının sürecini takip edebileceksin."
    >
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthCard>
  );
}
