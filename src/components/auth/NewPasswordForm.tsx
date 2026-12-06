"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { translateAuthError } from "@/lib/auth-errors";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { FormMessage, SubmitButton } from "./SubmitButton";

export function NewPasswordForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (password !== String(form.get("password2"))) return setError("Şifreler eşleşmiyor.");
    setPending(true);
    const { error } = await createSupabaseBrowserClient().auth.updateUser({ password });
    setPending(false);
    if (error) return setError(translateAuthError(error.message));
    router.replace("/teknofest/takip");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label" htmlFor="password">
          Yeni şifre
        </label>
        <input id="password" name="password" type="password" minLength={6} required autoComplete="new-password" className="input" />
      </div>
      <div>
        <label className="label" htmlFor="password2">
          Yeni şifre (tekrar)
        </label>
        <input id="password2" name="password2" type="password" minLength={6} required autoComplete="new-password" className="input" />
      </div>
      {error && <FormMessage type="error">{error}</FormMessage>}
      <SubmitButton pending={pending}>Şifreyi güncelle</SubmitButton>
    </form>
  );
}
