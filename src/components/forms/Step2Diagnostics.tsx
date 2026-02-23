"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { DIAGNOSTICS } from "@/data/diagnostics";
import type { DiagnosticId, LeadFormData } from "@/types";
import type { useMultiStepForm } from "./useMultiStepForm";

type Props = {
  data: LeadFormData;
  toggleDiagnostic: ReturnType<typeof useMultiStepForm>["toggleDiagnostic"];
  onNext: () => void;
  onPrev: () => void;
};

const DIAGNOSTICS_ORDER: DiagnosticId[] = [
  "dpe", "amiante", "plomb", "carrez", "gaz", "electricite", "erp", "termites", "assainissement", "boutin",
];

export function Step2Diagnostics({ data, toggleDiagnostic, onNext, onPrev }: Props) {
  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-blue-50 border border-blue-200 px-4 py-3 flex gap-2">
        <Info className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
        <p className="text-sm text-blue-700">
          Nous avons pré-sélectionné les diagnostics obligatoires pour votre situation.
          Vous pouvez ajuster cette sélection.
        </p>
      </div>

      <div className="space-y-2">
        {DIAGNOSTICS_ORDER.map((id) => {
          const diag = DIAGNOSTICS[id];
          const isChecked = data.diagnostics.includes(id);

          return (
            <label
              key={id}
              htmlFor={`diag-${id}`}
              className={`flex items-start gap-3 rounded-xl border-2 px-4 py-3 cursor-pointer transition-all hover:border-blue-300 ${
                isChecked ? "border-blue-600 bg-blue-50/60" : "border-border bg-background"
              }`}
            >
              <Checkbox
                id={`diag-${id}`}
                checked={isChecked}
                onCheckedChange={() => toggleDiagnostic(id)}
                className="mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm">{diag.nomCourt}</span>
                  {diag.obligatoire && (
                    <Badge className="text-xs bg-red-100 text-red-700 border-red-200 hover:bg-red-100">
                      Obligatoire
                    </Badge>
                  )}
                  {diag.conditionnel && (
                    <Badge variant="secondary" className="text-xs">
                      Conditionnel
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {diag.description.split(".")[0]}.
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Validité : {diag.validite}
                </p>
              </div>
            </label>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground text-center">
        {data.diagnostics.length} diagnostic{data.diagnostics.length > 1 ? "s" : ""} sélectionné{data.diagnostics.length > 1 ? "s" : ""}
      </p>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onPrev} className="flex-1 h-12">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>
        <Button
          onClick={onNext}
          disabled={data.diagnostics.length === 0}
          className="flex-1 bg-blue-600 hover:bg-blue-700 h-12"
        >
          Continuer
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
