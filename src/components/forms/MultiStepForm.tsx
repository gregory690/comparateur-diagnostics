"use client";

import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Clock, Star } from "lucide-react";
import { useMultiStepForm, TOTAL_STEPS } from "./useMultiStepForm";
import { Step1Bien } from "./Step1Bien";
import { Step2Diagnostics } from "./Step2Diagnostics";
import { Step3Details } from "./Step3Details";
import { Step4Contact } from "./Step4Contact";

const STEP_LABELS = [
  "Votre bien",
  "Diagnostics",
  "Localisation",
  "Coordonnées",
];

export function MultiStepForm() {
  const form = useMultiStepForm();

  if (form.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-5 py-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold">Demande envoyée !</h3>
          <p className="text-muted-foreground text-sm max-w-sm">
            Votre demande a bien été reçue. Vous allez recevoir{" "}
            <strong>3 devis de diagnostiqueurs certifiés</strong> dans votre zone sous{" "}
            <strong>24h</strong>.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-blue-700">
          <Clock className="h-4 w-4 shrink-0" />
          <span>Un conseiller peut également vous contacter pour confirmer votre demande.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête avec progression */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-foreground">
            Étape {form.step} sur {TOTAL_STEPS} — {STEP_LABELS[form.step - 1]}
          </span>
          <span className="text-muted-foreground">{form.progress}%</span>
        </div>
        <Progress value={form.progress} className="h-2" />

        {/* Step indicators */}
        <div className="flex gap-2">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div
              key={i}
              className={`flex-1 rounded-full h-1.5 transition-colors ${
                i + 1 < form.step
                  ? "bg-green-500"
                  : i + 1 === form.step
                  ? "bg-blue-600"
                  : "bg-muted"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Contenu par étape avec animation */}
      <div
        key={form.step}
        className="animate-in fade-in slide-in-from-right-4 duration-300"
      >
        {form.step === 1 && (
          <Step1Bien
            data={form.data}
            updateBienAndPrefillDiagnostics={form.updateBienAndPrefillDiagnostics}
            onNext={form.nextStep}
          />
        )}
        {form.step === 2 && (
          <Step2Diagnostics
            data={form.data}
            toggleDiagnostic={form.toggleDiagnostic}
            onNext={form.nextStep}
            onPrev={form.prevStep}
          />
        )}
        {form.step === 3 && (
          <Step3Details
            data={form.data}
            updateData={form.updateData}
            onNext={form.nextStep}
            onPrev={form.prevStep}
          />
        )}
        {form.step === 4 && (
          <Step4Contact
            data={form.data}
            updateData={form.updateData}
            onPrev={form.prevStep}
            onSubmit={form.submit}
            isSubmitting={form.isSubmitting}
            error={form.error}
          />
        )}
      </div>

      {/* Trust signals */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 border-t border-border pt-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3 text-green-500" /> Gratuit & sans engagement
        </span>
        <span className="flex items-center gap-1">
          <Star className="h-3 w-3 text-yellow-500" /> Diagnostiqueurs certifiés Cofrac
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3 text-blue-500" /> Réponse sous 24h
        </span>
      </div>
    </div>
  );
}
