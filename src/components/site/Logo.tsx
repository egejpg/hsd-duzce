import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** <HSD> işareti + "Düzce" yazısı. Logo dosyaları: public/logo*.svg */
export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)} aria-label="HSD Düzce ana sayfa">
      {inverted ? (
        <Image src="/logo-mark-white.svg" alt="HSD" width={118} height={24} priority className="h-6 w-auto" />
      ) : (
        <>
          <Image src="/logo-mark.svg" alt="HSD" width={118} height={24} priority className="h-6 w-auto dark:hidden" />
          <Image src="/logo-mark-white.svg" alt="HSD" width={118} height={24} priority className="hidden h-6 w-auto dark:block" />
        </>
      )}
      <span className={cn("h-7 w-px", inverted ? "bg-white/25" : "bg-line")} />
      <span className="flex flex-col leading-none">
        <span className={cn("text-[15px] font-semibold tracking-tight", inverted ? "text-white" : "text-ink")}>
          Düzce
        </span>
        <span className={cn("mt-1 text-[10.5px]", inverted ? "text-white/60" : "text-muted")}>
          Huawei Student Developers
        </span>
      </span>
    </Link>
  );
}
