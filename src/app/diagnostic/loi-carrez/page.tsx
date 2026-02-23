import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { CheckCircle2, ArrowRight, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Diagnostic Loi Carrez — Mesurage superficie | Devis gratuit | DiagImmo",
  description:
    "Le mesurage Loi Carrez est obligatoire pour la vente de tout lot en copropriété. Faites mesurer votre surface privative par un diagnostiqueur certifié. Devis gratuit.",
};

export default function LoiCarrezPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <div className="space-y-5 text-white">
              <Badge className="bg-purple-500/20 text-purple-200 border-purple-400/30">
                Obligatoire — Vente en copropriété
              </Badge>
              <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">
                Mesurage <span className="text-blue-300">Loi Carrez</span>
              </h1>
              <p className="text-blue-100 leading-relaxed">
                La Loi Carrez impose la mention de la surface privative dans tout
                acte de vente d&apos;un lot en copropriété. Une erreur de plus de 5 %
                engage la responsabilité du vendeur.
              </p>
              <ul className="space-y-2">
                {[
                  "Obligatoire pour tout lot en copropriété",
                  "Hors caves, parkings, surfaces < 1,80 m",
                  "Validité permanente (sauf travaux)",
                  "Erreur > 5 % = action en diminution de prix",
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
                <h2 className="text-lg font-bold">Devis Loi Carrez gratuit</h2>
                <p className="text-sm text-muted-foreground mt-1">Réponse sous 24h</p>
              </div>
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="container mx-auto max-w-4xl px-4 space-y-8">
          <h2 className="text-2xl font-bold">Tout savoir sur la Loi Carrez</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { title: "Ce qui est inclus", items: ["Pièces de vie (salon, chambres)", "Cuisine, salle de bain", "Couloirs et dégagements", "Surfaces avec hauteur ≥ 1,80 m"] },
              { title: "Ce qui est exclu", items: ["Caves et sous-sols non aménagés", "Garages et parkings", "Balcons, terrasses, loggias", "Surfaces < 1,80 m de hauteur"] },
            ].map((section) => (
              <Card key={section.title}>
                <CardContent className="p-5 space-y-3">
                  <h3 className="font-bold">{section.title}</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex gap-3 rounded-lg bg-amber-50 border border-amber-200 px-4 py-4">
            <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-amber-900 text-sm">Loi Carrez vs Loi Boutin</p>
              <p className="text-sm text-amber-800">
                La Loi Carrez concerne la <strong>vente</strong> en copropriété.
                La Loi Boutin concerne la <strong>location</strong> (surface habitable).
                Ce sont deux mesurages distincts avec des règles de calcul différentes.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/#devis">
                Obtenir mon devis Loi Carrez
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
