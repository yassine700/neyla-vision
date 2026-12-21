import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navLinks } from "../../data/site";
import logo from "../../assets/neyla-logo.webp";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "border-b border-white/10 bg-gradient-to-b from-background/80 to-transparent"
      }`}
    >
      <nav
        className={`mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 transition-all duration-300 ${
          scrolled ? "py-1" : "py-3"
        }`}
      >
        <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
          <img
            src={logo}
            alt="Neyla Production"
            width={512}
            height={512}
            className={`w-auto origin-left transition-all duration-300 ${
              // Le fichier du logo a beaucoup de marge transparente : on la « rentre » avec des marges négatives.
              scrolled ? "-my-5 h-20 md:-my-6 md:h-24" : "-my-6 h-24 md:-my-8 md:h-28"
            }`}
          />
        </Link>

        <ul className="hidden items-center gap-4 lg:flex 2xl:gap-6">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "text-foreground border-primary" }}
                inactiveProps={{ className: "text-muted-foreground border-transparent" }}
                className="border-b-2 pb-1 font-display text-[11px] font-medium tracking-[0.1em] whitespace-nowrap uppercase transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="btn-ghost hidden px-5 py-2.5 text-[13px] hover:border-primary sm:inline-flex lg:hidden xl:inline-flex"
          >
            <span className="rec-dot" /> Demandez un devis
          </Link>
          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-border lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex w-full max-w-7xl flex-col px-5 py-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: link.to === "/" }}
                  activeProps={{ className: "text-primary" }}
                  className="block border-b border-border py-3 font-display text-sm tracking-[0.18em] uppercase"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
