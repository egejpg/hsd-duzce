import { Trash2 } from "lucide-react";
import { deleteStat, saveStat } from "@/app/admin/actions";
import { AdminForm } from "@/components/admin/AdminForm";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { AdminPageHeader, Card, Field } from "@/components/admin/fields";
import { adminGetStats } from "@/lib/data/admin";
import type { SiteStat } from "@/lib/types";

function StatFields({ s, order }: { s?: SiteStat; order: number }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_120px_90px_90px]">
      {s && <input type="hidden" name="id" value={s.id} />}
      <Field label="Başlık" name="label" required defaultValue={s?.label} placeholder="Aktif Üye" />
      <Field label="Değer" name="value" type="number" min={0} defaultValue={s?.value ?? 0} />
      <Field label="Ek" name="suffix" defaultValue={s?.suffix ?? "+"} placeholder="+" />
      <Field label="Sıra" name="sort_order" type="number" defaultValue={s?.sort_order ?? order} />
    </div>
  );
}

export default async function AdminStatsPage() {
  const stats = await adminGetStats();
  return (
    <>
      <AdminPageHeader title="Rakamlarla HSD" description="Ana sayfa ve “Bizi Tanıyın” sayfasındaki sayaçlar." />
      <div className="space-y-4">
        {stats.map((s) => (
          <Card key={s.id}>
            <div className="flex gap-3">
              <AdminForm action={saveStat} compact className="flex-1">
                <StatFields s={s} order={s.sort_order} />
              </AdminForm>
              <div className="pt-7">
                <ActionButton
                  action={deleteStat}
                  fields={{ id: s.id }}
                  confirmText={`"${s.label}" silinsin mi?`}
                  title="Sil"
                  className="text-muted hover:bg-brand-50 hover:text-brand"
                >
                  <Trash2 className="h-4 w-4" />
                </ActionButton>
              </div>
            </div>
          </Card>
        ))}
        <Card title="Yeni sayaç ekle">
          <AdminForm action={saveStat} submitLabel="Ekle" compact>
            <StatFields order={stats.length} />
          </AdminForm>
        </Card>
      </div>
    </>
  );
}
