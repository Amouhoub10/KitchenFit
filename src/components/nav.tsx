import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-provider";
import logo from "@/assets/logo.jpg";

type NavProps = {
  pathname: string;
  navigate: (to: string) => void;
};

const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "Repas", href: "#repas" },
  { label: "Commande sur mesure", href: "/custom-order" },
  { label: "Calculateur", href: "#calculateur" },
  { label: "Livraison", href: "#livraison" },
];

export function Nav({ pathname, navigate }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);

    if (href.startsWith("/")) {
      navigate(href);
      return;
    }

    if (pathname !== "/") {
      navigate(`/${href}`);
      return;
    }

    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b hairline bg-background/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-6 lg:px-10">
        <a href="/" className="shrink-0" onClick={(event) => { event.preventDefault(); handleNavClick("/"); }}>
          <img src={logo} alt="KitchenFit" className="h-10 w-10 rounded-full border-2 border-primary object-cover" />
        </a>

        <nav className="hidden flex-1 items-center justify-center gap-9 text-[13px] text-muted-foreground md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(link.href);
              }}
              aria-current={pathname === "/custom-order" && link.href === "/custom-order" ? "page" : undefined}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href="/custom-order"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick("/custom-order");
            }}
            className="hidden items-center gap-2 rounded-full border border-primary px-4 py-2 text-[13px] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
          >
            Commander sur mesure
            <span aria-hidden>→</span>
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((current) => !current)}
            className="flex h-10 w-10 items-center justify-center rounded-full border hairline text-foreground transition-colors hover:bg-muted md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 top-16 z-40 border-b hairline bg-background/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          menuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-[1400px] flex-col gap-1 px-6 py-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(link.href);
              }}
              className="rounded-lg px-3 py-3 text-[15px] text-foreground transition-colors hover:bg-muted"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/custom-order"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick("/custom-order");
            }}
            className="mt-2 justify-center rounded-full border border-primary bg-primary px-4 py-3 text-center text-primary-foreground transition-colors hover:opacity-95"
          >
            Commander sur mesure
            <span aria-hidden>→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
