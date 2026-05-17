import { createFileRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/components/theme-provider";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { MealGrid } from "@/components/meal-grid";
import { Numbers } from "@/components/numbers";
import { Calculator } from "@/components/calculator";
import { DeliveryMap } from "@/components/delivery-map";
import { Footer } from "@/components/footer";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "KitchenFit — Repas healthy livrés, macros calculées" },
      {
        name: "description",
        content:
          "Repas healthy livrés en 24h. Macros calculées, recettes performance. Gagne du temps, mange mieux.",
      },
      { property: "og:title", content: "KitchenFit — Repas healthy livrés" },
      {
        property: "og:description",
        content: "Tes macros, nos recettes. Livré en 24h. Prêt en 3 minutes.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
});

function Landing() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <Nav />
        <main>
          <Hero />
          <HowItWorks />
          <MealGrid />
          <Numbers />
          <Calculator />
          <DeliveryMap />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
