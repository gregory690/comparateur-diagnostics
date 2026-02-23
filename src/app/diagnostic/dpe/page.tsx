import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { JsonLd, faqJsonLd } from "@/components/seo/JsonLd";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Diagnostic de Performance Énergétique (DPE) — Devis gratuit | DiagImmo",
  description:
    "Obtenez un devis pour votre DPE (Diagnostic de Performance Énergétique). Obligatoire pour la vente et la location. Note A à G. Diagnostiqueurs certifiés. Devis sous 24h.",
};

const FAQS = [
  {
    question: "Qu'est-ce que le DPE ?",
    answer:
      "Le Diagnostic de Performance Énergétique (DPE) mesure la consommation d'énergie d'un logement et ses émissions de gaz à effet de serre. Il attribue une note de A (très économe) à G (passoire thermique). Depuis le 1er juillet 2021, le DPE est juridiquement opposable.",
  },
  {
    question: "Le DPE est-il obligatoire ?",
    answer:
      "Oui, le DPE est obligatoire pour toute vente ou mise en location d'un logement en France. Il doit être réalisé par un diagnostiqueur certifié et agréé. Sa durée de validité est de 10 ans.",
  },
  {
    question: "Que se passe-t-il si mon logement est classé G en 2025 ?",
    answer:
      "Depuis le 1er janvier 2025, les logements classés G (consommant plus de 450 kWh/m²/an) sont interdits à la location en France. En 2028, ce sera le tour des logements classés F, puis E en 2034.",
  },
  {
    question: "Combien coûte un DPE ?",
    answer:
      "Le prix d'un DPE varie généralement entre 100 et 250 € selon la surface du logement et la ville. En comparant plusieurs devis, vous obtenez le meilleur tarif parmi des diagnostiqueurs certifiés de votre zone.",
  },
];

const DPE_CLASSES = [
  { note: "A", desc: "≤ 70 kWh/m²/an", color: "bg-green-600", textColor: "text-white" },
  { note: "B", desc: "71–110 kWh/m²/an", color: "bg-green-400", textColor: "text-white" },
  { note: "C", desc: "111–180 kWh/m²/an", color: "bg-yellow-400", textColor: "text-black" },
  { note: "D", desc: "181–250 kWh/m²/an", color: "bg-orange-400", textColor: "text-white" },
  { note: "E", desc: "251–330 kWh/m²/an", color: "bg-orange-500", textColor: "text-white" },
  { note: "F", desc: "331–420 kWh/m²/an", color: "bg-red-500", textColor: "text-white" },
  { note: "G", desc: "> 420 kWh/m²/an", color: "bg-red-800", textColor: "text-white" },
];

export default function DpePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <div className="space-y-5 text-white">
              <Badge className="bg-green-500/20 text-green-200 border-green-400/30">
                Obligatoire — Vente & Location
              </Badge>
              <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">
                Diagnostic de Performance Énergétique{" "}
                <span className="text-blue-300">(DPE)</span>
              </h1>
              <p className="text-blue-100 leading-relaxed">
                Le DPE est obligatoire pour toute vente ou location en France.
                Il mesure la consommation d&apos;énergie et les émissions CO₂ de votre
                logement. Validité 10 ans. Obtenez votre devis en 2 minutes.
              </p>
              <ul className="space-y-2">
                {[
                  "Obligatoire vente ET location",
                  "Validité 10 ans (méthode 3CL-2021)",
                  "Juridiquement opposable depuis 2021",
                  "Audit énergétique requis pour les F et G en vente",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-blue-100">
                    <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Alerte 2025 */}
              <div className="flex gap-2 rounded-lg bg-red-500/20 border border-red-400/30 px-4 py-3">
                <AlertTriangle className="h-4 w-4 text-red-300 shrink-0 mt-0.5" />
                <p className="text-sm text-red-100">
                  <strong>Depuis janvier 2025 :</strong> les logements classés G sont
                  interdits à la location. Vérifiez votre DPE maintenant.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-2xl md:p-8">
              <div className="mb-5">
                <h2 className="text-lg font-bold">Devis DPE gratuit</h2>
                <p className="text-sm text-muted-foreground mt-1">Réponse sous 24h</p>
              </div>
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>

      {/* Échelle DPE */}
      <section className="py-14 bg-background">
        <div className="container mx-auto max-w-4xl px-4 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">L&apos;échelle de notation du DPE</h2>
            <p className="text-muted-foreground">
              De A (performant) à G (passoire thermique)
            </p>
          </div>
          <div className="space-y-2">
            {DPE_CLASSES.map((c) => (
              <div key={c.note} className="flex items-center gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded font-bold text-lg ${c.color} ${c.textColor}`}>
                  {c.note}
                </div>
                <div className="flex-1 h-8 rounded flex items-center px-3 text-sm font-medium bg-muted/50">
                  {c.desc}
                </div>
                {c.note === "G" && (
                  <Badge variant="destructive" className="text-xs shrink-0">
                    Interdit à la location
                  </Badge>
                )}
                {c.note === "F" && (
                  <Badge className="text-xs shrink-0 bg-orange-100 text-orange-700">
                    Interdit en 2028
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 bg-muted/20">
        <div className="container mx-auto max-w-4xl px-4 space-y-8">
          <h2 className="text-2xl font-bold text-center">FAQ — Diagnostic DPE</h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <Card key={i}>
                <CardContent className="p-5 space-y-2">
                  <h3 className="font-bold">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/#devis">
                Obtenir mon devis DPE gratuit
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
