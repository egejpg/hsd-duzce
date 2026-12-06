import { connection } from "next/server";
import { BackLink } from "@/components/admin/BackLink";
import { AdminPageHeader } from "@/components/admin/fields";
import { TeamForm } from "@/components/admin/TeamForm";

export default async function NewTeamPage() {
  await connection();
  return (
    <>
      <AdminPageHeader title="Yeni takım" back={<BackLink href="/admin/takimlar">Takımlar</BackLink>} />
      <TeamForm defaultSeason={String(new Date().getFullYear() + 1)} />
    </>
  );
}
