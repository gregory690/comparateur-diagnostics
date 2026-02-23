import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { JsonLd, localBusinessJsonLd, faqJsonLd } from "@/components/seo/JsonLd";
import { DIAGNOSTICS } from "@/data/diagnostics";
import { getVillesPopulaires } from "@/data/villes";
import {
  CheckCircle2,
  Star,
  Shield,
  Zap,
  Users,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "DiagImmo — Comparez 3 devis diagnostics immobiliers | Gratuit, sous 24h",
  description:
    "Obtenez et comparez 3 devis de diagnostiqueurs immobiliers certifiés dans votre ville. DPE, Amiante, Plomb, Carrez, Gaz, Électricité. Service gratuit, réponse sous 24h.",
};

const AVANTAGES = [
  { icon: <Zap className="h-5 w-5 text-yellow-500" />, title: "Rapide", desc: "3 devis reçus sous 24h" },
  { icon: <Shield className="h-5 w-5 text-green-500" />, title: "Certifié", desc: "Diagnostiqueurs Cofrac agréés" },
  { icon: <CheckCircle2 className="h-5 w-5 text-blue-500" />, title: "Gratuit", desc: "Service 100% sans engagement" },
  { icon: <Users className="h-5 w-5 text-purple-500" />, title: "Comparatif", desc: "3 professionnels en concurrence" },
];

const FAQS = [
  {
    question: "Quels diagnostics sont obligatoires pour vendre un appartement ?",
    answer:
      "Pour la vente d'un appartement, le Dossier de Diagnostics Techniques (DDT) comprend obligatoirement : le DPE, le diagnostic Amiante (si avant 1997), le CREP Plomb (si avant 1949), le mesurage Loi Carrez (en copropriété), l'état des installations gaz et électricité (si > 15 ans), l'ERP et le diagnostic Termites (selon zone). Un diagnostiqueur certifié vous précisera la liste exacte selon votre situation.",
  },
  {
    question: "Combien coûte un diagnostic immobilier ?",
    answer:
      "Le prix d'un diagnostic immobilier varie selon le type, la surface et la ville. Un DPE seul coûte entre 100 et 250 €. Un pack vente complet (tous diagnostics) est généralement compris entre 300 et 600 €. En comparant plusieurs devis, vous pouvez économiser jusqu'à 30 % sur le prix total.",
  },
  {
    question: "Combien de temps sont valables les diagnostics immobiliers ?",
    answer:
      "La durée de validité varie selon le diagnostic : DPE = 10 ans, Termites = 6 mois, ERP = 6 mois, Gaz et Électricité = 3 ans, Assainissement = 3 ans, Loi Carrez = permanente (sauf travaux), Plomb = illimité si négatif. Il est important de vérifier que vos diagnostics ne sont pas expirés avant de mettre votre bien en vente ou en location.",
  },
  {
    question: "Les diagnostics sont-ils obligatoires pour une location ?",
    answer:
      "Oui, pour la mise en location, le bailleur doit fournir : le DPE (obligatoire et opposable), le CREP Plomb (si avant 1949), l'état des installations gaz et électricité (si > 15 ans), l'ERP, et le mesurage Loi Boutin (surface habitable). Depuis le 1er janvier 2025, les logements classés G sont interdits à la location.",
  },
];

export default function HomePage() {
  const villesPopulaires = getVillesPopulaires(8);
  const diagnosticsList = Object.values(DIAGNOSTICS).slice(0, 6);

  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={faqJsonLd(FAQS)} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        id="devis"
        className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 py-16 md:py-24"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto max-w-7xl px-4 relative">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            {/* Texte hero */}
            <div className="space-y-6 text-white">
              <Badge className="bg-blue-500/20 text-blue-200 border-blue-400/30 text-sm">
                ✓ Service 100% gratuit & sans engagement
              </Badge>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
                Comparez{" "}
                <span className="text-blue-300">3 devis</span> de
                diagnostics immobiliers{" "}
                <span className="text-blue-300">sous 24h</span>
              </h1>
              <p className="text-lg text-blue-100 leading-relaxed">
                DPE, Amiante, Plomb, Loi Carrez, Gaz, Électricité…
                Obtenez les meilleures offres de diagnostiqueurs certifiés
                Cofrac dans votre ville.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {AVANTAGES.map((a) => (
                  <div key={a.title} className="flex items-center gap-2.5 rounded-lg bg-white/10 px-3 py-2.5">
                    {a.icon}
                    <div>
                      <p className="font-semibold text-sm">{a.title}</p>
                      <p className="text-xs text-blue-200">{a.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2">
                  {["J", "M", "S", "A"].map((letter) => (
                    <div
                      key={letter}
                      className="h-8 w-8 rounded-full border-2 border-blue-700 bg-blue-400 flex items-center justify-center text-xs font-bold text-white"
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs text-blue-200">+2 400 propriétaires satisfaits</p>
                </div>
              </div>
            </div>

            {/* Formulaire */}
            <div className="rounded-2xl bg-white p-6 shadow-2xl md:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-foreground">
                  Obtenez vos 3 devis gratuits
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  2 minutes — Réponse garantie sous 24h
                </p>
              </div>
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── Comment ça marche ─────────────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Comment ça marche ?</h2>
            <p className="text-muted-foreground mt-2">Simple, rapide, gratuit</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Décrivez votre bien",
                desc: "Indiquez le type de bien, les diagnostics souhaités, la surface et votre ville en 2 minutes.",
                color: "bg-blue-600",
              },
              {
                step: "2",
                title: "On sélectionne pour vous",
                desc: "Notre réseau de diagnostiqueurs certifiés dans votre zone reçoit votre demande.",
                color: "bg-purple-600",
              },
              {
                step: "3",
                title: "Recevez 3 devis",
                desc: "Comparez les offres et choisissez le diagnostiqueur qui vous convient. Sous 24h.",
                color: "bg-green-600",
              },
            ].map((item) => (
              <Card key={item.step} className="border-none shadow-md">
                <CardContent className="p-6 space-y-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${item.color} text-white font-bold text-lg`}
                  >
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* ── Diagnostics ───────────────────────────────────────────────────── */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Tous les diagnostics immobiliers</h2>
            <p className="text-muted-foreground mt-2">
              Conformément à la réglementation française (CCH, Code Santé Publique)
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {diagnosticsList.map((d) => (
              <Card key={d.id} className="border hover:shadow-md transition-shadow">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold">{d.nomCourt}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {d.validite}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {d.description.split(".")[0]}.
                  </p>
                  {d.conditionNote && (
                    <p className="text-xs text-blue-600">→ {d.conditionNote}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/#devis">
                Obtenir mes devis gratuits
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Separator />

      {/* ── Villes ────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Diagnostics immobiliers par ville</h2>
            <p className="text-muted-foreground mt-2">
              Diagnostiqueurs certifiés dans toute la France
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {villesPopulaires.map((ville) => (
              <Link
                key={ville.slug}
                href={`/diagnostic/${ville.slug}`}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-blue-50 hover:border-blue-400 hover:text-blue-700 transition-colors"
              >
                {ville.nom}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Questions fréquentes</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <Card key={i} className="border">
                <CardContent className="p-6 space-y-2">
                  <h3 className="font-bold text-base">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA final ─────────────────────────────────────────────────────── */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto max-w-3xl px-4 text-center space-y-6">
          <h2 className="text-3xl font-bold">Prêt à comparer les devis ?</h2>
          <p className="text-blue-100 text-lg">
            Service gratuit, sans engagement. 3 devis de diagnostiqueurs
            certifiés Cofrac dans votre ville, sous 24h.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-blue-700 hover:bg-blue-50 font-bold text-base h-12 px-8"
          >
            <Link href="/#devis">
              Obtenir mes 3 devis gratuits
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
