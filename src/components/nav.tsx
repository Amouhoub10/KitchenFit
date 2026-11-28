
import { ThemeToggle } from "./theme-provider";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";

type NavProps = {
  pathname: string;
  navigate: (to: string) => void;
};

const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "Repas", href: "#repas" },
  { label: "Customized Order", href: "/custom-order" },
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

    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-xl bg-background/70 border-b hairline" : "border-b border-transparent"
        }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <a
          href="/"
          className="shrink-0 flex items-center"
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);
            navigate("/");
          }}
        >
          <img src={logo} alt="KitchenFit" className="h-10 w-10 rounded-full object-cover border-2 border-primary" />
        </a>

        <nav className="hidden md:flex items-center justify-center gap-9 text-[13px] text-muted-foreground flex-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(l.href);
              }}
              className="hover:text-foreground transition-colors whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <ThemeToggle />
          <a
            href="#repas"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#programmes");
            }}
            className="hidden sm:inline-flex ghost-btn text-foreground !py-2 !px-4 text-[13px]"
          >
            Commander
            <span aria-hidden>→</span>
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border hairline text-foreground hover:bg-muted transition-colors"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden fixed inset-x-0 top-16 z-40 border-b hairline bg-background/95 backdrop-blur-xl transition-all duration-300 ${menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
      >
        <nav className="mx-auto max-w-[1400px] px-6 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(l.href);
              }}
              className="rounded-lg px-3 py-3 text-[15px] text-foreground hover:bg-muted transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#repas"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#repas");
            }}
            className="mt-2 ghost-btn justify-center bg-primary text-primary-foreground border-primary !py-3"
          >
            Commander
            <span aria-hidden>→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
