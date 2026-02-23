import { useState } from "react";
import type { LeadFormData, TypeBien, TypeTransaction, AnneeConstruction, DiagnosticId } from "@/types";
import { getDiagnosticsRecommandes } from "@/data/diagnostics";

export const TOTAL_STEPS = 4;

const DEFAULT_DATA: LeadFormData = {
  typeBien: "appartement",
  typeTransaction: "vente",
  diagnostics: ["dpe", "erp"],
  surface: 60,
  ville: "",
  codePostal: "",
  anneeConstruction: "entre_1949_1997",
  prenom: "",
  nom: "",
  telephone: "",
  email: "",
  message: "",
};

export function useMultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<LeadFormData>(DEFAULT_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateData(fields: Partial<LeadFormData>) {
    setData((prev) => ({ ...prev, ...fields }));
  }

  function updateBienAndPrefillDiagnostics(
    typeBien: TypeBien,
    typeTransaction: TypeTransaction,
    anneeConstruction?: AnneeConstruction
  ) {
    const annee = anneeConstruction ?? data.anneeConstruction;
    const recommended = getDiagnosticsRecommandes(typeBien, typeTransaction, annee);
    setData((prev) => ({
      ...prev,
      typeBien,
      typeTransaction,
      anneeConstruction: annee,
      diagnostics: recommended,
    }));
  }

  function toggleDiagnostic(id: DiagnosticId) {
    setData((prev) => {
      const exists = prev.diagnostics.includes(id);
      return {
        ...prev,
        diagnostics: exists
          ? prev.diagnostics.filter((d) => d !== id)
          : [...prev.diagnostics, id],
      };
    });
  }

  function nextStep() {
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }

  function prevStep() {
    setStep((s) => Math.max(s - 1, 1));
  }

  async function submit() {
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error ?? "Erreur lors de l'envoi");
      }
      setIsSuccess(true);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Une erreur est survenue");
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    step,
    data,
    isSubmitting,
    isSuccess,
    error,
    updateData,
    updateBienAndPrefillDiagnostics,
    toggleDiagnostic,
    nextStep,
    prevStep,
    submit,
    progress: Math.round((step / TOTAL_STEPS) * 100),
  };
}
