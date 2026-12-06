import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative flex flex-1 items-center overflow-hidden">
        <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="relative mx-auto max-w-xl px-5 py-28 text-center">
          <p className="text-8xl font-extrabold tracking-tight text-brand">404</p>
          <h1 className="mt-4 text-2xl font-bold text-ink">Aradığın sayfa bulunamadı</h1>
          <p className="mt-2 text-muted">Sayfa taşınmış ya da kaldırılmış olabilir.</p>
          <Link href="/" className={buttonStyles({ size: "lg", className: "mt-8" })}>
            Ana sayfaya dön
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
