import { Suspense } from "react";
import { getTeamNav } from "@/lib/data/public";
import { AuthButton, LoginLink } from "./AuthButton";
import { NavbarView, NavbarWithPath } from "./NavbarView";

export async function Navbar() {
  const teams = await getTeamNav();
  const authSlot = (
    <Suspense fallback={<LoginLink />}>
      <AuthButton />
    </Suspense>
  );
  return (
    <Suspense fallback={<NavbarView pathname={null} teams={teams} authSlot={authSlot} />}>
      <NavbarWithPath teams={teams} authSlot={authSlot} />
    </Suspense>
  );
}
