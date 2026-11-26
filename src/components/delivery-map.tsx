import { useState, useEffect } from "react";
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
    <section id="livraison" ref={ref} className={`relative py-20 lg:py-36 bg-surface fade-up ${inView ? "in" : ""}`}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div>
          <div className="micro-label">Zone de livraison</div>
          <h2 className="mt-4 text-[clamp(30px,5vw,64px)] leading-[0.98] font-serif text-balance">
            Exclusivement sur Tanger.
          </h2>
          <p className="mt-4 max-w-[42ch] text-[15px] text-muted-foreground">
            Et ses environs
          </p>
          <div className="mt-8">
            <p className="text-[15px] text-muted-foreground mb-4">
              Vous pouvez commander ou nous contacter sur :
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://glovoapp.com/ma/fr/tanger/kitchenfit-tanger"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#FFC244] px-5 py-2 text-sm font-bold text-[#00A082] transition-transform hover:-translate-y-1 shadow-sm"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 14h-7v-2h7v2zm-3.5-3.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                Glovo
              </a>
              <a
                href="https://wa.me/212785230880"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-1 shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <a
                href="https://www.instagram.com/kitchen_fit_"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] px-5 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-1 shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                Instagram
              </a>
              <a
                href="tel:+212785230880"
                className="flex items-center gap-2 rounded-full border hairline bg-background px-5 py-2 text-sm font-medium text-foreground transition-all hover:bg-surface-2 hover:-translate-y-1 shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Contact
              </a>
            </div>
          </div>
          {status !== "idle" && (
            <div className={`mt-5 text-[14px] tabular ${status === "ok" ? "text-primary" : "text-accent"}`}>
              {status === "ok"
                ? `✓ ${zip} — livraison sous 24h disponible.`
                : `✗ ${zip} — pas encore livré. Préviens-nous quand on arrive.`}
            </div>
          )}
        </div>
        <QuoteCarousel />
      </div>
    </section>
  );
}

const quotes = [
  {
    text: "Take care of your body. It's the only place you have to live.",
    author: "Jim Rohn",
    tag: "Mindset",
  },
  {
    text: "Your diet is a bank account. Good food choices are good investments.",
    author: "Bethenny Frankel",
    tag: "Nutrition",
  },
  {
    text: "The groundwork for all happiness is good health.",
    author: "Leigh Hunt",
    tag: "Santé",
  },
  {
    text: "A healthy outside starts from the inside.",
    author: "Robert Urich",
    tag: "Équilibre",
  },
  {
    text: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier",
    tag: "Performance",
  },
  {
    text: "Eat food. Not too much. Mostly plants.",
    author: "Michael Pollan",
    tag: "Nutrition",
  },
];

function QuoteCarousel() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // fade out
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % quotes.length);
        setVisible(true);
      }, 500);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (i: number) => {
    if (i === index) return;
    setVisible(false);
    setTimeout(() => {
      setIndex(i);
      setVisible(true);
    }, 400);
  };

  const q = quotes[index];

  return (
    <div className="relative rounded-2xl overflow-hidden min-h-[380px] lg:min-h-[460px] flex flex-col bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white border hairline select-none shadow-sm">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-primary opacity-[0.08] dark:opacity-[0.15] blur-[90px]" />
        <div className="absolute -bottom-8 -left-8 h-44 w-44 rounded-full bg-primary opacity-[0.05] dark:opacity-[0.08] blur-[60px]" />
      </div>

      {/* Top bar */}
      <div className="relative flex items-center justify-between px-8 pt-8">
        <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-400 dark:text-white/40 font-medium">KitchenFit · Inspiration</span>
        <span className="chip !bg-primary/10 !border-primary/20 !text-primary text-[10px]">
          {q.tag}
        </span>
      </div>

      {/* Quote body */}
      <div
        className="relative flex-1 flex flex-col justify-center px-8 py-10 transition-opacity duration-500"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {/* Big decorative quote mark */}
        <span className="absolute top-6 left-7 font-serif text-[120px] leading-none text-zinc-100 dark:text-white/5 pointer-events-none select-none" aria-hidden>
          "
        </span>

        <p className="font-serif text-[clamp(22px,3.5vw,38px)] leading-[1.15] text-balance text-zinc-900 dark:text-white relative z-10">
          "{q.text}"
        </p>
        <p className="mt-6 text-[12px] uppercase tracking-[0.24em] text-primary font-medium">
          — {q.author}
        </p>
      </div>

      {/* Dot nav */}
      <div className="relative flex items-center gap-2.5 px-8 pb-8">
        {quotes.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Quote ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${i === index
              ? "h-2 w-6 bg-primary"
              : "h-2 w-2 bg-zinc-200 hover:bg-zinc-300 dark:bg-white/20 dark:hover:bg-white/40"
              }`}
          />
        ))}
        <span className="ml-auto text-[11px] tabular text-zinc-400 dark:text-white/30 font-medium">
          {index + 1} / {quotes.length}
        </span>
      </div>
    </div>
  );
}

