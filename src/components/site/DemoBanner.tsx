import { Info } from "lucide-react";

export function DemoBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-warning/25 bg-warning-light px-4 py-3 text-sm text-warning">
      <Info className="mt-0.5 h-4 w-4 shrink-0" />
      <p>
        {children ?? (
          <>
            <strong>Demo modu:</strong> Supabase henüz bağlanmadığı için örnek veriler gösteriliyor. Bağlandığında bu
            alan yalnızca takım üyeleri ve yetkililere açık olacak.
          </>
        )}
      </p>
    </div>
  );
}
