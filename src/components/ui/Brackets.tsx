import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * HSD logosundaki < > kod parantezlerini seçim / odak işareti olarak kullanır.
 * Süs değil, aktif veya odaklanmış öğeyi belirten sözdizimi işaretidir.
 */
export function Brackets({
  children,
  active = true,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-baseline gap-1", className)}>
      <span
        aria-hidden
        className={cn(
          "font-mono font-semibold text-brand transition-opacity duration-150",
          active ? "opacity-100" : "opacity-0",
        )}
      >
        &lt;
      </span>
      <span>{children}</span>
      <span
        aria-hidden
        className={cn(
          "font-mono font-semibold text-brand transition-opacity duration-150",
          active ? "opacity-100" : "opacity-0",
        )}
      >
        &gt;
      </span>
    </span>
  );
}
