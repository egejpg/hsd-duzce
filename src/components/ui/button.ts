import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "dark" | "white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "border border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark",
  outline: "border border-line bg-card text-ink hover:border-ink/40 hover:bg-surface/60",
  ghost: "text-ink-soft hover:bg-surface hover:text-ink",
  dark: "border border-night bg-night text-white hover:bg-night-soft dark:border-line",
  white: "border border-line bg-white text-ink hover:border-brand hover:text-brand",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-sm",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}
