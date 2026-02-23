"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Home, Store, ArrowRight } from "lucide-react";
import type { TypeBien, TypeTransaction, LeadFormData } from "@/types";
import type { useMultiStepForm } from "./useMultiStepForm";

type Props = {
  data: LeadFormData;
  updateBienAndPrefillDiagnostics: ReturnType<typeof useMultiStepForm>["updateBienAndPrefillDiagnostics"];
  onNext: () => void;
};

const TYPES_BIEN: { value: TypeBien; label: string; icon: React.ReactNode; desc: string }[] = [
  {
    value: "appartement",
    label: "Appartement",
    icon: <Building2 className="h-6 w-6" />,
    desc: "En copropriété",
  },
  {
    value: "maison",
    label: "Maison",
    icon: <Home className="h-6 w-6" />,
    desc: "Individuelle",
  },
  {
    value: "local_commercial",
    label: "Local commercial",
    icon: <Store className="h-6 w-6" />,
    desc: "Bureau, commerce...",
  },
];

const TYPES_TRANSACTION: { value: TypeTransaction; label: string; badge?: string }[] = [
  { value: "vente", label: "Vente", badge: "DDT complet" },
  { value: "location", label: "Location", badge: "Bail" },
];

export function Step1Bien({ data, updateBienAndPrefillDiagnostics, onNext }: Props) {
  return (
    <div className="space-y-8">
      {/* Type de bien */}
      <div className="space-y-3">
        <h3 className="font-semibold text-base">Quel type de bien ?</h3>
        <div className="grid grid-cols-3 gap-3">
          {TYPES_BIEN.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() =>
                updateBienAndPrefillDiagnostics(t.value, data.typeTransaction)
              }
              className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-all hover:border-blue-400 hover:bg-blue-50/50 ${
                data.typeBien === t.value
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-border bg-background text-foreground"
              }`}
            >
              <span className={data.typeBien === t.value ? "text-blue-600" : "text-muted-foreground"}>
                {t.icon}
              </span>
              <span className="font-medium text-sm">{t.label}</span>
              <span className="text-xs text-muted-foreground">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Type de transaction */}
      <div className="space-y-3">
        <h3 className="font-semibold text-base">Quelle opération ?</h3>
        <div className="grid grid-cols-2 gap-3">
          {TYPES_TRANSACTION.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() =>
                updateBienAndPrefillDiagnostics(data.typeBien, t.value)
              }
              className={`flex items-center justify-between rounded-xl border-2 px-4 py-4 transition-all hover:border-blue-400 hover:bg-blue-50/50 ${
                data.typeTransaction === t.value
                  ? "border-blue-600 bg-blue-50"
                  : "border-border bg-background"
              }`}
            >
              <span className={`font-medium text-sm ${data.typeTransaction === t.value ? "text-blue-700" : ""}`}>
                {t.label}
              </span>
              {t.badge && (
                <Badge variant="secondary" className="text-xs">
                  {t.badge}
                </Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      <Button
        onClick={onNext}
        className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base"
      >
        Continuer
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}
