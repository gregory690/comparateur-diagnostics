import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MultiStepForm } from "@/components/forms/MultiStepForm";
import { JsonLd, localBusinessJsonLd } from "@/components/seo/JsonLd";
import { VILLES, getVilleBySlug } from "@/data/villes";
import { DIAGNOSTICS } from "@/data/diagnostics";
import { CheckCircle2, MapPin, ArrowRight } from "lucide-react";

type Props = {
  params: { ville: string };
};

export function generateStaticParams() {
  return VILLES.map((v) => ({ ville: v.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const ville = getVilleBySlug(params.ville);
  if (!ville) return { title: "Ville introuvable" };

  return {
    title: `Diagnostic immobilier ${ville.nom} — Devis gratuit | DiagImmo`,
    description: `Comparez les devis de diagnostiqueurs immobiliers certifiés à ${ville.nom} (${ville.codePostal}). DPE, Amiante, Plomb, Loi Carrez. 3 devis gratuits sous 24h.`,
    keywords: [
      `diagnostic immobilier ${ville.nom}`,
      `DPE ${ville.nom}`,
      `diagnostiqueur ${ville.nom}`,
      `devis diagnostic ${ville.nom}`,
    ],
  };
}

export default function VillePage({ params }: Props) {
  const ville = getVilleBySlug(params.ville);
  if (!ville) notFound();

  const diagnosticsList = Object.values(DIAGNOSTICS).slice(0, 6);

  return (
    <>
      <JsonLd data={localBusinessJsonLd(ville.nom)} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
            <div className="space-y-5 text-white">
              <div className="flex items-center gap-2 text-blue-200 text-sm">
                <MapPin className="h-4 w-4" />
                <span>{ville.nom} — {ville.codePostal} — {ville.departement}</span>
              </div>
              <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">
                Diagnostic immobilier à{" "}
                <span className="text-blue-300">{ville.nom}</span>
              </h1>
              <p className="text-blue-100 text-base leading-relaxed">
                Comparez gratuitement les devis de diagnostiqueurs certifiés à{" "}
                {ville.nom}. DPE, Amiante, Plomb, Loi Carrez, Gaz, Électricité.
                Recevez 3 offres sous 24h.
              </p>
              <ul className="space-y-2">
                {[
                  `Diagnostiqueurs certifiés Cofrac à ${ville.nom}`,
                  "Devis 100% gratuit et sans engagement",
                  "3 offres comparatives sous 24h",
                  "Conformité totale avec la réglementation 2025",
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
                <h2 className="text-lg font-bold text-foreground">
                  Devis diagnostics à {ville.nom}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Gratuit — Réponse sous 24h
                </p>
              </div>
              <MultiStepForm />
            </div>
          </div>
        </div>
      </section>

      {/* Contenu SEO */}
      <section className="py-14 bg-background">
        <div className="container mx-auto max-w-4xl px-4 space-y-10">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">
              Les diagnostics immobiliers obligatoires à {ville.nom}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Que vous vendiez ou mettiez en location votre bien à {ville.nom},
              la loi française impose la réalisation de diagnostics immobiliers.
              Ces documents constituent le Dossier de Diagnostics Techniques (DDT)
              annexé à la promesse de vente ou au bail.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {diagnosticsList.map((d) => (
              <Card key={d.id} className="border">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm">{d.nomCourt}</h3>
                    <Badge variant="secondary" className="text-xs">{d.validite}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {d.description.split(".")[0]}.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">
              Pourquoi comparer les devis à {ville.nom} ?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Les prix des diagnostics immobiliers à {ville.nom} varient
              significativement d&apos;un professionnel à l&apos;autre. En comparant 3 devis,
              vous vous assurez d&apos;obtenir le meilleur rapport qualité-prix tout en
              faisant appel à un diagnostiqueur certifié et agréé Cofrac.
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 border border-blue-200 p-6 space-y-3">
            <h3 className="font-bold text-blue-900">
              Obtenez 3 devis gratuits à {ville.nom}
            </h3>
            <p className="text-sm text-blue-700">
              Service 100% gratuit et sans engagement. Diagnostiqueurs certifiés.
            </p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="#devis">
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
