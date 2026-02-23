import type {
  Diagnostic,
  DiagnosticId,
  TypeBien,
  TypeTransaction,
  AnneeConstruction,
} from "@/types";

// ─── Catalogue complet des diagnostics ──────────────────────────────────────

export const DIAGNOSTICS: Record<DiagnosticId, Diagnostic> = {
  dpe: {
    id: "dpe",
    nom: "Diagnostic de Performance Énergétique",
    nomCourt: "DPE",
    description:
      "Mesure la consommation d'énergie et les émissions de CO₂ du logement. Note de A (très économe) à G (passoire thermique). Juridiquement opposable depuis juillet 2021.",
    validite: "10 ans",
    obligatoire: true,
    conditionnel: false,
  },
  amiante: {
    id: "amiante",
    nom: "État Mentionnant la Présence ou l'Absence d'Amiante (EMAPA)",
    nomCourt: "Amiante",
    description:
      "Recherche de matériaux contenant de l'amiante dans le logement. Concerne les constructions dont le permis de construire a été délivré avant le 1er juillet 1997.",
    validite: "Illimitée si négatif",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Permis de construire avant le 01/07/1997",
  },
  plomb: {
    id: "plomb",
    nom: "Constat de Risque d'Exposition au Plomb (CREP)",
    nomCourt: "Plomb (CREP)",
    description:
      "Détecte la présence de plomb dans les peintures. Obligatoire pour les logements construits avant le 1er janvier 1949.",
    validite: "Illimitée si négatif / 1 an si positif (vente) / 6 ans (location)",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Construction avant le 01/01/1949",
  },
  carrez: {
    id: "carrez",
    nom: "Loi Carrez — Mesurage de la superficie privative",
    nomCourt: "Loi Carrez",
    description:
      "Mesure la surface privative d'un lot en copropriété (hors cave, parking, surface < 1,80 m). Obligatoire pour les ventes en copropriété.",
    validite: "Permanente (sauf travaux modifiant la surface)",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Vente en copropriété uniquement",
  },
  termites: {
    id: "termites",
    nom: "État Relatif à la Présence de Termites",
    nomCourt: "Termites",
    description:
      "Recherche d'insectes xylophages (termites). Obligatoire uniquement dans les zones délimitées par arrêté préfectoral (environ 50 départements).",
    validite: "6 mois",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Zones à risque termites uniquement (arrêté préfectoral)",
  },
  gaz: {
    id: "gaz",
    nom: "État de l'Installation Intérieure de Gaz",
    nomCourt: "Gaz",
    description:
      "Vérifie la sécurité de l'installation de gaz naturel (fuites, CO, risque d'explosion). Concerne les installations de plus de 15 ans.",
    validite: "3 ans",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Installation gaz de plus de 15 ans",
  },
  electricite: {
    id: "electricite",
    nom: "État de l'Installation Intérieure d'Électricité",
    nomCourt: "Électricité",
    description:
      "Évalue la sécurité de l'installation électrique (tableau, mises à la terre, protection). Concerne les installations de plus de 15 ans.",
    validite: "3 ans",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Installation électrique de plus de 15 ans",
  },
  erp: {
    id: "erp",
    nom: "État des Risques et Pollutions (ERP)",
    nomCourt: "ERP",
    description:
      "Informe sur les risques naturels (inondations, séismes), technologiques, miniers, pollution des sols et radon. Concerne presque toutes les communes de France.",
    validite: "6 mois",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Communes couvertes par un plan de prévention des risques",
  },
  assainissement: {
    id: "assainissement",
    nom: "Diagnostic d'Assainissement Non Collectif (ANC)",
    nomCourt: "Assainissement",
    description:
      "Contrôle l'état de la fosse septique et du système de traitement des eaux usées. Concerne les maisons non raccordées au réseau d'assainissement collectif.",
    validite: "3 ans",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Maison non raccordée au réseau collectif",
  },
  boutin: {
    id: "boutin",
    nom: "Mesurage de la Surface Habitable (Loi Boutin)",
    nomCourt: "Loi Boutin",
    description:
      "Mesure la surface habitable à mentionner obligatoirement dans le bail de location. Distinct de la Loi Carrez.",
    validite: "Permanente (sauf travaux)",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Location uniquement",
  },
  bruit: {
    id: "bruit",
    nom: "Nuisances Sonores Aériennes",
    nomCourt: "Bruit aérien",
    description:
      "Informe sur les nuisances sonores liées aux aéroports. Concerne les biens situés dans les zones de bruit (PEB) autour des aéroports.",
    validite: "Renseignement administratif permanent",
    obligatoire: false,
    conditionnel: true,
    conditionNote: "Zones PEB autour des aéroports",
  },
};

// ─── Logique de pré-sélection intelligente ───────────────────────────────────

export function getDiagnosticsRecommandes(
  typeBien: TypeBien,
  typeTransaction: TypeTransaction,
  anneeConstruction: AnneeConstruction
): DiagnosticId[] {
  const selected = new Set<DiagnosticId>();

  // DPE toujours obligatoire
  selected.add("dpe");

  // Amiante : avant 1997
  if (
    anneeConstruction === "avant_1949" ||
    anneeConstruction === "entre_1949_1997"
  ) {
    selected.add("amiante");
  }

  // Plomb : avant 1949
  if (anneeConstruction === "avant_1949") {
    selected.add("plomb");
  }

  // Loi Carrez : vente appartement en copropriété
  if (
    typeTransaction === "vente" &&
    typeBien === "appartement"
  ) {
    selected.add("carrez");
  }

  // Loi Boutin : location
  if (typeTransaction === "location") {
    selected.add("boutin");
  }

  // Gaz & Électricité : résidentiel
  if (typeBien !== "local_commercial") {
    if (
      anneeConstruction === "avant_1949" ||
      anneeConstruction === "entre_1949_1997"
    ) {
      selected.add("gaz");
      selected.add("electricite");
    }
  }

  // ERP : quasi-universel
  selected.add("erp");

  // Termites : conditionnel (on laisse l'utilisateur cocher)
  // Assainissement : maison non raccordée
  if (typeBien === "maison" && typeTransaction === "vente") {
    selected.add("assainissement");
  }

  return Array.from(selected);
}

export const PACKS: Record<
  string,
  { label: string; diagnostics: DiagnosticId[]; description: string }
> = {
  "pack-vente-appartement": {
    label: "Pack Vente Appartement",
    diagnostics: ["dpe", "amiante", "plomb", "carrez", "gaz", "electricite", "erp"],
    description: "Diagnostics obligatoires pour la vente d'un appartement",
  },
  "pack-vente-maison": {
    label: "Pack Vente Maison",
    diagnostics: ["dpe", "amiante", "plomb", "gaz", "electricite", "erp", "assainissement"],
    description: "Diagnostics obligatoires pour la vente d'une maison",
  },
  "pack-location": {
    label: "Pack Location",
    diagnostics: ["dpe", "plomb", "gaz", "electricite", "erp", "boutin"],
    description: "Diagnostics obligatoires pour la mise en location",
  },
};
