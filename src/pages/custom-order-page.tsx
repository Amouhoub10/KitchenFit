import { ArrowLeft, Sparkles } from "lucide-react";
import { Footer } from "@/components/footer";
import { CustomOrder } from "@/components/custom-order";
import { DeliveryMap } from "@/components/delivery-map";

type CustomOrderPageProps = {
  navigate: (to: string) => void;
};

export function CustomOrderPage({ navigate }: CustomOrderPageProps) {
  return (
    <main className="pt-16">
      <section className="relative overflow-hidden border-b hairline bg-surface py-20 lg:py-24">
        <div className="absolute inset-0 dot-grid opacity-35" aria-hidden />
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="micro-label">Page dédiée</div>
              <h1 className="mt-4 text-[clamp(36px,5vw,68px)] leading-[0.94] font-serif text-balance">
                Compose ton plat sur mesure sans mélanger avec le menu classique
              </h1>
              <p className="mt-4 max-w-[58ch] text-[15px] leading-7 text-muted-foreground text-pretty">
                Cette page regroupe uniquement la commande personnalisée. Tu gardes le même panier que sur la page
                d’accueil, avec les articles classiques et les assiettes sur mesure synchronisés.
              </p>
            </div>

            <div className="rounded-[26px] border hairline bg-background p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="ghost-btn border-primary/25 text-foreground hover:bg-primary hover:text-primary-foreground"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Retour à l’accueil
                </button>
                <span className="chip !bg-primary/10 !text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  Panier persistant
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Tes articles restent enregistrés quand tu changes de page ou quand tu reviens plus tard.
              </p>
            </div>
          </div>
        </div>
      </section>
      <CustomOrder />
      <DeliveryMap />
      <Footer />
    </main>
  );
}
