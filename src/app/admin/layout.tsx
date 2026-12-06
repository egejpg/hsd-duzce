import { Loader2 } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminSidebar, AdminSidebarWithPath } from "@/components/admin/AdminSidebar";
import { SetupGuide } from "@/components/admin/SetupGuide";
import { requireAdminPage } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: { default: "Yönetim Paneli", template: "%s | HSD Yönetim" },
  robots: { index: false },
};

// Panel tamamen oturuma bağlı: anlık gezinme doğrulamasından çıkar.
export const instant = false;

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen flex-col bg-surface lg:flex-row">
      <Suspense fallback={<AdminSidebar pathname={null} />}>
        <AdminSidebarWithPath />
      </Suspense>
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <Suspense
            fallback={
              <div className="grid h-64 place-items-center text-muted">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            }
          >
            <AdminGate>{children}</AdminGate>
          </Suspense>
        </div>
      </main>
    </div>
  );
}

async function AdminGate({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) return <SetupGuide />;
  await requireAdminPage();
  return <>{children}</>;
}
