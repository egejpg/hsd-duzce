import Image from "next/image";
import { cn, dateParts } from "@/lib/utils";
import { BrandChevrons } from "./BrandChevrons";

/** Etkinlik detay sayfası kapağı; görsel yoksa teknik ızgara + tarih kapağı üretir. */
export function EventCover({
  title,
  coverUrl,
  startsAt,
  category,
  className,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
}: {
  title: string;
  coverUrl: string | null;
  startsAt: string;
  category: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const { day, month } = dateParts(startsAt);
  return (
    <div className={cn("relative aspect-[16/9] overflow-hidden border border-line bg-surface", className)}>
      {coverUrl ? (
        <Image src={coverUrl} alt={title} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <>
          <div className="bg-blueprint absolute inset-0 opacity-60" />
          <BrandChevrons className="absolute left-1/2 top-1/2 w-2/3 -translate-x-1/2 -translate-y-1/2 text-ink/[0.04]" />
        </>
      )}
      <span className="absolute left-4 top-4 rounded border border-line bg-card/95 px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-brand">
        {category}
      </span>
      <div className="absolute bottom-4 left-4 rounded-lg border border-line bg-card px-3 py-1.5 text-center font-mono">
        <span className="block text-xl font-semibold leading-none text-ink">{day}</span>
        <span className="mt-0.5 block text-[11px] font-medium uppercase text-brand">{month}</span>
      </div>
    </div>
  );
}
