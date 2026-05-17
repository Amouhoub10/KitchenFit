import { Link } from "@tanstack/react-router";
import { ThemeToggle } from "./theme-provider";
import { useEffect, useState } from "react";

const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "Repas", href: "#repas" },
  { label: "Calculateur", href: "#calculateur" },
  { label: "Livraison", href: "#livraison" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-background/70 border-b hairline" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-baseline gap-0 text-[22px] leading-none">
          <span className="italic font-serif tracking-tight">kitchen</span>
          <span className="font-sans font-bold tracking-tight">Fit</span>
          <span className="ml-1 h-1.5 w-1.5 rounded-full bg-primary align-middle" />
        </Link>

        <nav className="hidden md:flex items-center gap-9 text-[13px] text-muted-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#programmes"
            className="ghost-btn text-foreground !py-2 !px-4 text-[13px]"
          >
            Commander
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </header>
  );
}
