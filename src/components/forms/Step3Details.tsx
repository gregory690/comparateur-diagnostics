"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import type { LeadFormData, AnneeConstruction } from "@/types";
import { VILLES } from "@/data/villes";

type Props = {
  data: LeadFormData;
  updateData: (fields: Partial<LeadFormData>) => void;
  onNext: () => void;
  onPrev: () => void;
};

const ANNEES: { value: AnneeConstruction; label: string; desc: string }[] = [
  { value: "avant_1949", label: "Avant 1949", desc: "Plomb obligatoire" },
  { value: "entre_1949_1997", label: "1949 – 1997", desc: "Amiante possible" },
  { value: "apres_1997", label: "Après 1997", desc: "Construction récente" },
];

export function Step3Details({ data, updateData, onNext, onPrev }: Props) {
  const [villeInput, setVilleInput] = useState(data.ville);
  const [suggestions, setSuggestions] = useState<typeof VILLES>([]);
  const [villeError, setVilleError] = useState("");

  function handleVilleChange(val: string) {
    setVilleInput(val);
    updateData({ ville: val, codePostal: "" });
    if (val.length >= 2) {
      const filtered = VILLES.filter((v) =>
        v.nom.toLowerCase().startsWith(val.toLowerCase())
      ).slice(0, 6);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
    setVilleError("");
  }

  function selectVille(ville: typeof VILLES[0]) {
    setVilleInput(ville.nom);
    setSuggestions([]);
    updateData({ ville: ville.nom, codePostal: ville.codePostal });
    setVilleError("");
  }

  function handleNext() {
    if (!data.ville.trim()) {
      setVilleError("Veuillez indiquer votre ville");
      return;
    }
    onNext();
  }

  const surfaceLabel =
    data.surface >= 300 ? "300 m² et plus" : `${data.surface} m²`;

  return (
    <div className="space-y-6">
      {/* Surface */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-base font-semibold">Surface approximative</Label>
          <span className="text-lg font-bold text-blue-600">{surfaceLabel}</span>
        </div>
        <Slider
          min={20}
          max={300}
          step={5}
          value={[data.surface]}
          onValueChange={([val]) => updateData({ surface: val })}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>20 m²</span>
          <span>300 m²+</span>
        </div>
      </div>

      {/* Ville */}
      <div className="space-y-2">
        <Label htmlFor="ville" className="text-base font-semibold">
          Ville <span className="text-red-500">*</span>
        </Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="ville"
            value={villeInput}
            onChange={(e) => handleVilleChange(e.target.value)}
            placeholder="Ex : Paris, Lyon, Bordeaux..."
            className="pl-9"
          />
          {suggestions.length > 0 && (
            <ul className="absolute z-10 mt-1 w-full rounded-lg border border-border bg-background shadow-lg overflow-hidden">
              {suggestions.map((v) => (
                <li key={v.slug}>
                  <button
                    type="button"
                    onClick={() => selectVille(v)}
                    className="w-full flex items-center justify-between px-4 py-2 text-sm hover:bg-muted transition-colors text-left"
                  >
                    <span>{v.nom}</span>
                    <span className="text-muted-foreground text-xs">{v.codePostal}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {villeError && (
          <p className="text-xs text-red-500">{villeError}</p>
        )}
        {data.codePostal && (
          <p className="text-xs text-muted-foreground">Code postal : {data.codePostal}</p>
        )}
      </div>

      {/* Année de construction */}
      <div className="space-y-3">
        <Label className="text-base font-semibold">Année de construction</Label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {ANNEES.map((a) => (
            <button
              key={a.value}
              type="button"
              onClick={() => updateData({ anneeConstruction: a.value })}
              className={`rounded-xl border-2 px-3 py-3 text-center transition-all hover:border-blue-400 hover:bg-blue-50/50 ${
                data.anneeConstruction === a.value
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-border bg-background"
              }`}
            >
              <div className="font-medium text-sm">{a.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{a.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onPrev} className="flex-1 h-12">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour
        </Button>
        <Button onClick={handleNext} className="flex-1 bg-blue-600 hover:bg-blue-700 h-12">
          Continuer
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
