import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui/button";

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button type="submit" disabled={pending} className={buttonStyles({ size: "lg", className: "w-full" })}>
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

export function FormMessage({ type, children }: { type: "error" | "success"; children: ReactNode }) {
  return (
    <p
      className={
        type === "error"
          ? "rounded-xl bg-brand-50 px-3.5 py-2.5 text-sm text-brand"
          : "rounded-xl bg-success-light px-3.5 py-2.5 text-sm text-success"
      }
    >
      {children}
    </p>
  );
}
