-- =====================================================================
-- PROMOV — Données de démonstration pour Supabase
-- =====================================================================
-- À exécuter APRÈS supabase_schema.sql ET après avoir créé ton compte.
--
-- IMPORTANT : remplace 'TON_USER_ID' ci-dessous par ton vrai identifiant.
-- Tu le trouves dans : Supabase > Authentication > Users > (colonne UID)
-- =====================================================================

-- Programmes
insert into programmes (id, user_id, nom, localisation, pays, statut, icon, budget_total, devise, livraison) values
  ('11111111-1111-1111-1111-111111111111', 'TON_USER_ID', 'Résidence Atlas',        'Marrakech, Maroc',  'maroc',    'construction',       '🏢', 8400000,  'DH', 'T3 2025'),
  ('22222222-2222-2222-2222-222222222222', 'TON_USER_ID', 'Marina Bay Résidences',  'Tanger, Maroc',     'maroc',    'commercialisation',  '🏖️', 12100000, 'DH', 'T1 2026'),
  ('33333333-3333-3333-3333-333333333333', 'TON_USER_ID', 'Villa Verde',            'Marbella, Espagne', 'espagne',  'etude',              '🌿', 3200000,  '€',  'T2 2026'),
  ('44444444-4444-4444-4444-444444444444', 'TON_USER_ID', 'Palácio do Rio',         'Lisbonne, Portugal','portugal', 'livraison',          '🏛️', 6800000,  '€',  'Mai 2025');

-- Lots (échantillon — Résidence Atlas)
insert into lots (programme_id, reference, type_lot, surface, prix, statut, acquereur) values
  ('11111111-1111-1111-1111-111111111111', 'A-01', 'T3', 78,  680000, 'vendu',   'M. Bennani'),
  ('11111111-1111-1111-1111-111111111111', 'A-02', 'T2', 56,  520000, 'vendu',   'Mme Tazi'),
  ('11111111-1111-1111-1111-111111111111', 'A-03', 'T4', 102, 890000, 'reserve', 'M. Idrissi'),
  ('11111111-1111-1111-1111-111111111111', 'B-01', 'T3', 78,  680000, 'vendu',   'Mme Fassi'),
  ('11111111-1111-1111-1111-111111111111', 'B-02', 'T2', 54,  520000, 'libre',   null);

-- Bilan financier (Résidence Atlas)
insert into bilan_lignes (programme_id, categorie, libelle, montant, statut, date_prevue) values
  ('11111111-1111-1111-1111-111111111111', 'recette', 'Ventes lots T2',        1560000, 'encaisse', '2024-06-01'),
  ('11111111-1111-1111-1111-111111111111', 'recette', 'Ventes lots T3',        4080000, 'encaisse', '2024-09-01'),
  ('11111111-1111-1111-1111-111111111111', 'charge',  'Acquisition foncière',  1800000, 'paye',     '2023-03-01'),
  ('11111111-1111-1111-1111-111111111111', 'charge',  'Travaux gros œuvre',    2900000, 'paye',     '2024-01-01'),
  ('11111111-1111-1111-1111-111111111111', 'charge',  'Honoraires architecte',  420000, 'paye',     '2023-07-01');

-- Intervenants (Résidence Atlas)
insert into intervenants (programme_id, nom, role, telephone, email) values
  ('11111111-1111-1111-1111-111111111111', 'Bureau El Mansouri', 'Architecte principal', '+212 6 61 23 45 67', 'contact@elmansouri.ma'),
  ('11111111-1111-1111-1111-111111111111', 'TechConstruc SARL',  'Entreprise générale',  '+212 5 22 34 56 78', 'devis@techconstruc.ma');

-- Alertes
insert into alertes (programme_id, niveau, titre, description, lue) values
  ('11111111-1111-1111-1111-111111111111', 'urgent',    'Permis de construire — Résidence Atlas', 'Expiration dans 12 jours · Action requise', false),
  ('22222222-2222-2222-2222-222222222222', 'attention', 'Paiement retard — Lot M-02 · Marina Bay', 'Échéance dépassée de 8 jours · 45 000 DH',  false);

-- Étapes timeline (Résidence Atlas)
insert into etapes_timeline (programme_id, libelle, date_etape, terminee, ordre) values
  ('11111111-1111-1111-1111-111111111111', 'Acquisition foncière',        'Mars 2023',     true,  1),
  ('11111111-1111-1111-1111-111111111111', 'Permis de construire',        'Juillet 2023',  true,  2),
  ('11111111-1111-1111-1111-111111111111', 'Démarrage gros œuvre',        'Janvier 2024',  true,  3),
  ('11111111-1111-1111-1111-111111111111', 'Travaux second œuvre',        'Mars 2025',     false, 4),
  ('11111111-1111-1111-1111-111111111111', 'Livraison finale',            'Juillet 2025',  false, 5);

-- =====================================================================
-- FIN DU SEED
-- =====================================================================
