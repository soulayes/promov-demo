// =====================================================================
// Fonctions utilitaires
// =====================================================================

// Formate un montant : 8400000 -> "8,4M DH" ou "8 400 000 DH"
export function formatMontant(montant, devise = 'DH', compact = false) {
  const n = Number(montant) || 0
  if (compact) {
    if (Math.abs(n) >= 1_000_000)
      return (n / 1_000_000).toFixed(1).replace('.', ',') + 'M ' + devise
    if (Math.abs(n) >= 1_000)
      return Math.round(n / 1_000) + 'k ' + devise
  }
  return n.toLocaleString('fr-FR') + ' ' + devise
}

// Pourcentage arrondi
export function pct(part, total) {
  if (!total) return 0
  return Math.round((part / total) * 100)
}

// Métadonnées des statuts de programme
export const STATUTS = {
  etude: { label: 'Étude', bg: '#F1EFE8', text: '#5F5E5A' },
  construction: { label: 'Construction', bg: '#EAF3DE', text: '#3B6D11' },
  commercialisation: { label: 'Commercialisation', bg: '#E6F1FB', text: '#0C447C' },
  livraison: { label: 'Livraison', bg: '#FAEEDA', text: '#633806' },
}

// Métadonnées des statuts de lot
export const STATUTS_LOT = {
  libre: { label: 'Libre', bg: '#F1EFE8', text: '#5F5E5A' },
  reserve: { label: 'Réservé', bg: '#E6F1FB', text: '#0C447C' },
  vendu: { label: 'Vendu', bg: '#EAF3DE', text: '#3B6D11' },
}

// Métadonnées des niveaux d'alerte
export const NIVEAUX = {
  urgent: { label: 'Urgent', bg: '#FCEBEB', text: '#A32D2D', dot: '#E24B4A' },
  attention: { label: 'Attention', bg: '#FAEEDA', text: '#633806', dot: '#EF9F27' },
  info: { label: 'Info', bg: '#E6F1FB', text: '#0C447C', dot: '#378ADD' },
}

// Statuts de ligne de bilan
export const STATUTS_BILAN = {
  prevu: 'Prévu',
  encaisse: 'Encaissé',
  paye: 'Payé',
}

// Initiales depuis un nom : "Bureau El Mansouri" -> "BE"
export function initiales(nom) {
  return (nom || '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0])
    .join('')
    .toUpperCase()
}

// Couleur d'avatar dérivée du nom (déterministe)
const avatarColors = [
  { bg: '#E6F1FB', text: '#0C447C' },
  { bg: '#EAF3DE', text: '#3B6D11' },
  { bg: '#FAEEDA', text: '#633806' },
  { bg: '#FBEAF0', text: '#72243E' },
  { bg: '#EEEDFE', text: '#3C3489' },
]
export function avatarColor(nom) {
  let h = 0
  for (const c of nom || '') h = (h + c.charCodeAt(0)) % avatarColors.length
  return avatarColors[h]
}
