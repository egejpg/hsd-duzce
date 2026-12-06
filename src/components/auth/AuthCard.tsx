import type { ReactNode } from "react";
import { DemoBanner } from "@/components/site/DemoBanner";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function AuthCard({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-md flex-col justify-center px-5 py-16">
        <div className="rounded-2xl border border-line bg-white p-8 sm:p-10">
          <h1 className="text-2xl font-bold tracking-tight text-ink">{title}</h1>
          <p className="mt-2 text-sm text-muted">{description}</p>
          {!isSupabaseConfigured && (
            <div className="mt-6">
              <DemoBanner>
                <strong>Demo modu:</strong> Giriş ve kayıt, Supabase bağlantısı yapıldıktan sonra çalışır (README&apos;deki
                adımlara bakın).
              </DemoBanner>
            </div>
          )}
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </section>
  );
}
