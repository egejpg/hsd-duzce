import { BackLink } from "@/components/admin/BackLink";
import { EventForm } from "@/components/admin/EventForm";
import { AdminPageHeader } from "@/components/admin/fields";

export default function NewEventPage() {
  return (
    <>
      <AdminPageHeader title="Yeni etkinlik" back={<BackLink href="/admin/etkinlikler">Etkinlikler</BackLink>} />
      <EventForm />
    </>
  );
}
