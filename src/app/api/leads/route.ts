import { NextRequest, NextResponse } from "next/server";
import type { LeadFormData } from "@/types";

// ─── Validation serveur ──────────────────────────────────────────────────────

function validateLead(data: unknown): data is LeadFormData {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.prenom === "string" && d.prenom.trim().length > 0 &&
    typeof d.nom === "string" && d.nom.trim().length > 0 &&
    typeof d.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) &&
    typeof d.telephone === "string" && d.telephone.trim().length > 0 &&
    typeof d.ville === "string" && d.ville.trim().length > 0 &&
    Array.isArray(d.diagnostics) && d.diagnostics.length > 0 &&
    ["appartement", "maison", "local_commercial"].includes(d.typeBien as string) &&
    ["vente", "location"].includes(d.typeTransaction as string)
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!validateLead(body)) {
      return NextResponse.json(
        { error: "Données invalides. Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      );
    }

    const zapierUrl = process.env.ZAPIER_WEBHOOK_URL;

    if (!zapierUrl) {
      console.error("[Leads] ZAPIER_WEBHOOK_URL non configurée");
      return NextResponse.json(
        { error: "Configuration manquante. Contactez l'administrateur." },
        { status: 500 }
      );
    }

    // Envoi vers Zapier → Google Sheets
    const res = await fetch(zapierUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        // Colonnes Google Sheet
        date:               new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" }),
        prenom:             body.prenom.trim(),
        nom:                body.nom.trim(),
        email:              body.email.trim().toLowerCase(),
        telephone:          body.telephone.trim(),
        ville:              body.ville.trim(),
        code_postal:        body.codePostal?.trim() ?? "",
        type_bien:          body.typeBien,
        type_transaction:   body.typeTransaction,
        annee_construction: body.anneeConstruction,
        surface:            `${body.surface} m²`,
        diagnostics:        body.diagnostics.join(", "),
        message:            body.message?.trim() ?? "",
        source:             "diagimmo.fr",
      }),
    });

    if (!res.ok) {
      console.error("[Leads] Zapier error:", res.status, await res.text());
      return NextResponse.json(
        { error: "Erreur lors de l'envoi. Réessayez." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });

  } catch (err) {
    console.error("[Leads] Unexpected error:", err);
    return NextResponse.json(
      { error: "Erreur serveur inattendue." },
      { status: 500 }
    );
  }
}
