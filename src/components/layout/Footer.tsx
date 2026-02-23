import Link from "next/link";
import { Home } from "lucide-react";
import { getVillesPopulaires } from "@/data/villes";

export function Footer() {
  const villesPopulaires = getVillesPopulaires(12);

  return (
    <footer className="border-t border-border bg-muted/30 mt-20">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600 text-white">
                <Home className="h-4 w-4" />
              </div>
              <span>
                Diag<span className="text-blue-600">Immo</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Comparez gratuitement les devis de diagnostiqueurs certifiés
              dans toute la France. Recevez 3 offres sous 24h.
            </p>
            <p className="text-xs text-muted-foreground">
              Diagnostiqueurs certifiés Cofrac
            </p>
          </div>

          {/* Diagnostics */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Diagnostics</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/diagnostic/dpe" className="hover:text-foreground transition-colors">DPE — Diagnostic Énergétique</Link></li>
              <li><Link href="/diagnostic/amiante-plomb" className="hover:text-foreground transition-colors">Amiante & Plomb</Link></li>
              <li><Link href="/diagnostic/loi-carrez" className="hover:text-foreground transition-colors">Loi Carrez</Link></li>
              <li><Link href="/diagnostic/pack-vente" className="hover:text-foreground transition-colors">Pack Vente Complet</Link></li>
            </ul>
          </div>

          {/* Villes */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Principales villes</h3>
            <ul className="grid grid-cols-2 gap-1 text-sm text-muted-foreground">
              {villesPopulaires.map((ville) => (
                <li key={ville.slug}>
                  <Link
                    href={`/diagnostic/${ville.slug}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {ville.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Informations légales</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/mentions-legales" className="hover:text-foreground transition-colors">Mentions légales</Link></li>
              <li><Link href="/politique-confidentialite" className="hover:text-foreground transition-colors">Politique de confidentialité</Link></li>
              <li><Link href="/cgu" className="hover:text-foreground transition-colors">CGU</Link></li>
            </ul>
            <p className="text-xs text-muted-foreground pt-2">
              Service gratuit et sans engagement. Diagnostics réalisés par des
              professionnels certifiés conformément à la réglementation française
              (Code de la Construction et de l&apos;Habitation).
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} DiagImmo — Comparateur de diagnostics immobiliers</p>
          <p>Diagnostiqueurs certifiés • Devis gratuit • Résultat sous 24h</p>
        </div>
      </div>
    </footer>
  );
}
