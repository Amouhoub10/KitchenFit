import { ThemeToggle } from "./theme-provider";

export function Footer() {
  return (
    <footer className="border-t hairline pt-16 pb-10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="flex items-baseline gap-0 text-[28px] leading-none">
            <span className="italic font-serif">kitchen</span>
            <span className="font-sans font-bold">Fit</span>
            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-primary" />
          </div>
          <p className="mt-5 max-w-[36ch] text-[15px] text-muted-foreground text-pretty">
            Repas healthy, livrés. Macros calculées. Gagne du temps, mange mieux.
          </p>
          <div className="mt-6">
            <p className="text-[13px] text-muted-foreground mb-3 flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-primary" /> Abonnez-vous sur nos réseaux sociaux
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://glovoapp.com/ma/fr/tanger/kitchenfit-tanger"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center h-10 w-10 rounded-full bg-[#FFC244] text-[#00A082] transition-transform hover:-translate-y-1 shadow-sm"
                aria-label="Glovo"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 14h-7v-2h7v2zm-3.5-3.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </a>
              <a
                href="https://wa.me/212785230880"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center h-10 w-10 rounded-full bg-[#25D366] text-white transition-transform hover:-translate-y-1 shadow-sm"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/kitchen_fit_"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white transition-transform hover:-translate-y-1 shadow-sm"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@kitchenfit_"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center h-10 w-10 rounded-full border hairline text-foreground transition-transform hover:-translate-y-1 hover:bg-surface-2 shadow-sm"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.78-1.15 5.54-3.33 7.39-2.2 1.87-5.32 2.6-8.15 1.95-3.04-.69-5.59-2.9-6.52-5.88-.93-2.98-.3-6.27 1.63-8.68 1.92-2.4 5.09-3.56 8.08-3.04v4.06c-1.39-.53-3.1-.21-4.22.75-1.11.96-1.6 2.5-1.32 3.96.28 1.45 1.34 2.68 2.72 3.12 1.37.44 2.95.12 4.02-.85 1.05-.96 1.61-2.4 1.6-3.86.01-6.79 0-13.58.01-20.37z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <Col title="Produit" items={["Programmes", "Repas", "Calculateur", "Livraison"]} />
        </div>
      </div>

      <div className="mt-16 border-t hairline pt-6">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4 text-[12px] text-muted-foreground">
          <div className="flex flex-wrap gap-5">
            <span>© {new Date().getFullYear()} KitchenFit </span>
            <span>Tous droits réservés</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="micro-label">Thème</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}

function Col({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="micro-label mb-4">{title}</div>
      <ul className="space-y-3 text-[14px]">
        {items.map((i) => (
          <li key={i}><a href="#" className="hover:text-primary transition-colors">{i}</a></li>
        ))}
      </ul>
    </div>
  );
}
