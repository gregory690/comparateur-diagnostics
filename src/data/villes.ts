import type { Ville } from "@/types";

export const VILLES: Ville[] = [
  { nom: "Paris", slug: "paris", departement: "75", codePostal: "75001", population: 2161000 },
  { nom: "Marseille", slug: "marseille", departement: "13", codePostal: "13001", population: 863000 },
  { nom: "Lyon", slug: "lyon", departement: "69", codePostal: "69001", population: 515000 },
  { nom: "Toulouse", slug: "toulouse", departement: "31", codePostal: "31000", population: 471000 },
  { nom: "Nice", slug: "nice", departement: "06", codePostal: "06000", population: 342000 },
  { nom: "Nantes", slug: "nantes", departement: "44", codePostal: "44000", population: 309000 },
  { nom: "Strasbourg", slug: "strasbourg", departement: "67", codePostal: "67000", population: 280000 },
  { nom: "Montpellier", slug: "montpellier", departement: "34", codePostal: "34000", population: 277000 },
  { nom: "Bordeaux", slug: "bordeaux", departement: "33", codePostal: "33000", population: 254000 },
  { nom: "Lille", slug: "lille", departement: "59", codePostal: "59000", population: 232000 },
  { nom: "Rennes", slug: "rennes", departement: "35", codePostal: "35000", population: 216000 },
  { nom: "Reims", slug: "reims", departement: "51", codePostal: "51100", population: 184000 },
  { nom: "Le Havre", slug: "le-havre", departement: "76", codePostal: "76600", population: 172000 },
  { nom: "Saint-Étienne", slug: "saint-etienne", departement: "42", codePostal: "42000", population: 171000 },
  { nom: "Toulon", slug: "toulon", departement: "83", codePostal: "83000", population: 171000 },
  { nom: "Grenoble", slug: "grenoble", departement: "38", codePostal: "38000", population: 158000 },
  { nom: "Dijon", slug: "dijon", departement: "21", codePostal: "21000", population: 156000 },
  { nom: "Angers", slug: "angers", departement: "49", codePostal: "49000", population: 155000 },
  { nom: "Nîmes", slug: "nimes", departement: "30", codePostal: "30000", population: 151000 },
  { nom: "Villeurbanne", slug: "villeurbanne", departement: "69", codePostal: "69100", population: 147000 },
  { nom: "Clermont-Ferrand", slug: "clermont-ferrand", departement: "63", codePostal: "63000", population: 142000 },
  { nom: "Le Mans", slug: "le-mans", departement: "72", codePostal: "72000", population: 142000 },
  { nom: "Aix-en-Provence", slug: "aix-en-provence", departement: "13", codePostal: "13100", population: 143000 },
  { nom: "Brest", slug: "brest", departement: "29", codePostal: "29200", population: 139000 },
  { nom: "Tours", slug: "tours", departement: "37", codePostal: "37000", population: 136000 },
  { nom: "Amiens", slug: "amiens", departement: "80", codePostal: "80000", population: 133000 },
  { nom: "Limoges", slug: "limoges", departement: "87", codePostal: "87000", population: 130000 },
  { nom: "Annecy", slug: "annecy", departement: "74", codePostal: "74000", population: 126000 },
  { nom: "Perpignan", slug: "perpignan", departement: "66", codePostal: "66000", population: 120000 },
  { nom: "Boulogne-Billancourt", slug: "boulogne-billancourt", departement: "92", codePostal: "92100", population: 117000 },
  { nom: "Metz", slug: "metz", departement: "57", codePostal: "57000", population: 117000 },
  { nom: "Besançon", slug: "besancon", departement: "25", codePostal: "25000", population: 116000 },
  { nom: "Orléans", slug: "orleans", departement: "45", codePostal: "45000", population: 115000 },
  { nom: "Rouen", slug: "rouen", departement: "76", codePostal: "76000", population: 110000 },
  { nom: "Mulhouse", slug: "mulhouse", departement: "68", codePostal: "68100", population: 109000 },
  { nom: "Caen", slug: "caen", departement: "14", codePostal: "14000", population: 106000 },
  { nom: "Nancy", slug: "nancy", departement: "54", codePostal: "54000", population: 104000 },
  { nom: "Saint-Denis", slug: "saint-denis", departement: "93", codePostal: "93200", population: 110000 },
  { nom: "Argenteuil", slug: "argenteuil", departement: "95", codePostal: "95100", population: 107000 },
  { nom: "Montreuil", slug: "montreuil", departement: "93", codePostal: "93100", population: 103000 },
  { nom: "Roubaix", slug: "roubaix", departement: "59", codePostal: "59100", population: 96000 },
  { nom: "Tourcoing", slug: "tourcoing", departement: "59", codePostal: "59200", population: 96000 },
  { nom: "Nanterre", slug: "nanterre", departement: "92", codePostal: "92000", population: 94000 },
  { nom: "Avignon", slug: "avignon", departement: "84", codePostal: "84000", population: 91000 },
  { nom: "Vitry-sur-Seine", slug: "vitry-sur-seine", departement: "94", codePostal: "94400", population: 91000 },
  { nom: "Créteil", slug: "creteil", departement: "94", codePostal: "94000", population: 90000 },
  { nom: "Poitiers", slug: "poitiers", departement: "86", codePostal: "86000", population: 89000 },
  { nom: "Fort-de-France", slug: "fort-de-france", departement: "972", codePostal: "97200", population: 89000 },
  { nom: "Courbevoie", slug: "courbevoie", departement: "92", codePostal: "92400", population: 85000 },
  { nom: "Pau", slug: "pau", departement: "64", codePostal: "64000", population: 77000 },
];

export function getVilleBySlug(slug: string): Ville | undefined {
  return VILLES.find((v) => v.slug === slug);
}

export function getVillesPopulaires(limit = 10): Ville[] {
  return [...VILLES]
    .sort((a, b) => (b.population ?? 0) - (a.population ?? 0))
    .slice(0, limit);
}
