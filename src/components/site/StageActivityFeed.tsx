import { ArrowRight, History } from "lucide-react";
import Link from "next/link";
import type { StageUpdate } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/utils";
import { StatusBadge } from "./StatusBadge";

/** Aşama geçmişi / son hareketler akışı (takım sayfası ve genel takip panosu için). */
export function StageActivityFeed({
  items,
  showTeam = false,
  title = "Son hareketler",
}: {
  items: StageUpdate[];
  showTeam?: boolean;
  title?: string;
}) {
  if (!items.length) return null;

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-card shadow-card">
      <div className="flex items-center gap-2 border-b border-line bg-surface/40 px-5 py-3">
        <History className="h-3.5 w-3.5 text-brand" />
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">{title}</h3>
      </div>

      <ol className="divide-y divide-line px-5">
        {items.map((item) => {
          const statusChanged = item.old_status !== null && item.old_status !== item.new_status;
          const dueChanged = item.old_due_date !== item.new_due_date;
          return (
            <li key={item.id} className="py-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span>
                  <strong className="font-semibold text-ink">{item.actor_name || "Yetkili"}</strong>
                  {showTeam && item.teams && (
                    <>
                      {" · "}
                      <Link href={`/teknofest/${item.teams.slug}#takip`} className="font-semibold text-brand hover:underline">
                        {item.teams.name}
                      </Link>
                    </>
                  )}
                  {" · "}
                  <span className="font-medium text-ink-soft">{item.stage_title}</span>
                </span>
                <time dateTime={item.created_at} className="font-mono text-[11px]">
                  {formatDate(item.created_at, { day: "2-digit", month: "short" })} {formatTime(item.created_at)}
                </time>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                {statusChanged && item.old_status ? (
                  <>
                    <StatusBadge status={item.old_status} />
                    <ArrowRight className="h-3 w-3 text-muted" />
                    <StatusBadge status={item.new_status} />
                  </>
                ) : (
                  <StatusBadge status={item.new_status} />
                )}

                {dueChanged && item.new_due_date && (
                  <span className="rounded border border-line bg-page px-2 py-0.5 font-mono text-[11px] text-muted">
                    Son tarih: {formatDate(item.new_due_date)}
                  </span>
                )}
              </div>

              {item.note && (item.note_changed || statusChanged) && (
                <p className="mt-2 rounded-r-lg border-l-2 border-brand bg-page px-3 py-1.5 text-sm text-ink-soft">
                  {item.note}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
