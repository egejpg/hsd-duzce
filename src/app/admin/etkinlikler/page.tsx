import { Eye, EyeOff, Pencil, Plus, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { deleteEvent, toggleEventFlag } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { AdminPageHeader } from "@/components/admin/fields";
import { buttonStyles } from "@/components/ui/button";
import { adminGetEvents } from "@/lib/data/admin";
import { cn, formatDate, formatTime } from "@/lib/utils";

export default async function AdminEventsPage() {
  const events = await adminGetEvents();
  return (
    <>
      <AdminPageHeader
        title="Etkinlikler"
        description="Etkinlik ekle, düzenle ve ana sayfada öne çıkanları seç."
        action={
          <Link href="/admin/etkinlikler/yeni" className={buttonStyles()}>
            <Plus className="h-4 w-4" /> Yeni etkinlik
          </Link>
        }
      />
      <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Etkinlik</th>
                <th className="px-5 py-3 font-semibold">Tarih</th>
                <th className="px-5 py-3 font-semibold">Durum</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {events.map((e) => (
                <tr key={e.id} className="hover:bg-surface/50">
                  <td className="px-5 py-4">
                    <Link href={`/admin/etkinlikler/${e.id}`} className="font-medium text-ink hover:text-brand">
                      {e.title}
                    </Link>
                    <p className="text-xs text-muted">{e.category}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-ink-soft">
                    {formatDate(e.starts_at)}
                    <span className="block text-xs text-muted">{formatTime(e.starts_at)}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-xs font-semibold",
                          e.is_published ? "bg-success-light text-success" : "bg-surface text-muted",
                        )}
                      >
                        {e.is_published ? "Yayında" : "Taslak"}
                      </span>
                      {e.is_featured && (
                        <span className="rounded-full bg-brand-light px-2 py-0.5 text-xs font-semibold text-brand">Öne çıkan</span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      <ActionButton
                        action={toggleEventFlag}
                        fields={{ id: e.id, field: "is_featured", value: String(!e.is_featured) }}
                        title={e.is_featured ? "Öne çıkarmayı kaldır" : "Öne çıkar"}
                        className={e.is_featured ? "text-brand hover:bg-brand-50" : "text-muted hover:bg-surface"}
                      >
                        <Star className={cn("h-4 w-4", e.is_featured && "fill-current")} />
                      </ActionButton>
                      <ActionButton
                        action={toggleEventFlag}
                        fields={{ id: e.id, field: "is_published", value: String(!e.is_published) }}
                        title={e.is_published ? "Yayından kaldır" : "Yayınla"}
                        className="text-muted hover:bg-surface"
                      >
                        {e.is_published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </ActionButton>
                      <Link
                        href={`/admin/etkinlikler/${e.id}`}
                        className="inline-flex items-center rounded-lg px-2.5 py-1.5 text-muted hover:bg-surface hover:text-ink"
                        title="Düzenle"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <ActionButton
                        action={deleteEvent}
                        fields={{ id: e.id }}
                        confirmText={`"${e.title}" silinsin mi?`}
                        title="Sil"
                        className="text-muted hover:bg-brand-50 hover:text-brand"
                      >
                        <Trash2 className="h-4 w-4" />
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              ))}
              {!events.length && (
                <tr>
                  <td colSpan={4} className="px-5 py-10 text-center text-muted">
                    Henüz etkinlik yok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
