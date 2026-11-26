import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Calculator } from "@/components/calculator";
import { MealGrid } from "@/components/meal-grid";
import { Numbers } from "@/components/numbers";
import { DeliveryMap } from "@/components/delivery-map";
import { Footer } from "@/components/footer";
import { CustomOrderCta } from "@/components/custom-order-cta";

type HomePageProps = {
  navigate: (to: string) => void;
};

export function HomePage({ navigate }: HomePageProps) {
  return (
    <main>
      <Hero onOpenCustomOrder={() => navigate("/custom-order")} />
      <HowItWorks />
      <Calculator />
      <MealGrid />
      <CustomOrderCta onOpenCustomOrder={() => navigate("/custom-order")} />
      <Numbers />
      <DeliveryMap />
      <Footer />
    </main>
  );
}
