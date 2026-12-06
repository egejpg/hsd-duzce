import { saveEvent } from "@/app/admin/actions";
import type { EventItem } from "@/lib/types";
import { toLocalInput } from "@/lib/utils";
import { AdminForm } from "./AdminForm";
import { Card, Checkbox, Field, TextArea } from "./fields";
import { ImageUpload } from "./ImageUpload";

export function EventForm({ event }: { event?: EventItem }) {
  return (
    <AdminForm action={saveEvent} submitLabel={event ? "Değişiklikleri kaydet" : "Etkinliği oluştur"}>
      {event && <input type="hidden" name="id" value={event.id} />}
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <Card title="Etkinlik bilgileri">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Başlık" name="title" required defaultValue={event?.title} className="sm:col-span-2" />
            <Field label="Kategori" name="category" defaultValue={event?.category ?? "Atölye"} placeholder="Atölye, Söyleşi, Buluşma…" />
            <Field label="Kısa ad (URL)" name="slug" defaultValue={event?.slug} hint="Boş bırakılırsa başlıktan üretilir." />
            <Field label="Başlangıç" name="starts_at" type="datetime-local" required defaultValue={toLocalInput(event?.starts_at)} />
            <Field label="Bitiş" name="ends_at" type="datetime-local" defaultValue={toLocalInput(event?.ends_at)} />
            <Field label="Konum" name="location" defaultValue={event?.location} placeholder="Mühendislik Fakültesi, Konferans Salonu" className="sm:col-span-2" />
            <Field label="Kayıt bağlantısı" name="registration_url" type="url" defaultValue={event?.registration_url} placeholder="https://…" className="sm:col-span-2" />
            <TextArea label="Kısa özet" name="summary" rows={2} defaultValue={event?.summary} hint="Kartlarda görünür (1-2 cümle)." className="sm:col-span-2" />
            <TextArea label="Açıklama" name="description" rows={8} defaultValue={event?.description} hint="Paragrafları boş satırla ayırın." className="sm:col-span-2" />
          </div>
        </Card>
        <div className="space-y-6">
          <Card title="Kapak görseli">
            <ImageUpload name="cover_url" label="Görsel (16:9 önerilir)" defaultValue={event?.cover_url} folder="events" />
          </Card>
          <Card title="Görünürlük">
            <div className="space-y-3">
              <Checkbox name="is_published" label="Yayında" hint="Kapalıysa sitede görünmez." defaultChecked={event?.is_published ?? true} />
              <Checkbox name="is_featured" label="Öne çıkan" hint="Ana sayfada gösterilir." defaultChecked={event?.is_featured ?? false} />
            </div>
          </Card>
        </div>
      </div>
    </AdminForm>
  );
}
