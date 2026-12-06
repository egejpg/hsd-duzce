import { saveTeam } from "@/app/admin/actions";
import type { Team } from "@/lib/types";
import { AdminForm } from "./AdminForm";
import { Card, Checkbox, Field, TextArea } from "./fields";
import { ImageUpload } from "./ImageUpload";

export function TeamForm({ team, defaultSeason }: { team?: Team; defaultSeason?: string }) {
  return (
    <AdminForm action={saveTeam} submitLabel={team ? "Bilgileri kaydet" : "Takımı oluştur"}>
      {team && <input type="hidden" name="id" value={team.id} />}
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <Card title="Takım bilgileri">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Takım adı" name="name" required defaultValue={team?.name} />
            <Field label="Yarışma kategorisi" name="category" required defaultValue={team?.category} placeholder="Örn. Sağlıkta Yapay Zeka" />
            <Field label="Kısa ad (URL)" name="slug" defaultValue={team?.slug} hint="Boş bırakılırsa addan üretilir." />
            <Field label="Sezon" name="season" defaultValue={team?.season ?? defaultSeason} placeholder="2027" />
            <Field label="Danışman" name="advisor" defaultValue={team?.advisor} />
            <Field label="Sıra" name="sort_order" type="number" defaultValue={team?.sort_order ?? 0} hint="Küçük olan önce gösterilir." />
            <TextArea label="Kısa özet" name="summary" rows={2} defaultValue={team?.summary} className="sm:col-span-2" />
            <TextArea label="Proje açıklaması" name="description" rows={6} defaultValue={team?.description} className="sm:col-span-2" />
          </div>
        </Card>
        <div className="space-y-6">
          <Card title="Görseller">
            <div className="space-y-5">
              <ImageUpload name="photo_url" label="Takım fotoğrafı (4:3)" defaultValue={team?.photo_url} folder="teams" aspect="aspect-[4/3]" />
              <ImageUpload name="logo_url" label="Logo (kare, isteğe bağlı)" defaultValue={team?.logo_url} folder="teams" aspect="aspect-square" />
            </div>
          </Card>
          <Card title="Ayarlar">
            <div className="space-y-3">
              <Checkbox name="is_published" label="Sitede göster" defaultChecked={team?.is_published ?? true} />
              {!team && (
                <Checkbox
                  name="default_stages"
                  label="Varsayılan aşamaları ekle"
                  hint="Başvuru → ÖTR → KTR → Finale Kalma → Final → Derece"
                  defaultChecked
                />
              )}
            </div>
          </Card>
        </div>
      </div>
    </AdminForm>
  );
}
