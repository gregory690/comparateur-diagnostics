// ─── Types principaux ──────────────────────────────────────────────────────

export type TypeBien = "appartement" | "maison" | "local_commercial";
export type TypeTransaction = "vente" | "location";
export type AnneeConstruction = "avant_1949" | "entre_1949_1997" | "apres_1997";

export type DiagnosticId =
  | "dpe"
  | "amiante"
  | "plomb"
  | "carrez"
  | "termites"
  | "gaz"
  | "electricite"
  | "erp"
  | "assainissement"
  | "boutin"
  | "bruit";

export interface Diagnostic {
  id: DiagnosticId;
  nom: string;
  nomCourt: string;
  description: string;
  validite: string;
  obligatoire: boolean;
  conditionnel: boolean;
  conditionNote?: string;
}

// ─── Lead (formulaire de devis) ─────────────────────────────────────────────

export interface LeadFormData {
  // Étape 1
  typeBien: TypeBien;
  typeTransaction: TypeTransaction;
  // Étape 2
  diagnostics: DiagnosticId[];
  // Étape 3
  surface: number;
  ville: string;
  codePostal: string;
  anneeConstruction: AnneeConstruction;
  // Étape 4
  prenom: string;
  nom: string;
  telephone: string;
  email: string;
  message?: string;
}

export interface Lead extends LeadFormData {
  id?: string;
  created_at?: string;
  statut?: "nouveau" | "contacté" | "converti";
}

// ─── Ville ──────────────────────────────────────────────────────────────────

export interface Ville {
  nom: string;
  slug: string;
  departement: string;
  codePostal: string;
  population?: number;
  description?: string;
}

// ─── SEO ────────────────────────────────────────────────────────────────────

export interface SeoMeta {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
}
