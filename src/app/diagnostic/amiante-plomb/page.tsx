import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { CheckCircle2, ArrowRight, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Diagnostic Amiante & Plomb (CREP) — Devis gratuit | DiagImmo",
  description:
    "Diagnostics Amiante (EMAPA) et Plomb (CREP) pour vente ou location. Obligatoire selon l'année de construction. Diagnostiqueurs certifiés. Devis gratuit sous 24h.",
};

export default function AmiantePlombPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <div className="space-y-5 text-white">
              <Badge className="bg-orange-500/20 text-orange-200 border-orange-400/30">
                Obligatoire selon l&apos;année de construction
              </Badge>
              <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">
                Diagnostics{" "}
                <span className="text-blue-300">Amiante & Plomb</span>
              </h1>
              <p className="text-blue-100 leading-relaxed">
                L&apos;amiante et le plomb sont deux substances dangereuses réglementées.
                Selon l&apos;année de construction de votre bien, ces diagnostics peuvent
                être obligatoires pour la vente ou la location.
              </p>

              {/* Conditions */}
              <div className="space-y-3">
                <div className="rounded-lg bg-white/10 p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-blue-300" />
                    <span className="font-semibold text-sm">Amiante (EMAPA)</span>
                    <Badge className="bg-orange-500/30 text-orange-200 text-xs">Avant 01/07/1997</Badge>
                  </div>
                  <p className="text-sm text-blue-200">
                    Recherche de matériaux amiantés (flocages, dalles, toiture fibrociment...).
                    Validité illimitée si négatif.
                  </p>
                </div>
                <div className="rounded-lg bg-white/10 p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-red-300" />
                    <span className="font-semibold text-sm">Plomb — CREP</span>
                    <Badge className="bg-red-500/30 text-red-200 text-xs">Avant 01/01/1949</Badge>
                  </div>
                  <p className="text-sm text-blue-200">
                    Constat de Risque d&apos;Exposition au Plomb dans les peintures.
                    Illimitée si négatif, 1 an si positif (vente).
                  </p>
                </div>
              </div>

              <ul className="space-y-2">
                {[
                  "Diagnostiqueurs certifiés section 6",
                  "Rapport détaillé par zone et matériau",
                  "Conformité loi santé publique",
                  "Valable pour vente et location",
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
                <h2 className="text-lg font-bold">Devis Amiante & Plomb gratuit</h2>
                <p className="text-sm text-muted-foreground mt-1">Réponse sous 24h</p>
              </div>
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="container mx-auto max-w-4xl px-4 space-y-8">
          <h2 className="text-2xl font-bold">Amiante vs Plomb : quelles différences ?</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="p-6 space-y-3">
                <h3 className="font-bold text-lg">Diagnostic Amiante</h3>
                <Badge variant="secondary">Permis avant 01/07/1997</Badge>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  L&apos;amiante a été interdit en France le 1er juillet 1997. Tout logement
                  dont le permis de construire est antérieur à cette date doit faire
                  l&apos;objet d&apos;une recherche d&apos;amiante. Le diagnostic est réalisé par un
                  opérateur certifié section 6 (Cofrac).
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Vente : obligatoire</li>
                  <li>• Location : parties communes (copropriété)</li>
                  <li>• Validité : illimitée si négatif</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-3">
                <h3 className="font-bold text-lg">CREP — Plomb</h3>
                <Badge variant="secondary">Construction avant 01/01/1949</Badge>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Le Constat de Risque d&apos;Exposition au Plomb (CREP) recherche la
                  présence de plomb dans les peintures anciennes. Il concerne les
                  logements construits avant le 1er janvier 1949. En cas de résultat
                  positif, des travaux peuvent être recommandés.
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Vente : obligatoire</li>
                  <li>• Location : obligatoire si avant 1949</li>
                  <li>• Validité : illimitée si négatif / 1 an si positif</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Separator />

          <div className="rounded-xl bg-blue-50 border border-blue-200 p-6 text-center space-y-4">
            <h3 className="font-bold text-lg">Obtenez votre devis Amiante & Plomb</h3>
            <p className="text-muted-foreground text-sm">Service gratuit — 3 devis sous 24h</p>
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
