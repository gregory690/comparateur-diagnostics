import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { CheckCircle2, ArrowRight, Package } from "lucide-react";
import { PACKS } from "@/data/diagnostics";
import { DIAGNOSTICS } from "@/data/diagnostics";

export const metadata: Metadata = {
  title: "Pack Vente Diagnostics Immobiliers — DDT complet | Devis gratuit | DiagImmo",
  description:
    "Obtenez un devis pour le Dossier de Diagnostics Techniques (DDT) complet pour la vente de votre bien. DPE, Amiante, Plomb, Carrez, Gaz, Electricité, ERP. Comparatif gratuit.",
};

export default function PackVentePage() {
  const packAppart = PACKS["pack-vente-appartement"];
  const packMaison = PACKS["pack-vente-maison"];
  const packLocation = PACKS["pack-location"];

  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <div className="space-y-5 text-white">
              <Badge className="bg-green-500/20 text-green-200 border-green-400/30">
                DDT complet — Meilleur rapport qualité-prix
              </Badge>
              <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">
                Pack Vente —{" "}
                <span className="text-blue-300">DDT Complet</span>
              </h1>
              <p className="text-blue-100 leading-relaxed">
                Le Dossier de Diagnostics Techniques (DDT) regroupe tous les diagnostics
                obligatoires pour la vente de votre bien. En commandant un pack,
                vous bénéficiez généralement d&apos;un tarif préférentiel.
              </p>

              <div className="flex items-center gap-2 rounded-lg bg-green-500/20 border border-green-400/30 px-4 py-3">
                <Package className="h-5 w-5 text-green-300 shrink-0" />
                <p className="text-sm text-green-100">
                  <strong>Économie moyenne :</strong> jusqu&apos;à 30 % par rapport au cumul
                  de diagnostics individuels
                </p>
              </div>

              <ul className="space-y-2">
                {[
                  "Un seul diagnostiqueur, une seule intervention",
                  "Rapport unique remis le jour même",
                  "Tarif groupé avantageux",
                  "Valable pour le compromis et l'acte authentique",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-blue-100">
                    <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-2xl md:p-8">
              <div className="mb-5">
                <h2 className="text-lg font-bold">Devis Pack Vente gratuit</h2>
                <p className="text-sm text-muted-foreground mt-1">Réponse sous 24h</p>
              </div>
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="container mx-auto max-w-5xl px-4 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">Contenu des packs diagnostics</h2>
            <p className="text-muted-foreground">Adapté à votre type de bien</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[packAppart, packMaison, packLocation].map((pack) => (
              <Card key={pack.label} className="border-2 hover:border-blue-400 transition-colors">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="font-bold">{pack.label}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{pack.description}</p>
                  </div>
                  <ul className="space-y-1.5">
                    {pack.diagnostics.map((id) => (
                      <li key={id} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" />
                        <span>{DIAGNOSTICS[id].nomCourt}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href="/#devis">
                      Obtenir ce devis
                      <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="rounded-xl bg-blue-50 border border-blue-200 p-6 text-center space-y-4">
            <h3 className="font-bold text-lg">
              Besoin d&apos;un pack sur mesure ?
            </h3>
            <p className="text-muted-foreground text-sm">
              Remplissez le formulaire et nos diagnostiqueurs vous proposeront
              un pack adapté à votre bien et votre situation.
            </p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/#devis">
                Comparer les devis maintenant
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
