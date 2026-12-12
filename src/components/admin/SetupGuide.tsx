import { Database } from "lucide-react";

/** Supabase bağlanmadıysa admin panelinde gösterilir */
export function SetupGuide() {
  const steps = [
    <>supabase.com&apos;da ücretsiz bir proje oluşturun.</>,
    <>
      <b>SQL Editor</b>&apos;de sırasıyla <code>supabase/migrations/0001_init.sql</code> ve <code>supabase/seed.sql</code>{" "}
      dosyalarını çalıştırın.
    </>,
    <>
      <b>Project Settings → API</b> sayfasındaki URL ve publishable key değerlerini <code>.env.local</code> dosyasına
      yazın (örnek: <code>.env.example</code>).
    </>,
    <>Sunucuyu yeniden başlatın, siteden kayıt olun.</>,
    <>
      SQL Editor&apos;de kendinizi admin yapın:{" "}
      <code>update profiles set role = &apos;admin&apos; where email = &apos;siz@ornek.com&apos;;</code>
    </>,
  ];
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-line bg-card p-8">
      <span className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-page text-brand">
        <Database className="h-5 w-5" />
      </span>
      <h1 className="mt-5 text-2xl font-bold text-ink">Supabase bağlantısı gerekiyor</h1>
      <p className="mt-2 text-sm text-muted">
        Yönetim paneli veritabanı ile çalışır. Şu an site örnek verilerle demo modunda. Kurulum için:
      </p>
      <ol className="mt-6 space-y-3">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-3 text-sm text-ink-soft [&_code]:rounded [&_code]:bg-surface [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-xs [&_code]:text-ink">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded bg-brand font-mono text-xs font-semibold text-white">
              {i + 1}
            </span>
            <span className="pt-0.5">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
