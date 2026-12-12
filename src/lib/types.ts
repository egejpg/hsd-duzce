export type StageStatus = "not_started" | "in_progress" | "passed" | "failed";
/** admin: her şey · core: tüm takımların takibini görür (salt okunur) · member: kendi takımı */
export type UserRole = "admin" | "core" | "member";

export type EventItem = {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  starts_at: string;
  ends_at: string | null;
  location: string;
  cover_url: string | null;
  registration_url: string | null;
  is_featured: boolean;
  is_published: boolean;
};

export type Team = {
  id: string;
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  logo_url: string | null;
  photo_url: string | null;
  season: string;
  advisor: string | null;
  is_published: boolean;
  sort_order: number;
};

/** Kadro satırının herkese açık kısmı (ziyaretçiler hesap bağlantısını görmez) */
export type TeamMember = {
  id: string;
  team_id: string;
  full_name: string;
  role: string;
  linkedin_url: string | null;
  is_captain: boolean;
  sort_order: number;
};

/** Kadro yönetimi (kaptan / admin): hesap bağlantısı ve bekleyen davet */
export type RosterMember = TeamMember & {
  profile_id: string | null;
  invite_email: string | null;
};

export type StageUpdate = {
  id: number;
  team_id: string;
  stage_id: string | null;
  stage_title: string;
  actor_id: string | null;
  actor_name: string | null;
  old_status: StageStatus | null;
  new_status: StageStatus;
  old_due_date: string | null;
  new_due_date: string | null;
  note: string | null;
  note_changed: boolean;
  created_at: string;
  teams?: { name: string; slug: string } | null;
};

export type TeamStage = {
  id: string;
  team_id: string;
  title: string;
  sort_order: number;
  status: StageStatus;
  due_date: string | null;
  note: string | null;
  updated_at: string;
};

export type TeamWithMembers = Team & { team_members: TeamMember[] };
export type TeamWithStages = Team & { team_stages: TeamStage[]; can_edit: boolean };

export type BoardMember = {
  id: string;
  full_name: string;
  title: string;
  photo_url: string | null;
  linkedin_url: string | null;
  sort_order: number;
};

export type SiteStat = {
  id: string;
  label: string;
  value: number;
  suffix: string;
  sort_order: number;
};

export type Profile = {
  id: string;
  full_name: string;
  email: string | null;
  role: UserRole;
  created_at: string;
};
