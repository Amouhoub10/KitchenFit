import { ThemeToggle } from "./theme-provider";

export function Footer() {
  return (
    <footer className="border-t hairline pt-20 pb-10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid lg:grid-cols-2 gap-14">
        <div>
          <div className="flex items-baseline gap-0 text-[28px] leading-none">
            <span className="italic font-serif">kitchen</span>
            <span className="font-sans font-bold">Fit</span>
            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-primary" />
          </div>
          <p className="mt-5 max-w-[36ch] text-[15px] text-muted-foreground text-pretty">
            Repas healthy, livrés. Macros calculées. Gagne du temps, mange mieux.
          </p>
          <a href="#" className="mt-6 inline-flex items-center gap-2 text-[13px] hover:text-primary transition-colors">
            <span className="h-1 w-1 rounded-full bg-primary" /> @kitchen_fit_
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
          <Col title="Produit" items={["Programmes", "Repas", "Calculateur", "Livraison"]} />
          <Col title="Maison"  items={["À propos", "Chefs", "Carrières", "Presse"]} />
          <div>
            <div className="micro-label mb-4">Newsletter</div>
            <form className="flex gap-2">
              <input
                placeholder="ton@email.com"
                className="flex-1 h-10 px-3 rounded-md border hairline bg-transparent text-[13px] focus:outline-none focus:border-primary"
              />
              <button className="h-10 px-3 rounded-md border hairline text-[13px] hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                →
              </button>
            </form>
            <p className="mt-3 text-[11px] text-muted-foreground">1 email / mois. Zero spam.</p>
          </div>
        </div>
      </div>

      <div className="mt-16 border-t hairline pt-6">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4 text-[12px] text-muted-foreground">
          <div className="flex flex-wrap gap-5">
            <span>© 2026 KitchenFit</span>
            <a href="#" className="hover:text-foreground">Mentions légales</a>
            <a href="#" className="hover:text-foreground">CGV</a>
            <a href="#" className="hover:text-foreground">Confidentialité</a>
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
