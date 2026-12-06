import { ExternalLink, Trash2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteEvent } from "@/app/admin/actions";
import { BackLink } from "@/components/admin/BackLink";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { EventForm } from "@/components/admin/EventForm";
import { AdminPageHeader } from "@/components/admin/fields";
import { buttonStyles } from "@/components/ui/button";
import { adminGetEvent } from "@/lib/data/admin";

export default async function EditEventPage({ params }: PageProps<"/admin/etkinlikler/[id]">) {
  const { id } = await params;
  const event = await adminGetEvent(id);
  if (!event) notFound();

  return (
    <>
      <AdminPageHeader
        title={event.title}
        back={<BackLink href="/admin/etkinlikler">Etkinlikler</BackLink>}
        action={
          <div className="flex gap-2">
            <Link href={`/etkinlikler/${event.slug}`} target="_blank" className={buttonStyles({ variant: "outline", size: "sm" })}>
              <ExternalLink className="h-4 w-4" /> Sitede gör
            </Link>
            <ActionButton
              action={deleteEvent}
              fields={{ id: event.id, redirect: "1" }}
              confirmText="Bu etkinlik kalıcı olarak silinsin mi?"
              className="h-9 rounded-full border border-line px-4 text-sm text-brand hover:bg-brand-50"
            >
              <Trash2 className="h-4 w-4" /> Sil
            </ActionButton>
          </div>
        }
      />
      <EventForm event={event} />
    </>
  );
}
