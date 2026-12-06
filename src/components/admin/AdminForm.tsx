"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import { useActionState, useState, type ReactNode } from "react";
import type { ActionState } from "@/app/admin/actions";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

/** useActionState sarmalayıcı: hata/başarı mesajı + kaydet butonu */
export function AdminForm({
  action,
  children,
  submitLabel = "Kaydet",
  className,
  footerClassName,
  compact = false,
}: {
  action: Action;
  children: ReactNode;
  submitLabel?: string;
  className?: string;
  footerClassName?: string;
  compact?: boolean;
}) {
  const [showOk, setShowOk] = useState(false);
  const [state, formAction, pending] = useActionState(async (prev: ActionState, fd: FormData) => {
    const result = await action(prev, fd);
    if (result.ok) {
      setShowOk(true);
      setTimeout(() => setShowOk(false), 2500);
    }
    return result;
  }, {});

  return (
    <form action={formAction} className={className}>
      {children}
      <div className={cn("flex flex-wrap items-center justify-end gap-3", compact ? "mt-3" : "mt-6", footerClassName)}>
        {state.error && <p className="mr-auto text-sm text-brand">{state.error}</p>}
        {showOk && state.message && (
          <p className="mr-auto inline-flex items-center gap-1.5 text-sm text-success">
            <CheckCircle2 className="h-4 w-4" /> {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className={buttonStyles({ size: compact ? "sm" : "md" })}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
