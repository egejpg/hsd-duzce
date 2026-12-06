import { BrandChevrons } from "./BrandChevrons";
import Image from "next/image";
import { cn, dateParts } from "@/lib/utils";

/** Etkinlik görseli; yoksa marka renklerinde otomatik kapak üretir. */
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
    <div className={cn("relative aspect-[16/9] overflow-hidden bg-surface", className)}>
      {coverUrl ? (
        <Image src={coverUrl} alt={title} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <>
          <div className="absolute inset-0 bg-surface" />
          <BrandChevrons className="absolute left-1/2 top-1/2 w-3/4 -translate-x-1/2 -translate-y-1/2 text-ink/[0.05]" />
        </>
      )}
      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand shadow-sm backdrop-blur">
        {category}
      </span>
      <div className="absolute bottom-4 left-4 flex flex-col items-center rounded-xl bg-white px-3 py-1.5 text-center shadow-md">
        <span className="text-xl font-bold leading-none text-ink">{day}</span>
        <span className="mt-0.5 text-[11px] font-semibold uppercase text-brand">{month}</span>
      </div>
    </div>
  );
}
