import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative flex flex-1 items-center overflow-hidden">
        <div
          aria-hidden
          className="bg-blueprint pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_70%)]"
        />
        <div className="relative mx-auto max-w-xl px-5 py-28 text-center">
          <p className="font-mono text-6xl font-semibold tracking-tight text-brand sm:text-7xl">&lt;404/&gt;</p>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-ink">Aradığın sayfa bulunamadı</h1>
          <p className="mt-2 text-sm text-muted">Sayfa taşınmış ya da kaldırılmış olabilir.</p>
          <Link href="/" className={buttonStyles({ size: "lg", className: "mt-7" })}>
            Ana sayfaya dön
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
