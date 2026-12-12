import Image from "next/image";
import { cn, dateParts } from "@/lib/utils";

/** Etkinlik detay sayfası poster kartı (hsdturkiye.com detay kapağıyla uyumlu) */
export function EventCover({
  title,
  coverUrl,
  startsAt,
  category,
  className,
  sizes = "(min-width: 1024px) 1024px, 100vw",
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
    <div className={cn("relative aspect-[16/9] overflow-hidden rounded-3xl border border-line bg-card shadow-card", className)}>
      {coverUrl ? (
        <Image src={coverUrl} alt={title} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-surface/50 p-10">
          <Image src="/logo.svg" alt="HSD" width={280} height={84} className="h-20 w-auto dark:hidden" />
          <Image src="/logo-white.svg" alt="HSD" width={280} height={84} className="hidden h-20 w-auto dark:block" />
        </div>
      )}
      <span className="absolute left-4 top-4 rounded-full border border-line bg-card px-3.5 py-1 text-xs font-semibold text-brand shadow-xs">
        {category}
      </span>
      <div className="absolute bottom-4 left-4 rounded-2xl border border-line bg-card px-3.5 py-2 text-center shadow-card">
        <span className="block text-xl font-bold leading-none text-ink">{day}</span>
        <span className="mt-0.5 block text-[11px] font-semibold uppercase text-brand">{month}</span>
      </div>
    </div>
  );
}
