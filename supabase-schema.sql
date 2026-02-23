-- ═══════════════════════════════════════════════════════════════════════════
-- DiagImmo — Schéma Supabase
-- Coller dans : Supabase Dashboard → SQL Editor → New Query → Run
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.leads (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),

  -- Coordonnées
  prenom          text not null,
  nom             text not null,
  email           text not null,
  telephone       text not null,

  -- Localisation
  ville           text not null,
  code_postal     text,

  -- Le bien
  type_bien       text not null check (type_bien in ('appartement', 'maison', 'local_commercial')),
  type_transaction text not null check (type_transaction in ('vente', 'location')),
  annee_construction text check (annee_construction in ('avant_1949', 'entre_1949_1997', 'apres_1997')),
  surface         integer,

  -- Diagnostics souhaités
  diagnostics     text[] not null,
  message         text,

  -- Pipeline
  statut          text not null default 'nouveau'
                  check (statut in ('nouveau', 'contacté', 'converti', 'annulé'))
);

-- Index pour les requêtes fréquentes
create index if not exists leads_ville_idx        on public.leads (ville);
create index if not exists leads_statut_idx       on public.leads (statut);
create index if not exists leads_created_at_idx   on public.leads (created_at desc);
create index if not exists leads_email_idx        on public.leads (email);

-- RLS — seul le service role peut lire/écrire (depuis l'API Next.js)
alter table public.leads enable row level security;

-- Politique : l'API (service role) peut tout faire
-- Les utilisateurs non authentifiés ne peuvent que créer
create policy "insert_lead" on public.leads
  for insert
  with check (true);

-- ─── Vue analytics simple ────────────────────────────────────────────────────
create or replace view public.leads_stats as
select
  date_trunc('day', created_at) as jour,
  ville,
  type_bien,
  type_transaction,
  statut,
  count(*) as nb_leads
from public.leads
group by 1, 2, 3, 4, 5
order by 1 desc;
