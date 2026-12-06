"use client";

import { MailCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { safeNext, translateAuthError } from "@/lib/auth-errors";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { FormMessage, SubmitButton } from "./SubmitButton";

export function RegisterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isSupabaseConfigured) return setError("Supabase henüz bağlanmadı.");
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (password !== String(form.get("password2"))) return setError("Şifreler eşleşmiyor.");
    const email = String(form.get("email"));

    setPending(true);
    setError(null);
    const { data, error } = await createSupabaseBrowserClient().auth.signUp({
      email,
      password,
      options: {
        data: { full_name: String(form.get("full_name")).trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    setPending(false);
    if (error) return setError(translateAuthError(error.message));
    if (data.session) {
      router.replace(next);
      router.refresh();
    } else {
      setSentTo(email);
    }
  }

  if (sentTo) {
    return (
      <div className="text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-success-light text-success">
          <MailCheck className="h-6 w-6" />
        </span>
        <p className="mt-4 font-semibold text-ink">E-postanı kontrol et</p>
        <p className="mt-1 text-sm text-muted">
          <strong>{sentTo}</strong> adresine bir doğrulama bağlantısı gönderdik. Bağlantıya tıkladıktan sonra giriş
          yapabilirsin.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label" htmlFor="full_name">
          Ad Soyad
        </label>
        <input id="full_name" name="full_name" required autoComplete="name" className="input" />
      </div>
      <div>
        <label className="label" htmlFor="email">
          E-posta
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className="input" placeholder="ornek@ogr.duzce.edu.tr" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="password">
            Şifre
          </label>
          <input id="password" name="password" type="password" minLength={6} required autoComplete="new-password" className="input" />
        </div>
        <div>
          <label className="label" htmlFor="password2">
            Şifre (tekrar)
          </label>
          <input id="password2" name="password2" type="password" minLength={6} required autoComplete="new-password" className="input" />
        </div>
      </div>
      {error && <FormMessage type="error">{error}</FormMessage>}
      <SubmitButton pending={pending}>Hesap oluştur</SubmitButton>
      <p className="text-center text-sm text-muted">
        Zaten hesabın var mı?{" "}
        <Link href={`/giris?next=${encodeURIComponent(next)}`} className="font-semibold text-brand hover:underline">
          Giriş yap
        </Link>
      </p>
    </form>
  );
}
