"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, X, Home, Phone } from "lucide-react";

const NAV_LINKS = [
  { href: "/diagnostic/dpe", label: "DPE" },
  { href: "/diagnostic/amiante-plomb", label: "Amiante & Plomb" },
  { href: "/diagnostic/loi-carrez", label: "Loi Carrez" },
  { href: "/diagnostic/pack-vente", label: "Pack Vente" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600 text-white">
            <Home className="h-4 w-4" />
          </div>
          <span className="text-foreground">
            Diag<span className="text-blue-600">Immo</span>
          </span>
          <Badge variant="secondary" className="hidden sm:flex text-xs">
            Gratuit
          </Badge>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA + mobile menu */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+33123456789"
            className="hidden md:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <Phone className="h-4 w-4" />
            <span>01 23 45 67 89</span>
          </a>
          <Button asChild size="sm" className="hidden sm:flex bg-blue-600 hover:bg-blue-700">
            <Link href="/#devis">Devis gratuit</Link>
          </Button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 mt-2">
            <Link href="/#devis" onClick={() => setMenuOpen(false)}>
              Obtenir mes devis gratuits
            </Link>
          </Button>
        </div>
      )}
    </header>
  );
}
