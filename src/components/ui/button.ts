import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "dark" | "white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark shadow-[0_8px_20px_-8px_rgb(181_44_54/0.6)]",
  outline: "border border-line bg-white text-ink hover:border-brand hover:text-brand",
  ghost: "text-ink-soft hover:bg-surface hover:text-ink",
  dark: "bg-ink text-white hover:bg-ink-soft",
  white: "bg-white text-brand hover:bg-brand-50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-[15px]",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}
