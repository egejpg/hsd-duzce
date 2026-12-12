import { ExternalLink, Trash2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteTeam } from "@/app/admin/actions";
import { BackLink } from "@/components/admin/BackLink";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { AdminPageHeader } from "@/components/admin/fields";
import { StageManager } from "@/components/admin/StageManager";
import { TeamForm } from "@/components/admin/TeamForm";
import { RosterManager } from "@/components/site/RosterManager";
import { buttonStyles } from "@/components/ui/button";
import { adminGetProfiles, adminGetTeam } from "@/lib/data/admin";

export default async function EditTeamPage({ params }: PageProps<"/admin/takimlar/[id]">) {
  const { id } = await params;
  const [data, profiles] = await Promise.all([adminGetTeam(id), adminGetProfiles()]);
  if (!data) notFound();
  const { team, members, stages } = data;

  return (
    <>
      <AdminPageHeader
        title={team.name}
        description={team.category}
        back={<BackLink href="/admin/takimlar">Takımlar</BackLink>}
        action={
          <div className="flex gap-2">
            <Link href={`/teknofest/${team.slug}`} target="_blank" className={buttonStyles({ variant: "outline", size: "sm" })}>
              <ExternalLink className="h-4 w-4" /> Sitede gör
            </Link>
            <ActionButton
              action={deleteTeam}
              fields={{ id: team.id }}
              confirmText={`"${team.name}" takımı ve tüm aşamaları silinsin mi? Bu işlem geri alınamaz.`}
              className="h-9 rounded-full border border-line px-4 text-sm text-brand hover:bg-brand-50"
            >
              <Trash2 className="h-4 w-4" /> Sil
            </ActionButton>
          </div>
        }
      />

      <div className="space-y-6">
        <StageManager teamId={team.id} stages={stages} />
        <RosterManager teamId={team.id} members={members} isAdmin profiles={profiles} />
        <TeamForm team={team} />
      </div>
    </>
  );
}
