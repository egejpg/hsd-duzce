import { Trash2, UserPlus } from "lucide-react";
import { deleteBoardMember, saveBoardMember } from "@/app/admin/actions";
import { AdminForm } from "@/components/admin/AdminForm";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { AdminPageHeader, Card, Field } from "@/components/admin/fields";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { adminGetBoard } from "@/lib/data/admin";
import type { BoardMember } from "@/lib/types";

function MemberFields({ m, order }: { m?: BoardMember; order: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-[140px_1fr]">
      <ImageUpload name="photo_url" label="Fotoğraf" defaultValue={m?.photo_url} folder="board" aspect="aspect-square" />
      <div className="grid gap-3 sm:grid-cols-2">
        {m && <input type="hidden" name="id" value={m.id} />}
        <Field label="Ad soyad" name="full_name" required defaultValue={m?.full_name} />
        <Field label="Görev" name="title" required defaultValue={m?.title} placeholder="Kampüs Elçisi, Organizasyon Komite Lideri…" />
        <Field label="LinkedIn" name="linkedin_url" type="url" defaultValue={m?.linkedin_url} />
        <Field label="Sıra" name="sort_order" type="number" defaultValue={m?.sort_order ?? order} />
      </div>
    </div>
  );
}

export default async function AdminBoardPage() {
  const board = await adminGetBoard();
  return (
    <>
      <AdminPageHeader title="Yönetim ekibi" description="“Bizi Tanıyın” sayfasında görünen ekip." />
      <div className="space-y-3">
        {board.map((m) => (
          <details key={m.id} className="group rounded-xl border border-line bg-card">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-surface font-mono text-sm font-semibold text-ink-soft">
                {m.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.photo_url} alt="" className="h-full w-full object-cover" />
                ) : (
                  m.full_name.slice(0, 1)
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ink">{m.full_name}</p>
                <p className="truncate text-xs text-muted">{m.title}</p>
              </div>
              <span className="text-xs font-semibold text-muted group-open:text-brand">Düzenle</span>
              <ActionButton
                action={deleteBoardMember}
                fields={{ id: m.id }}
                confirmText={`${m.full_name} silinsin mi?`}
                title="Sil"
                className="text-muted hover:bg-brand-50 hover:text-brand"
              >
                <Trash2 className="h-4 w-4" />
              </ActionButton>
            </summary>
            <div className="border-t border-line p-5">
              <AdminForm action={saveBoardMember} compact>
                <MemberFields m={m} order={m.sort_order} />
              </AdminForm>
            </div>
          </details>
        ))}
      </div>

      <Card className="mt-6" title="Yeni kişi ekle" action={<UserPlus className="h-5 w-5 text-brand" />}>
        <AdminForm action={saveBoardMember} submitLabel="Ekle" compact>
          <MemberFields order={board.length} />
        </AdminForm>
      </Card>
    </>
  );
}
