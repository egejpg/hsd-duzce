"use client";

import {
  CheckCircle2,
  Clock,
  Crown,
  Link2,
  Link2Off,
  Loader2,
  Pencil,
  Trash2,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { useActionState, useRef, useState } from "react";
import {
  addRosterMember,
  linkRosterMember,
  removeRosterMember,
  unlinkRosterMember,
  updateRosterMember,
  type RosterState,
} from "@/app/actions/roster";
import { toggleMemberCaptain } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { buttonStyles } from "@/components/ui/button";
import type { Profile, RosterMember } from "@/lib/types";
import { cn } from "@/lib/utils";

type CandidateProfile = Pick<Profile, "id" | "full_name" | "email">;

export function RosterManager({
  teamId,
  members,
  isAdmin = false,
  profiles = [],
}: {
  teamId: string;
  members: RosterMember[];
  isAdmin?: boolean;
  profiles?: CandidateProfile[];
}) {
  const profileById = new Map(profiles.map((p) => [p.id, p]));
  const linkedIds = new Set(members.map((m) => m.profile_id).filter(Boolean));
  const candidates = profiles.filter((p) => p.email && !linkedIds.has(p.id));

  return (
    <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-ink">Takım kadrosu ve takip erişimi</h2>
        <p className="mt-0.5 text-sm text-muted">
          Kadro takım sayfasında herkese açık görünür. Üye siteye kayıtlıysa e-postasıyla hesabını bağlayın; kendi
          hesabıyla takımın durum takibini otomatik görür.
        </p>
      </div>

      <ul className="divide-y divide-line">
        {members.map((m) => (
          <MemberRow
            key={m.id}
            member={m}
            isAdmin={isAdmin}
            linkedEmail={m.profile_id ? (profileById.get(m.profile_id)?.email ?? null) : null}
            candidates={candidates}
          />
        ))}
        {!members.length && <li className="py-3 text-sm text-muted">Henüz kadroya üye eklenmedi.</li>}
      </ul>

      <AddMemberForm teamId={teamId} isAdmin={isAdmin} candidates={candidates} />
    </section>
  );
}

function MemberRow({
  member: m,
  isAdmin,
  linkedEmail,
  candidates,
}: {
  member: RosterMember;
  isAdmin: boolean;
  linkedEmail: string | null;
  candidates: CandidateProfile[];
}) {
  const [mode, setMode] = useState<"idle" | "edit" | "link">("idle");
  const canManageAccount = isAdmin || !m.is_captain;
  const isLinked = Boolean(m.profile_id);

  const [editState, editAction, editPending] = useActionState(async (prev: RosterState, fd: FormData) => {
    const res = await updateRosterMember(prev, fd);
    if (res.ok) setMode("idle");
    return res;
  }, {});

  const [linkState, linkAction, linkPending] = useActionState(async (prev: RosterState, fd: FormData) => {
    const res = await linkRosterMember(prev, fd);
    if (res.ok) setMode("idle");
    return res;
  }, {});

  return (
    <li className="py-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-sm font-semibold text-ink">{m.full_name}</p>
            {m.is_captain && (
              <span className="inline-flex items-center gap-1 rounded border border-warning/30 bg-warning-light px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-warning">
                <Crown className="h-3 w-3" /> Kaptan
              </span>
            )}
            {isLinked ? (
              <span className="inline-flex items-center gap-1 rounded border border-success/30 bg-success-light px-1.5 py-0.5 font-mono text-[10px] font-medium text-success">
                <UserCheck className="h-3 w-3" />
                Hesap bağlı{linkedEmail ? ` · ${linkedEmail}` : ""}
              </span>
            ) : m.invite_email ? (
              <span className="inline-flex items-center gap-1 rounded border border-warning/30 bg-warning-light px-1.5 py-0.5 font-mono text-[10px] font-medium text-warning">
                <Clock className="h-3 w-3" />
                Kayıt bekleniyor · {m.invite_email}
              </span>
            ) : (
              <span className="rounded border border-line bg-page px-1.5 py-0.5 font-mono text-[10px] text-muted">
                Hesap bağlı değil
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-xs text-muted">{m.role}</p>
        </div>

        <div className="flex items-center gap-1">
          {canManageAccount && !isLinked && (
            <button
              type="button"
              onClick={() => setMode(mode === "link" ? "idle" : "link")}
              title="Kullanıcı hesabı bağla"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition",
                mode === "link" ? "bg-brand-light text-brand" : "text-muted hover:bg-surface hover:text-ink",
              )}
            >
              <Link2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{m.invite_email ? "E-postayı değiştir" : "Hesap bağla"}</span>
            </button>
          )}

          {canManageAccount && (isLinked || m.invite_email) && (
            <ActionButton
              action={unlinkRosterMember}
              fields={{ member_id: m.id }}
              confirmText={
                isLinked
                  ? `${m.full_name} için hesap bağlantısı kaldırılsın mı? Kadroda kalır ancak durum takibini göremez.`
                  : `${m.invite_email} için bekleyen davet iptal edilsin mi?`
              }
              title={isLinked ? "Hesap bağlantısını kaldır" : "Daveti iptal et"}
              className="text-muted hover:bg-surface hover:text-brand"
            >
              <Link2Off className="h-3.5 w-3.5" />
            </ActionButton>
          )}

          <button
            type="button"
            onClick={() => setMode(mode === "edit" ? "idle" : "edit")}
            title="Bilgileri düzenle"
            aria-label="Bilgileri düzenle"
            className={cn(
              "inline-flex items-center justify-center rounded-lg px-2 py-1.5 text-xs font-semibold transition",
              mode === "edit" ? "bg-surface text-ink" : "text-muted hover:bg-surface hover:text-ink",
            )}
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>

          {isAdmin && (
            <ActionButton
              action={toggleMemberCaptain}
              fields={{ member_id: m.id, value: String(!m.is_captain) }}
              title={m.is_captain ? "Kaptanlığı kaldır" : "Kaptan yap"}
              className={cn(m.is_captain ? "text-warning hover:bg-warning-light" : "text-muted hover:bg-surface")}
            >
              <Crown className="h-4 w-4" />
            </ActionButton>
          )}

          {canManageAccount && (
            <ActionButton
              action={removeRosterMember}
              fields={{ member_id: m.id }}
              confirmText={`${m.full_name} kadrodan çıkarılsın mı?`}
              title="Kadrodan çıkar"
              className="text-muted hover:bg-brand-50 hover:text-brand"
            >
              <Trash2 className="h-4 w-4" />
            </ActionButton>
          )}
        </div>
      </div>

      {mode === "link" && (
        <form action={linkAction} className="mt-3 rounded-lg border border-line bg-page p-3.5">
          <input type="hidden" name="member_id" value={m.id} />
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end">
            {isAdmin && candidates.length > 0 && (
              <div className="sm:w-56">
                <label className="label" htmlFor={`pick-${m.id}`}>
                  Kayıtlı kullanıcı seç
                </label>
                <select
                  id={`pick-${m.id}`}
                  className="input"
                  defaultValue=""
                  onChange={(e) => {
                    const input = e.currentTarget.form?.elements.namedItem("email") as HTMLInputElement | null;
                    if (input && e.currentTarget.value) input.value = e.currentTarget.value;
                  }}
                >
                  <option value="">— Listeden seç —</option>
                  {candidates.map((c) => (
                    <option key={c.id} value={c.email ?? ""}>
                      {c.full_name || "İsimsiz"} ({c.email})
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="flex-1">
              <label className="label" htmlFor={`email-${m.id}`}>
                Kullanıcı e-postası
              </label>
              <input
                id={`email-${m.id}`}
                name="email"
                type="email"
                required
                defaultValue={m.invite_email ?? ""}
                placeholder="uye@ornek.com"
                className="input"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setMode("idle")}
                className="rounded-xl px-3 py-2 text-xs font-semibold text-muted hover:text-ink"
              >
                Vazgeç
              </button>
              <button type="submit" disabled={linkPending} className={buttonStyles({ size: "sm" })}>
                {linkPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Bağla
              </button>
            </div>
          </div>
          <p className="mt-2 text-xs text-muted">
            Kayıtlıysa anında hesabına bağlanır ve adı profilinden alınır; değilse bu adresle kayıt olduğunda otomatik
            bağlanır.
          </p>
          {linkState.error && <p className="mt-1.5 text-xs text-brand">{linkState.error}</p>}
        </form>
      )}

      {mode === "edit" && (
        <form action={editAction} className="mt-3 space-y-3 rounded-lg border border-line bg-page p-3.5">
          <input type="hidden" name="member_id" value={m.id} />
          <input type="hidden" name="is_linked" value={String(isLinked)} />
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor={`name-${m.id}`}>
                Ad soyad
              </label>
              <input
                id={`name-${m.id}`}
                name="full_name"
                defaultValue={m.full_name}
                disabled={isLinked}
                required={!isLinked}
                className="input"
              />
              {isLinked && <p className="mt-1 text-[11px] text-muted">Bağlı kullanıcı hesabından alınır.</p>}
            </div>
            <div>
              <label className="label" htmlFor={`role-${m.id}`}>
                Görev / Rol
              </label>
              <input id={`role-${m.id}`} name="role" defaultValue={m.role} className="input" />
            </div>
            <div>
              <label className="label" htmlFor={`li-${m.id}`}>
                LinkedIn
              </label>
              <input
                id={`li-${m.id}`}
                name="linkedin_url"
                type="url"
                defaultValue={m.linkedin_url ?? ""}
                placeholder="https://linkedin.com/in/…"
                className="input"
              />
            </div>
          </div>
          {editState.error && <p className="text-xs text-brand">{editState.error}</p>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setMode("idle")}
              className="rounded-xl px-3 py-2 text-xs font-semibold text-muted hover:text-ink"
            >
              Vazgeç
            </button>
            <button type="submit" disabled={editPending} className={buttonStyles({ size: "sm" })}>
              {editPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Kaydet
            </button>
          </div>
        </form>
      )}
    </li>
  );
}

function AddMemberForm({
  teamId,
  isAdmin,
  candidates,
}: {
  teamId: string;
  isAdmin: boolean;
  candidates: CandidateProfile[];
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [pickedUser, setPickedUser] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [state, formAction, pending] = useActionState(async (prev: RosterState, fd: FormData) => {
    const res = await addRosterMember(prev, fd);
    if (res.ok) {
      formRef.current?.reset();
      setPickedUser(false);
      setFeedback(res.message ?? "Üye eklendi.");
      setTimeout(() => setFeedback(null), 5000);
    }
    return res;
  }, {});

  return (
    <form ref={formRef} action={formAction} className="mt-5 rounded-lg border border-line bg-page p-4">
      <input type="hidden" name="team_id" value={teamId} />
      <p className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-ink">
        <UserPlus className="h-4 w-4 text-brand" /> Kadroya üye ekle
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {isAdmin && candidates.length > 0 && (
          <div className="sm:col-span-2">
            <label className="label" htmlFor={`pick-new-${teamId}`}>
              Kayıtlı kullanıcıysa seçin (isteğe bağlı)
            </label>
            <select
              id={`pick-new-${teamId}`}
              className="input"
              defaultValue=""
              onChange={(e) => {
                const form = formRef.current;
                if (!form) return;
                const selected = candidates.find((c) => c.email === e.currentTarget.value);
                const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
                const nameInput = form.elements.namedItem("full_name") as HTMLInputElement | null;
                if (selected) {
                  if (emailInput) emailInput.value = selected.email ?? "";
                  if (nameInput) nameInput.value = selected.full_name || "";
                  setPickedUser(true);
                } else {
                  setPickedUser(false);
                }
              }}
            >
              <option value="">— Kayıtlı kullanıcı seç veya aşağıdan elle gir —</option>
              {candidates.map((c) => (
                <option key={c.id} value={c.email ?? ""}>
                  {c.full_name || "İsimsiz"} ({c.email})
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="label" htmlFor={`email-new-${teamId}`}>
            Kullanıcı e-postası <span className="font-normal text-muted">(hesap bağlamak için)</span>
          </label>
          <input
            id={`email-new-${teamId}`}
            name="email"
            type="email"
            placeholder="uye@ornek.com"
            className="input"
            onChange={(e) => {
              if (!e.currentTarget.value) setPickedUser(false);
            }}
          />
        </div>

        <div>
          <label className="label" htmlFor={`name-new-${teamId}`}>
            Ad soyad {!pickedUser && <span className="font-normal text-muted">(hesabı yoksa zorunlu)</span>}
          </label>
          <input
            id={`name-new-${teamId}`}
            name="full_name"
            placeholder="Ad Soyad"
            readOnly={pickedUser}
            className={cn("input", pickedUser && "opacity-75")}
          />
        </div>

        <div>
          <label className="label" htmlFor={`role-new-${teamId}`}>
            Görev / Rol
          </label>
          <input
            id={`role-new-${teamId}`}
            name="role"
            placeholder="Takım Kaptanı, Yazılım, Elektronik…"
            className="input"
          />
        </div>

        <div>
          <label className="label" htmlFor={`li-new-${teamId}`}>
            LinkedIn <span className="font-normal text-muted">(isteğe bağlı)</span>
          </label>
          <input
            id={`li-new-${teamId}`}
            name="linkedin_url"
            type="url"
            placeholder="https://linkedin.com/in/…"
            className="input"
          />
        </div>

        {isAdmin && (
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-card px-3.5 py-2.5 sm:col-span-2">
            <input type="checkbox" name="is_captain" className="h-4 w-4 accent-[var(--color-brand)]" />
            <span className="text-sm text-ink">
              <strong>Takım kaptanı</strong>{" "}
              <span className="text-xs text-muted">(aşamaları ve takım kadrosunu güncelleyebilir)</span>
            </span>
          </label>
        )}
      </div>

      <p className="mt-2.5 text-xs text-muted">
        E-posta girilen kişi sitede kayıtlıysa kendi hesabına bağlanır; henüz kayıtlı değilse aynı e-postayla kayıt
        olduğunda otomatik bağlanır.
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-end gap-3">
        {state.error && <p className="mr-auto text-sm text-brand">{state.error}</p>}
        {!state.error && feedback && (
          <p className="mr-auto inline-flex items-center gap-1.5 text-sm text-success">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {feedback}
          </p>
        )}
        <button type="submit" disabled={pending} className={buttonStyles({ size: "sm" })}>
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          Üye ekle
        </button>
      </div>
    </form>
  );
}
