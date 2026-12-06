"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { safeNext, translateAuthError } from "@/lib/auth-errors";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { FormMessage, SubmitButton } from "./SubmitButton";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(
    params.get("hata") === "dogrulama" ? "Doğrulama bağlantısı geçersiz ya da süresi dolmuş." : null,
  );
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [info, setInfo] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isSupabaseConfigured) return setError("Supabase henüz bağlanmadı.");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    setPending(true);
    setError(null);
    setInfo(null);
    const supabase = createSupabaseBrowserClient();

    if (mode === "reset") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/sifre-yenile`,
      });
      setPending(false);
      if (error) return setError(translateAuthError(error.message));
      return setInfo("Şifre sıfırlama bağlantısı e-posta adresine gönderildi.");
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password: String(form.get("password")) });
    if (error) {
      setPending(false);
      return setError(translateAuthError(error.message));
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label" htmlFor="email">
          E-posta
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className="input" placeholder="ornek@ogr.duzce.edu.tr" />
      </div>
      {mode === "login" && (
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="label mb-0" htmlFor="password">
              Şifre
            </label>
            <button type="button" onClick={() => setMode("reset")} className="text-xs font-medium text-brand hover:underline">
              Şifremi unuttum
            </button>
          </div>
          <input id="password" name="password" type="password" required autoComplete="current-password" className="input" />
        </div>
      )}
      {error && <FormMessage type="error">{error}</FormMessage>}
      {info && <FormMessage type="success">{info}</FormMessage>}
      <SubmitButton pending={pending}>{mode === "login" ? "Giriş yap" : "Sıfırlama bağlantısı gönder"}</SubmitButton>
      {mode === "reset" ? (
        <button type="button" onClick={() => setMode("login")} className="w-full text-center text-sm text-muted hover:text-ink">
          ← Girişe dön
        </button>
      ) : (
        <p className="text-center text-sm text-muted">
          Hesabın yok mu?{" "}
          <Link href={`/kayit?next=${encodeURIComponent(next)}`} className="font-semibold text-brand hover:underline">
            Kayıt ol
          </Link>
        </p>
      )}
    </form>
  );
}
