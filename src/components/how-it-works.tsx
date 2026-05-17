import { useInView } from "./use-count-up";

const steps = [
  {
    n: "01",
    title: "Choisis ton programme",
    desc: "Objectif calorique, filtres alimentaires, fréquence de livraison. On t'accompagne en 90 secondes.",
    badge: "5 programmes",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 14h44M10 28h44M10 42h28M10 56h20" />
        <circle cx="48" cy="42" r="6" />
        <path d="M48 36v-4M48 52v-4M54 42h4M38 42h4" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "On prépare",
    desc: "Cuisinés le jour même, scellés sous vide, étiquetés au gramme près. Zéro conservateur.",
    badge: "12 chefs",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 26c0-9.94 8.06-18 18-18s18 8.06 18 18" />
        <path d="M10 26h44v6H10z" />
        <path d="M16 32v18a4 4 0 004 4h24a4 4 0 004-4V32" />
        <path d="M26 14l4-4M34 12v-6M42 14l-2-4" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Tu reçois, tu manges",
    desc: "Livré à domicile sous 24h. Au four ou micro-ondes, prêt en 3 minutes. C'est tout.",
    badge: "3 min · prêt",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 44h12l4-22h28l4 14h8v8h-6" />
        <circle cx="18" cy="50" r="6" />
        <circle cx="46" cy="50" r="6" />
        <path d="M28 22l2-10h10" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <section id="programmes" ref={ref} className={`relative py-28 lg:py-36 fade-up ${inView ? "in" : ""}`}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-14">
          <div>
            <div className="micro-label">Le process</div>
            <h2 className="mt-4 text-balance text-[clamp(38px,5vw,68px)] leading-[0.96] font-serif">
              Trois étapes.<br />
              <span className="italic text-muted-foreground">Aucune friction.</span>
            </h2>
          </div>
          <p className="max-w-[40ch] text-[15px] text-muted-foreground">
            Conçu pour les athlètes et les emplois du temps impossibles.
            Tu décides, on exécute, tu performes.
          </p>
        </div>

        <div className="-mx-6 lg:-mx-10 px-6 lg:px-10 overflow-x-auto scroll-snap-x">
          <ul className="grid grid-flow-col auto-cols-[88%] sm:auto-cols-[58%] lg:auto-cols-[1fr] lg:grid-cols-3 gap-6 lg:gap-8 pb-2">
            {steps.map((s) => (
              <li
                key={s.n}
                className="snap-start group relative border hairline rounded-xl p-7 lg:p-9 bg-surface hover:-translate-y-2 transition-transform duration-500"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">étape {s.n}</span>
                  <span className="chip text-foreground">{s.badge}</span>
                </div>

                <div className="mt-10 h-20 w-20 text-primary">{s.icon}</div>

                <h3 className="mt-10 text-[26px] lg:text-[30px] leading-[1.05] font-serif">{s.title}</h3>
                <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">{s.desc}</p>

                <div className="mt-10 pt-5 border-t hairline flex items-center justify-between text-[12px] text-muted-foreground">
                  <span className="tabular">/ 0{s.n.slice(-1)} · 03</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
