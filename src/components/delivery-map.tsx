import { useState } from "react";
import { useInView } from "./use-count-up";

const zones = ["75", "92", "93", "94", "69", "13"];

export function DeliveryMap() {
  const [zip, setZip] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "no">("idle");

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zip) return;
    setStatus(zones.some((z) => zip.startsWith(z)) ? "ok" : "no");
  };

  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="livraison" ref={ref} className={`relative py-28 lg:py-36 bg-surface fade-up ${inView ? "in" : ""}`}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <div className="micro-label">Zone de livraison</div>
          <h2 className="mt-4 text-[clamp(36px,5vw,64px)] leading-[0.98] font-serif text-balance">
            On livre là où tu vis.
          </h2>
          <p className="mt-6 max-w-[42ch] text-[15px] text-muted-foreground">
            Paris intra-muros + petite couronne, Lyon centre, Marseille centre.
            Nouvelles zones tous les mois.
          </p>

          <form onSubmit={check} className="mt-8 flex max-w-md gap-2">
            <input
              value={zip}
              onChange={(e) => { setZip(e.target.value); setStatus("idle"); }}
              placeholder="Code postal"
              inputMode="numeric"
              maxLength={5}
              className="flex-1 h-12 px-4 rounded-md bg-background border hairline focus:outline-none focus:border-primary tabular"
            />
            <button className="ghost-btn btn-cta bg-primary text-primary-foreground border-primary">
              Vérifier
            </button>
          </form>

          {status !== "idle" && (
            <div className={`mt-5 text-[14px] tabular ${status === "ok" ? "text-primary" : "text-accent"}`}>
              {status === "ok"
                ? `✓ ${zip} — livraison sous 24h disponible.`
                : `✗ ${zip} — pas encore livré. Préviens-nous quand on arrive.`}
            </div>
          )}

          <div className="mt-12 flex items-center gap-6 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> Actif</span>
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-muted-foreground/50" /> Bientôt</span>
          </div>
        </div>

        {/* Map */}
        <div className="relative aspect-square rounded-2xl border hairline bg-background overflow-hidden dot-grid">
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            {/* Rivers */}
            <path d="M-10 220 C 80 180, 160 260, 240 210 S 380 240, 420 200"
              fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="14" />
            {/* Roads */}
            <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" fill="none">
              <path d="M0 80 L400 120" />
              <path d="M40 0 L80 400" />
              <path d="M200 0 L240 400" />
              <path d="M320 20 L360 400" />
              <path d="M0 320 L400 300" />
              <circle cx="200" cy="200" r="130" />
              <circle cx="200" cy="200" r="80" />
              <circle cx="200" cy="200" r="40" />
            </g>
            {/* Districts */}
            {[
              { x: 200, y: 200, active: true,  l: "Paris" },
              { x: 130, y: 160, active: true,  l: "92" },
              { x: 270, y: 150, active: true,  l: "93" },
              { x: 280, y: 260, active: true,  l: "94" },
              { x: 90,  y: 290, active: false, l: "78" },
              { x: 330, y: 90,  active: false, l: "95" },
            ].map((d) => (
              <g key={d.l}>
                {d.active && (
                  <circle cx={d.x} cy={d.y} r="18" fill="oklch(0.85 0.13 145)" fillOpacity="0.15">
                    <animate attributeName="r" values="14;26;14" dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="fill-opacity" values="0.25;0;0.25" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle cx={d.x} cy={d.y} r="4"
                  fill={d.active ? "oklch(0.85 0.13 145)" : "currentColor"}
                  fillOpacity={d.active ? 1 : 0.35}
                />
                <text x={d.x + 8} y={d.y + 4} fontSize="10" fontFamily="monospace"
                  fill="currentColor" fillOpacity="0.6">{d.l}</text>
              </g>
            ))}
          </svg>

          <div className="absolute top-4 left-4 chip text-foreground">
            <span className="tabular">48.86°N · 2.34°E</span>
          </div>
          <div className="absolute bottom-4 right-4 micro-label">Carte KitchenFit v2026</div>
        </div>
      </div>
    </section>
  );
}
