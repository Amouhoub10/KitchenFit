type CustomOrderCtaProps = {
  onOpenCustomOrder: () => void;
};

export function CustomOrderCta({ onOpenCustomOrder }: CustomOrderCtaProps) {
  return (
    <section className="relative overflow-hidden bg-surface py-16 sm:py-20 lg:py-32">
      <div className="absolute inset-0 dot-grid opacity-40" aria-hidden />
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[30px] border hairline bg-background p-5 shadow-sm sm:p-8 lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.04),transparent_50%)]" aria-hidden />
          <div className="relative grid gap-6 md:gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
            <div className="min-w-0">
              <div className="micro-label">Commande sur mesure</div>
              <h2 className="mt-4 max-w-[14ch] text-[clamp(30px,8vw,58px)] leading-[0.98] font-serif text-balance sm:max-w-[16ch] sm:text-[clamp(34px,4.8vw,58px)] lg:max-w-none lg:leading-[0.96]">
                Construis ton assiette idéale, puis ajoute-la directement au panier
              </h2>
              <p className="mt-4 max-w-[56ch] text-[14px] leading-7 text-muted-foreground text-pretty sm:text-[15px]">
                On a séparé la composition personnalisée pour que le menu classique reste clair. Tu peux composer
                ton repas, ajuster les grammes et retrouver tout dans le même panier.
              </p>
            </div>

            <div className="min-w-0 rounded-[24px] border hairline bg-surface/70 p-4 sm:p-6">
              <div className="space-y-3 text-sm leading-6 text-muted-foreground">
                <p>Une seule commande, un seul panier, une seule validation.</p>
                <p>Les plats classiques et les créations sur mesure restent synchronisés.</p>
                <p>Le passage d’une page à l’autre ne supprime rien.</p>
              </div>
              <button
                type="button"
                onClick={onOpenCustomOrder}
                className="ghost-btn btn-cta mt-6 w-full justify-center whitespace-normal text-center bg-primary text-primary-foreground border-primary"
              >
                Ouvrir la page de commande sur mesure
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
