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

/** Takım logosu; yoksa mono baş harfler */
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
        "relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-card font-mono text-sm font-semibold text-ink-soft",
        className,
      )}
    >
      {logoUrl ? <Image src={logoUrl} alt={name} fill sizes="80px" className="object-contain p-1.5" /> : teamInitials(name)}
    </div>
  );
}

/** Takım fotoğrafı; yoksa teknik ızgara + mono kısaltma */
export function TeamPhoto({
  name,
  photoUrl,
  className,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
}: {
  name: string;
  photoUrl: string | null;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden bg-surface", className)}>
      {photoUrl ? (
        <Image src={photoUrl} alt={`${name} takım fotoğrafı`} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="bg-blueprint absolute inset-0 grid place-items-center">
          <span className="font-mono text-3xl font-semibold tracking-tight text-ink/20">&lt;{teamInitials(name)}&gt;</span>
        </div>
      )}
    </div>
  );
}
