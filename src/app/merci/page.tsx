import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Clock, Mail, Phone, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Demande envoyée — Merci | DiagImmo",
  description: "Votre demande de devis a bien été reçue. Vous allez recevoir 3 devis de diagnostiqueurs certifiés sous 24h.",
  robots: { index: false, follow: false },
};

export default function MerciPage() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center py-20 bg-gradient-to-b from-blue-50 to-background">
      <div className="container mx-auto max-w-2xl px-4">
        <Card className="border-none shadow-xl">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            {/* Icône succès */}
            <div className="flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
            </div>

            {/* Message principal */}
            <div className="space-y-3">
              <h1 className="text-3xl font-extrabold">Demande bien reçue !</h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Vous allez recevoir{" "}
                <strong className="text-foreground">3 devis de diagnostiqueurs certifiés</strong>{" "}
                dans votre zone sous{" "}
                <strong className="text-foreground">24h</strong>.
              </p>
            </div>

            {/* Étapes suivantes */}
            <div className="space-y-3 text-left">
              <p className="font-semibold text-center text-sm text-muted-foreground uppercase tracking-wide">
                La suite
              </p>
              {[
                {
                  icon: <Mail className="h-5 w-5 text-blue-600" />,
                  title: "Email de confirmation",
                  desc: "Vous recevez un email récapitulatif de votre demande.",
                },
                {
                  icon: <Clock className="h-5 w-5 text-purple-600" />,
                  title: "3 devis sous 24h",
                  desc: "Nos diagnostiqueurs certifiés de votre zone vous contactent.",
                },
                {
                  icon: <Phone className="h-5 w-5 text-green-600" />,
                  title: "Choisissez votre pro",
                  desc: "Comparez les offres et planifiez votre intervention.",
                },
              ].map((step) => (
                <div key={step.title} className="flex items-start gap-4 rounded-lg bg-muted/50 p-4">
                  <div className="shrink-0 mt-0.5">{step.icon}</div>
                  <div>
                    <p className="font-semibold text-sm">{step.title}</p>
                    <p className="text-muted-foreground text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Retour accueil */}
            <Button asChild className="bg-blue-600 hover:bg-blue-700 w-full h-12">
              <Link href="/">
                Retour à l&apos;accueil
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
