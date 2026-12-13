"use client";

import { CheckCircle2, GraduationCap, Loader2 } from "lucide-react";
import { useActionState, useState } from "react";
import { updateTeamDetails, type ActionState } from "@/app/actions/tracking";
import { buttonStyles } from "@/components/ui/button";
import type { Team } from "@/lib/types";

/** Takım sayfasında kaptan ve yöneticiler için danışman + proje açıklaması düzenleyici. */
export function TeamInfoEditor({ team }: { team: Pick<Team, "id" | "advisor" | "summary" | "description"> }) {
  const [showOk, setShowOk] = useState(false);
  const [state, formAction, pending] = useActionState(async (prev: ActionState, fd: FormData) => {
    const res = await updateTeamDetails(prev, fd);
    if (res.ok) {
      setShowOk(true);
      setTimeout(() => setShowOk(false), 3000);
    }
    return res;
  }, {});

  return (
    <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
      <div className="mb-4 flex items-center gap-2">
        <GraduationCap className="h-5 w-5 text-brand" />
        <div>
          <h3 className="text-lg font-semibold text-ink">Danışman ve proje bilgileri</h3>
          <p className="text-xs text-muted">
            Buradan yaptığın değişiklikler takım sayfasındaki künyeye ve proje açıklamasına anında yansır.
          </p>
        </div>
      </div>

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="team_id" value={team.id} />

        <div>
          <label className="label" htmlFor={`advisor-${team.id}`}>
            Akademik Danışman
          </label>
          <input
            key={team.advisor ?? ""}
            id={`advisor-${team.id}`}
            name="advisor"
            defaultValue={team.advisor ?? ""}
            placeholder="Örn. Dr. Öğr. Üyesi ..."
            className="input"
          />
        </div>

        <div>
          <label className="label" htmlFor={`summary-${team.id}`}>
            Kısa özet
          </label>
          <textarea
            key={team.summary}
            id={`summary-${team.id}`}
            name="summary"
            rows={2}
            defaultValue={team.summary}
            placeholder="Kartlarda ve başlık altında görünen kısa açıklama"
            className="input resize-y"
          />
        </div>

        <div>
          <label className="label" htmlFor={`desc-${team.id}`}>
            Proje açıklaması
          </label>
          <textarea
            key={team.description}
            id={`desc-${team.id}`}
            name="description"
            rows={4}
            defaultValue={team.description}
            placeholder="Projenin amacı, kullanılan teknolojiler ve hedefler"
            className="input resize-y"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          {state.error && <p className="mr-auto text-sm text-brand">{state.error}</p>}
          {showOk && state.message && (
            <p className="mr-auto inline-flex items-center gap-1.5 text-sm text-success">
              <CheckCircle2 className="h-4 w-4" /> {state.message}
            </p>
          )}
          <button type="submit" disabled={pending} className={buttonStyles({ size: "sm" })}>
            {pending && <Loader2 className="h-4 w-4 animate-spin" />}
            Bilgileri kaydet
          </button>
        </div>
      </form>
    </section>
  );
}
