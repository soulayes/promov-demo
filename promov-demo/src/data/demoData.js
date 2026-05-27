// =====================================================================
// Données de démonstration — utilisées quand DEMO_MODE = true
// Permet de lancer et présenter Promov sans aucun backend.
// =====================================================================

export const demoProgrammes = [
  {
    id: 'p1',
    nom: 'Résidence Atlas',
    localisation: 'Marrakech, Maroc',
    pays: 'maroc',
    statut: 'construction',
    icon: '🏢',
    budget_total: 8400000,
    devise: 'DH',
    livraison: 'T3 2025',
  },
  {
    id: 'p2',
    nom: 'Marina Bay Résidences',
    localisation: 'Tanger, Maroc',
    pays: 'maroc',
    statut: 'commercialisation',
    icon: '🏖️',
    budget_total: 12100000,
    devise: 'DH',
    livraison: 'T1 2026',
  },
  {
    id: 'p3',
    nom: 'Villa Verde',
    localisation: 'Marbella, Espagne',
    pays: 'espagne',
    statut: 'etude',
    icon: '🌿',
    budget_total: 3200000,
    devise: '€',
    livraison: 'T2 2026',
  },
  {
    id: 'p4',
    nom: 'Palácio do Rio',
    localisation: 'Lisbonne, Portugal',
    pays: 'portugal',
    statut: 'livraison',
    icon: '🏛️',
    budget_total: 6800000,
    devise: '€',
    livraison: 'Mai 2025',
  },
]

export const demoLots = [
  // Résidence Atlas (p1) — 24 lots, 18 vendus
  { id: 'l1', programme_id: 'p1', reference: 'A-01', type_lot: 'T3', surface: 78, prix: 680000, statut: 'vendu', acquereur: 'M. Bennani' },
  { id: 'l2', programme_id: 'p1', reference: 'A-02', type_lot: 'T2', surface: 56, prix: 520000, statut: 'vendu', acquereur: 'Mme Tazi' },
  { id: 'l3', programme_id: 'p1', reference: 'A-03', type_lot: 'T4', surface: 102, prix: 890000, statut: 'reserve', acquereur: 'M. Idrissi' },
  { id: 'l4', programme_id: 'p1', reference: 'A-04', type_lot: 'T3', surface: 80, prix: 680000, statut: 'vendu', acquereur: 'M. Alaoui' },
  { id: 'l5', programme_id: 'p1', reference: 'B-01', type_lot: 'T3', surface: 78, prix: 680000, statut: 'vendu', acquereur: 'Mme Fassi' },
  { id: 'l6', programme_id: 'p1', reference: 'B-02', type_lot: 'T2', surface: 54, prix: 520000, statut: 'libre', acquereur: null },
  { id: 'l7', programme_id: 'p1', reference: 'B-03', type_lot: 'T3', surface: 79, prix: 680000, statut: 'vendu', acquereur: 'M. Berrada' },
  { id: 'l8', programme_id: 'p1', reference: 'B-04', type_lot: 'T4', surface: 105, prix: 890000, statut: 'libre', acquereur: null },
  // Marina Bay (p2) — 36 lots
  { id: 'l9', programme_id: 'p2', reference: 'M-01', type_lot: 'T2', surface: 60, prix: 740000, statut: 'vendu', acquereur: 'M. Cherkaoui' },
  { id: 'l10', programme_id: 'p2', reference: 'M-02', type_lot: 'T3', surface: 85, prix: 980000, statut: 'reserve', acquereur: 'Mme Lahlou' },
  { id: 'l11', programme_id: 'p2', reference: 'M-03', type_lot: 'T3', surface: 88, prix: 980000, statut: 'libre', acquereur: null },
  { id: 'l12', programme_id: 'p2', reference: 'M-04', type_lot: 'T4', surface: 110, prix: 1240000, statut: 'libre', acquereur: null },
  // Villa Verde (p3)
  { id: 'l13', programme_id: 'p3', reference: 'V-01', type_lot: 'Villa', surface: 180, prix: 420000, statut: 'reserve', acquereur: 'Mr. Schmidt' },
  { id: 'l14', programme_id: 'p3', reference: 'V-02', type_lot: 'Villa', surface: 195, prix: 460000, statut: 'libre', acquereur: null },
  // Palácio do Rio (p4)
  { id: 'l15', programme_id: 'p4', reference: 'R-01', type_lot: 'T2', surface: 65, prix: 380000, statut: 'vendu', acquereur: 'Sra. Costa' },
  { id: 'l16', programme_id: 'p4', reference: 'R-02', type_lot: 'T3', surface: 92, prix: 510000, statut: 'vendu', acquereur: 'Mr. Almeida' },
  { id: 'l17', programme_id: 'p4', reference: 'R-03', type_lot: 'T3', surface: 90, prix: 510000, statut: 'libre', acquereur: null },
]

export const demoIntervenants = [
  { id: 'i1', programme_id: 'p1', nom: 'Bureau El Mansouri', role: 'Architecte principal', telephone: '+212 6 61 23 45 67', email: 'contact@elmansouri.ma' },
  { id: 'i2', programme_id: 'p1', nom: 'TechConstruc SARL', role: 'Entreprise générale', telephone: '+212 5 22 34 56 78', email: 'devis@techconstruc.ma' },
  { id: 'i3', programme_id: 'p1', nom: 'Notaire Chaoui', role: 'Notaire désigné', telephone: '+212 5 22 11 22 33', email: 'etude@chaoui-notaire.ma' },
  { id: 'i4', programme_id: 'p1', nom: 'BET Sud Ingénierie', role: 'Bureau d\'études', telephone: '+212 5 24 43 21 09', email: 'bet@sud-ing.ma' },
  { id: 'i5', programme_id: 'p2', nom: 'Atelier Nord Archi', role: 'Architecte principal', telephone: '+212 6 70 11 22 33', email: 'studio@nordarchi.ma' },
  { id: 'i6', programme_id: 'p2', nom: 'Bâti Tanger', role: 'Entreprise générale', telephone: '+212 5 39 88 77 66', email: 'contact@bati-tanger.ma' },
  { id: 'i7', programme_id: 'p3', nom: 'G. Moretti Ingeniería', role: 'Bureau de contrôle', telephone: '+34 91 234 56 78', email: 'info@moretti-ing.es' },
  { id: 'i8', programme_id: 'p4', nom: 'Lisboa Arquitectura', role: 'Architecte principal', telephone: '+351 21 345 67 89', email: 'geral@lisboa-arq.pt' },
]

export const demoBilan = [
  // Résidence Atlas (p1)
  { id: 'b1', programme_id: 'p1', categorie: 'recette', libelle: 'Ventes lots T2', montant: 1560000, statut: 'encaisse', date_prevue: '2024-06-01' },
  { id: 'b2', programme_id: 'p1', categorie: 'recette', libelle: 'Ventes lots T3', montant: 4080000, statut: 'encaisse', date_prevue: '2024-09-01' },
  { id: 'b3', programme_id: 'p1', categorie: 'recette', libelle: 'Ventes lots T4', montant: 890000, statut: 'prevu', date_prevue: '2025-03-01' },
  { id: 'b4', programme_id: 'p1', categorie: 'charge', libelle: 'Acquisition foncière', montant: 1800000, statut: 'paye', date_prevue: '2023-03-01' },
  { id: 'b5', programme_id: 'p1', categorie: 'charge', libelle: 'Travaux gros œuvre', montant: 2900000, statut: 'paye', date_prevue: '2024-01-01' },
  { id: 'b6', programme_id: 'p1', categorie: 'charge', libelle: 'Travaux second œuvre', montant: 1400000, statut: 'prevu', date_prevue: '2025-03-01' },
  { id: 'b7', programme_id: 'p1', categorie: 'charge', libelle: 'Honoraires architecte', montant: 420000, statut: 'paye', date_prevue: '2023-07-01' },
  { id: 'b8', programme_id: 'p1', categorie: 'charge', libelle: 'Frais commercialisation', montant: 310000, statut: 'prevu', date_prevue: '2024-12-01' },
  // Marina Bay (p2)
  { id: 'b9', programme_id: 'p2', categorie: 'recette', libelle: 'Ventes phase 1', montant: 3200000, statut: 'encaisse', date_prevue: '2024-10-01' },
  { id: 'b10', programme_id: 'p2', categorie: 'recette', libelle: 'Ventes phase 2', montant: 5800000, statut: 'prevu', date_prevue: '2025-06-01' },
  { id: 'b11', programme_id: 'p2', categorie: 'charge', libelle: 'Acquisition foncière', montant: 3400000, statut: 'paye', date_prevue: '2023-09-01' },
  { id: 'b12', programme_id: 'p2', categorie: 'charge', libelle: 'Travaux gros œuvre', montant: 4100000, statut: 'prevu', date_prevue: '2025-01-01' },
  // Villa Verde (p3)
  { id: 'b13', programme_id: 'p3', categorie: 'recette', libelle: 'Réservations villas', montant: 420000, statut: 'prevu', date_prevue: '2025-09-01' },
  { id: 'b14', programme_id: 'p3', categorie: 'charge', libelle: 'Acquisition terrain', montant: 980000, statut: 'paye', date_prevue: '2024-02-01' },
  { id: 'b15', programme_id: 'p3', categorie: 'charge', libelle: 'Études et permis', montant: 240000, statut: 'paye', date_prevue: '2024-05-01' },
  // Palácio do Rio (p4)
  { id: 'b16', programme_id: 'p4', categorie: 'recette', libelle: 'Ventes appartements', montant: 5400000, statut: 'encaisse', date_prevue: '2024-11-01' },
  { id: 'b17', programme_id: 'p4', categorie: 'charge', libelle: 'Réhabilitation immeuble', montant: 3800000, statut: 'paye', date_prevue: '2024-03-01' },
  { id: 'b18', programme_id: 'p4', categorie: 'charge', libelle: 'Frais notariés et taxes', montant: 540000, statut: 'paye', date_prevue: '2024-01-01' },
]

export const demoAlertes = [
  { id: 'a1', programme_id: 'p1', niveau: 'urgent', titre: 'Permis de construire — Résidence Atlas', description: 'Expiration dans 12 jours · Action requise', lue: false },
  { id: 'a2', programme_id: 'p3', niveau: 'urgent', titre: 'Retard chantier — Villa Verde · 3 semaines', description: 'Impact livraison Q4 · Prestataire à relancer', lue: false },
  { id: 'a3', programme_id: 'p2', niveau: 'attention', titre: 'Paiement retard — Lot M-02 · Marina Bay', description: 'Échéance dépassée de 8 jours · 45 000 DH', lue: false },
  { id: 'a4', programme_id: 'p1', niveau: 'info', titre: 'Rapport mensuel prêt — Avril 2025', description: '4 programmes · Disponible en export PDF', lue: true },
]

export const demoEtapes = [
  { id: 'e1', programme_id: 'p1', libelle: 'Acquisition foncière', date_etape: 'Mars 2023', terminee: true, ordre: 1 },
  { id: 'e2', programme_id: 'p1', libelle: 'Permis de construire', date_etape: 'Juillet 2023', terminee: true, ordre: 2 },
  { id: 'e3', programme_id: 'p1', libelle: 'Démarrage gros œuvre', date_etape: 'Janvier 2024', terminee: true, ordre: 3 },
  { id: 'e4', programme_id: 'p1', libelle: 'Lancement commercialisation', date_etape: 'Avril 2024', terminee: true, ordre: 4 },
  { id: 'e5', programme_id: 'p1', libelle: 'Livraison gros œuvre', date_etape: 'Décembre 2024', terminee: true, ordre: 5 },
  { id: 'e6', programme_id: 'p1', libelle: 'Travaux second œuvre', date_etape: 'Mars 2025', terminee: false, ordre: 6 },
  { id: 'e7', programme_id: 'p1', libelle: 'Livraison finale', date_etape: 'Juillet 2025', terminee: false, ordre: 7 },
  { id: 'e8', programme_id: 'p2', libelle: 'Acquisition foncière', date_etape: 'Septembre 2023', terminee: true, ordre: 1 },
  { id: 'e9', programme_id: 'p2', libelle: 'Permis de construire', date_etape: 'Février 2024', terminee: true, ordre: 2 },
  { id: 'e10', programme_id: 'p2', libelle: 'Démarrage gros œuvre', date_etape: 'Janvier 2025', terminee: false, ordre: 3 },
]
