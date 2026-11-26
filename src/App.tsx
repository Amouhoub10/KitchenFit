import { useEffect } from "react";
import { CartProvider } from "@/components/cart-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { PageLoader } from "@/components/page-loader";
import { Nav } from "@/components/nav";
import { GlobalCart } from "@/components/global-cart";
import { HomePage } from "@/pages/home-page";
import { CustomOrderPage } from "@/pages/custom-order-page";
import { useSpaRouter } from "@/hooks/use-spa-router";

function AppShell() {
  const { pathname, hash, navigate, isHome, isCustomOrderPage } = useSpaRouter();

  useEffect(() => {
    const targetId = hash.startsWith("#") ? hash.slice(1) : "";

    if (isHome && targetId) {
      const target = document.getElementById(targetId);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [hash, isHome, pathname]);

  const showHomePage = isHome || !isCustomOrderPage;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Nav pathname={pathname} navigate={navigate} />
      {showHomePage ? <HomePage navigate={navigate} /> : null}
      {isCustomOrderPage ? <CustomOrderPage navigate={navigate} /> : null}
      <GlobalCart />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <PageLoader />
        <AppShell />
      </CartProvider>
    </ThemeProvider>
  );
}
