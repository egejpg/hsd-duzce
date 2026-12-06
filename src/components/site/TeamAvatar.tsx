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
        "relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-white text-base font-bold text-ink-soft",
        className,
      )}
    >
      {logoUrl ? <Image src={logoUrl} alt={name} fill sizes="80px" className="object-contain p-1.5" /> : teamInitials(name)}
    </div>
  );
}

/** Takım fotoğrafı; yoksa sade bir yer tutucu */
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
    <div className={cn("relative aspect-[4/3] overflow-hidden bg-surface", className)}>
      {photoUrl ? (
        <Image src={photoUrl} alt={`${name} takım fotoğrafı`} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <span className="text-5xl font-bold tracking-tight text-ink/10">{teamInitials(name)}</span>
        </div>
      )}
    </div>
  );
}
