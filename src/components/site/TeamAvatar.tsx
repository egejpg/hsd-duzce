import Image from "next/image";
import { cn } from "@/lib/utils";

export function teamInitials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => (/^\d/.test(w) ? w : w[0]))
    .join("")
    .slice(0, 3)
    .toLocaleUpperCase("tr-TR");
}

/** Takım logosu; yoksa baş harfler */
export function TeamAvatar({
  name,
  logoUrl,
  className,
}: {
  name: string;
  logoUrl: string | null;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-surface text-sm font-bold text-brand",
        className,
      )}
    >
      {logoUrl ? <Image src={logoUrl} alt={name} fill sizes="80px" className="object-contain p-1.5" /> : teamInitials(name)}
    </div>
  );
}

/** Takım fotoğrafı; yoksa HSD markalı temiz kapak */
export function TeamPhoto({
  name,
  photoUrl,
  className,
  imgClassName,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
}: {
  name: string;
  photoUrl: string | null;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden bg-surface", className)}>
      {photoUrl ? (
        <Image
          src={photoUrl}
          alt={`${name} takım fotoğrafı`}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imgClassName)}
        />
      ) : (
        <div className={cn("flex h-full w-full flex-col items-center justify-center gap-2 bg-card p-6", imgClassName)}>
          <Image src="/logo-mark.svg" alt="HSD" width={120} height={26} className="h-7 w-auto opacity-90 dark:hidden" />
          <Image src="/logo-mark-white.svg" alt="HSD" width={120} height={26} className="hidden h-7 w-auto opacity-90 dark:block" />
          <span className="rounded-md bg-surface px-2.5 py-0.5 font-mono text-xs font-semibold text-ink-soft">
            {teamInitials(name)}
          </span>
        </div>
      )}
    </div>
  );
}
