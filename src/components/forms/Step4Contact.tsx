"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Loader2, Shield, CheckCircle2 } from "lucide-react";
import type { LeadFormData } from "@/types";

type Props = {
  data: LeadFormData;
  updateData: (fields: Partial<LeadFormData>) => void;
  onPrev: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  error: string | null;
};

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string) {
  return /^(\+33|0)[1-9](\d{2}){4}$/.test(phone.replace(/\s/g, ""));
}

export function Step4Contact({ data, updateData, onPrev, onSubmit, isSubmitting, error }: Props) {
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});

  function validate() {
    const newErrors: Partial<Record<keyof LeadFormData, string>> = {};
    if (!data.prenom.trim()) newErrors.prenom = "Prénom requis";
    if (!data.nom.trim()) newErrors.nom = "Nom requis";
    if (!data.email.trim()) {
      newErrors.email = "Email requis";
    } else if (!validateEmail(data.email)) {
      newErrors.email = "Email invalide";
    }
    if (!data.telephone.trim()) {
      newErrors.telephone = "Téléphone requis";
    } else if (!validatePhone(data.telephone)) {
      newErrors.telephone = "Format invalide (ex: 06 12 34 56 78)";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit() {
    if (validate()) onSubmit();
  }

  return (
    <div className="space-y-5">
      {/* Nom / Prénom */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="prenom">
            Prénom <span className="text-red-500">*</span>
          </Label>
          <Input
            id="prenom"
            value={data.prenom}
            onChange={(e) => {
              updateData({ prenom: e.target.value });
              if (errors.prenom) setErrors((p) => ({ ...p, prenom: "" }));
            }}
            placeholder="Jean"
            className={errors.prenom ? "border-red-400" : ""}
          />
          {errors.prenom && <p className="text-xs text-red-500">{errors.prenom}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="nom">
            Nom <span className="text-red-500">*</span>
          </Label>
          <Input
            id="nom"
            value={data.nom}
            onChange={(e) => {
              updateData({ nom: e.target.value });
              if (errors.nom) setErrors((p) => ({ ...p, nom: "" }));
            }}
            placeholder="Dupont"
            className={errors.nom ? "border-red-400" : ""}
          />
          {errors.nom && <p className="text-xs text-red-500">{errors.nom}</p>}
        </div>
      </div>

      {/* Téléphone */}
      <div className="space-y-1.5">
        <Label htmlFor="telephone">
          Téléphone <span className="text-red-500">*</span>
        </Label>
        <Input
          id="telephone"
          type="tel"
          value={data.telephone}
          onChange={(e) => {
            updateData({ telephone: e.target.value });
            if (errors.telephone) setErrors((p) => ({ ...p, telephone: "" }));
          }}
          placeholder="06 12 34 56 78"
          className={errors.telephone ? "border-red-400" : ""}
        />
        {errors.telephone && (
          <p className="text-xs text-red-500">{errors.telephone}</p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <Label htmlFor="email">
          Email <span className="text-red-500">*</span>
        </Label>
        <Input
          id="email"
          type="email"
          value={data.email}
          onChange={(e) => {
            updateData({ email: e.target.value });
            if (errors.email) setErrors((p) => ({ ...p, email: "" }));
          }}
          placeholder="jean.dupont@email.fr"
          className={errors.email ? "border-red-400" : ""}
        />
        {errors.email && (
          <p className="text-xs text-red-500">{errors.email}</p>
        )}
      </div>

      {/* Message optionnel */}
      <div className="space-y-1.5">
        <Label htmlFor="message">
          Message <span className="text-muted-foreground text-xs">(optionnel)</span>
        </Label>
        <Textarea
          id="message"
          value={data.message ?? ""}
          onChange={(e) => updateData({ message: e.target.value })}
          placeholder="Précisions sur votre bien, disponibilités pour l'intervention..."
          rows={3}
          className="resize-none"
        />
      </div>

      {/* RGPD notice */}
      <div className="flex gap-2 rounded-lg bg-muted/50 px-3 py-2.5">
        <Shield className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground">
          Vos données sont protégées (RGPD). Elles sont utilisées uniquement pour vous
          mettre en relation avec des diagnostiqueurs certifiés. Aucune revente à des tiers.
        </p>
      </div>

      {/* Récapitulatif rapide */}
      <div className="rounded-lg border border-border bg-muted/30 px-3 py-2.5 space-y-1">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Votre demande</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground">
          <span className="capitalize">{data.typeBien.replace("_", " ")} • {data.typeTransaction}</span>
          <span>{data.surface >= 300 ? "300 m²+" : `${data.surface} m²`}</span>
          {data.ville && <span>{data.ville}</span>}
          <span>{data.diagnostics.length} diagnostic{data.diagnostics.length > 1 ? "s" : ""}</span>
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-500 text-center">{error}</p>
      )}

      <div className="flex gap-3">
        <Button variant="outline" onClick={onPrev} disabled={isSubmitting} className="flex-1 h-12">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-1 bg-blue-600 hover:bg-blue-700 h-12 text-base font-semibold"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Recevoir mes 3 devis
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
