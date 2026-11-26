import { useMemo, useState } from "react";
import { useInView } from "./use-count-up";

type Goal = "perte" | "maintien" | "prise";

const goalMult: Record<Goal, { mult: number; label: string; plan: string }> = {
  perte:    { mult: 0.82, label: "Perte de poids",  plan: "Lean" },
  maintien: { mult: 1.0,  label: "Maintien",        plan: "Balance" },
  prise:    { mult: 1.18, label: "Prise de masse",  plan: "Build" },
};

export function Calculator() {
  const [weight, setWeight] = useState(75);
  const [activity, setActivity] = useState(1.55); // moderate
  const [goal, setGoal] = useState<Goal>("maintien");

  // Crude TDEE: 22 kcal/kg * weight * activity * goal mult
  const tdee = useMemo(
    () => Math.round((22 * weight * activity * goalMult[goal].mult) / 10) * 10,
    [weight, activity, goal],
  );
  const plan = goalMult[goal].plan;

  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="calculateur" ref={ref} className={`relative py-28 lg:py-36 fade-up ${inView ? "in" : ""}`}>
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1fr_auto] items-end gap-6 mb-10">
          <div>
            <div className="micro-label">Outil · TDEE</div>
            <h2 className="mt-4 text-[clamp(36px,5vw,64px)] leading-[0.98] font-serif text-balance">
              Trouve ton plan en <span className="italic text-primary">10 secondes</span>.
            </h2>
          </div>
          <p className="text-[14px] text-muted-foreground max-w-[34ch]">
            Calcul instantané basé sur ton poids, ton activité, et ton objectif.
          </p>
        </div>

        <div className="relative rounded-2xl border-2 border-primary/40 bg-surface p-6 sm:p-8 lg:p-12 dot-grid">
          <div className="grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-14 items-center">
            {/* Inputs */}
            <div className="space-y-9">
              <Field label="Poids" suffix="kg" value={weight}>
                <input
                  type="range" min={45} max={130} step={1} value={weight}
                  onChange={(e) => setWeight(+e.target.value)}
                  className="w-full accent-primary cursor-pointer"
                />
              </Field>

              <Field label="Activité" suffix={activityLabel(activity)} value={activity} fmt={(v) => v.toFixed(2)}>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { v: 1.3, l: "Léger" },
                    { v: 1.55, l: "Modéré" },
                    { v: 1.8, l: "Intense" },
                  ].map((a) => (
                    <button
                      key={a.v}
                      onClick={() => setActivity(a.v)}
                      className={`py-2.5 text-[13px] border rounded-md transition-colors ${
                        activity === a.v ? "bg-primary text-primary-foreground border-primary" : "hairline hover:bg-muted"
                      }`}
                    >
                      {a.l}
                    </button>
                  ))}
                </div>
              </Field>

              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="micro-label">Objectif</span>
                  <span className="text-[12px] text-muted-foreground tabular">×{goalMult[goal].mult.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(goalMult) as Goal[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => setGoal(g)}
                      className={`py-2.5 text-[11px] sm:text-[13px] border rounded-md transition-colors ${
                        goal === g ? "bg-primary text-primary-foreground border-primary" : "hairline hover:bg-muted"
                      }`}
                    >
                      {goalMult[g].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Result */}
            <div className="relative border-t lg:border-t-0 lg:border-l hairline pt-8 lg:pt-0 lg:pl-10">
              <div className="micro-label">Ton TDEE</div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="tabular text-5xl lg:text-7xl font-medium tracking-tight">{tdee}</span>
                <span className="text-sm uppercase tracking-[0.2em] text-muted-foreground">kcal/j</span>
              </div>

              <div className="mt-6 border-t hairline pt-5 space-y-2 text-[13px] tabular">
                <Row k="Protéines" v={`${Math.round((tdee * 0.32) / 4)} g`} />
                <Row k="Glucides"  v={`${Math.round((tdee * 0.42) / 4)} g`} />
                <Row k="Lipides"   v={`${Math.round((tdee * 0.26) / 9)} g`} />
              </div>

              <div className="mt-8">
                <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Plan recommandé</div>
                <div className="mt-2 font-serif text-2xl">{plan} · {tdee} kcal</div>
                <a href="#repas" className="ghost-btn btn-cta mt-5 bg-primary text-primary-foreground border-primary">
                  Voir les repas <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, suffix, value, fmt, children,
}: { label: string; suffix?: string; value: number | string; fmt?: (v: any) => string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <span className="micro-label">{label}</span>
        <span className="tabular text-[14px]">
          {fmt ? fmt(value) : value}{suffix ? ` ${suffix}` : ""}
        </span>
      </div>
      {children}
    </div>
  );
}
function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-muted-foreground">{k}</span>
      <span>{v}</span>
    </div>
  );
}
function activityLabel(v: number) {
  if (v <= 1.3) return "léger";
  if (v <= 1.55) return "modéré";
  return "intense";
}
