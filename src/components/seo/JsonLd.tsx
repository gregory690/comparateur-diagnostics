type JsonLdProps = {
  data: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function localBusinessJsonLd(ville?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "DiagImmo — Comparateur de diagnostics immobiliers",
    description: `Comparez gratuitement les devis de diagnostiqueurs immobiliers certifiés${ville ? ` à ${ville}` : " en France"}. DPE, Amiante, Plomb, Carrez et plus.`,
    url: "https://diagimmo.fr",
    telephone: "+33123456789",
    priceRange: "€€",
    areaServed: ville ?? "France",
    serviceType: "Diagnostic immobilier",
  };
}

export function faqJsonLd(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
