import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "dark" | "white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-xs hover:bg-brand-dark",
  outline: "border border-line bg-card text-ink shadow-xs hover:border-brand hover:text-brand",
  ghost: "text-ink-soft hover:bg-surface hover:text-ink",
  dark: "bg-night text-white shadow-xs hover:bg-night-soft dark:border dark:border-line",
  white: "bg-white text-brand shadow-xs hover:bg-slate-50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-sm",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}
