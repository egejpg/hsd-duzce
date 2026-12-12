import type { ReactNode } from "react";
import { DemoBanner } from "@/components/site/DemoBanner";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function AuthCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="bg-blueprint pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_70%)]"
      />
      <div className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-md flex-col justify-center px-5 py-16">
        <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-card">
          <div className="border-b border-line bg-surface/45 px-7 py-2.5 font-mono text-xs uppercase tracking-wider text-muted">
            &lt;AUTH/&gt; HSD Düzce
          </div>
          <div className="p-7 sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
            <p className="mt-1.5 text-sm text-muted">{description}</p>
            {!isSupabaseConfigured && (
              <div className="mt-5">
                <DemoBanner>
                  <strong>Demo modu:</strong> Giriş ve kayıt, Supabase bağlantısı yapıldıktan sonra çalışır
                  (README&apos;deki adımlara bakın).
                </DemoBanner>
              </div>
            )}
            <div className="mt-6">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
