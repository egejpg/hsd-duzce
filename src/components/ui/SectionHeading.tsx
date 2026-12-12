import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  index,
  className,
}: {
  children: ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <p className={cn("inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted", className)}>
      {index ? (
        <>
          <span className="font-semibold text-brand">{index}</span>
          <span aria-hidden className="text-line">
            /
          </span>
        </>
      ) : (
        <span aria-hidden className="font-semibold text-brand">
          &lt;&gt;
        </span>
      )}
      <span>{children}</span>
    </p>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h2>
        {description && <p className="mt-2.5 max-w-[65ch] text-[15px] leading-relaxed text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-page">
      <div
        aria-hidden
        className="bg-blueprint pointer-events-none absolute inset-0 opacity-45 [mask-image:linear-gradient(to_left,black_10%,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.1]">
          {title}
        </h1>
        {description && <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
        {children}
      </div>
    </section>
  );
}
