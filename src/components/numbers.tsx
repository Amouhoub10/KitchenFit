import { useCountUp, useInView } from "./use-count-up";

const testimonials = [
  "« +6kg de masse maigre en 4 mois sans cuisiner. » — Léo, 28, triathlète",
  "« Mes macros sont enfin sous contrôle. » — Inès, coach S&C",
  "« Goût pro, prix juste, zéro vaisselle. » — Marc, dev",
  "« Je gagne 6h par semaine. » — Sarah, médecin",
  "« Le seul service que je n'ai jamais résilié. » — Karim, avocat",
  "« Mieux que mes meal preps du dimanche. » — Camille, crossfit",
];

export function Numbers() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const meals = useCountUp(2400, { duration: 1600, start: inView });
  const sat = useCountUp(98, { duration: 1600, start: inView });
  const hrs = useCountUp(24, { duration: 1400, start: inView });

  return (
    <section ref={ref} className="relative bg-primary text-primary-foreground py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 text-center">
        <div className="micro-label !text-primary-foreground/60">La preuve par les chiffres</div>

        <div className="mt-12 grid sm:grid-cols-3 gap-12 lg:gap-6">
          <Stat value={`+${meals.toLocaleString("fr-FR")}`} label="repas livrés" />
          <Stat value={`${sat}%`} label="clients satisfaits" />
          <Stat value={`${hrs}h`} label="délai de livraison" />
        </div>
      </div>

      {/* marquee */}
      <div className="mt-20 border-t border-b border-primary-foreground/15 py-5 marquee-pause overflow-hidden">
        <div className="marquee-track text-[14px] text-primary-foreground/80">
          {[...testimonials, ...testimonials].map((t, i) => (
            <span key={i} className="flex items-center gap-4">
              <span className="h-1 w-1 rounded-full bg-primary-foreground/40" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="tabular text-[clamp(54px,8vw,108px)] leading-none font-medium tracking-tight">{value}</div>
      <div className="mt-4 text-[11px] uppercase tracking-[0.28em] text-primary-foreground/70">{label}</div>
    </div>
  );
}
