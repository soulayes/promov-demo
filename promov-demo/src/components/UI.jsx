// =====================================================================
// Petits composants UI réutilisables
// =====================================================================

// --- Badge / pastille de statut --------------------------------------
export function Badge({ label, bg, text }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium"
      style={{ background: bg, color: text }}
    >
      {label}
    </span>
  )
}

// --- Carte KPI -------------------------------------------------------
export function KpiCard({ label, value, sub, accent }) {
  return (
    <div className="rounded-xl border border-line bg-white p-3.5">
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-wide text-faint">
        {label}
      </div>
      <div
        className="text-[22px] font-medium leading-tight"
        style={{ color: accent || '#1a1a18' }}
      >
        {value}
      </div>
      {sub && <div className="mt-0.5 text-[11px] text-faint">{sub}</div>}
    </div>
  )
}

// --- Barre de progression -------------------------------------------
export function ProgressBar({ value, color }) {
  const c = color || (value > 70 ? '#639922' : value > 30 ? '#378ADD' : '#E24B4A')
  return (
    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.min(100, value)}%`, background: c }}
      />
    </div>
  )
}

// --- Bouton ----------------------------------------------------------
export function Button({ children, variant = 'default', onClick, type = 'button', className = '' }) {
  const base =
    'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors'
  const styles = {
    default: 'border border-line bg-white text-ink hover:bg-surface',
    primary: 'bg-brand-400 text-white hover:bg-brand-600',
    ghost: 'text-muted hover:bg-surface',
    danger: 'border border-line bg-white text-danger-text hover:bg-danger-bg',
  }
  return (
    <button type={type} onClick={onClick} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  )
}

// --- État vide -------------------------------------------------------
export function EmptyState({ icon = '📭', titre, sousTitre }) {
  return (
    <div className="py-14 text-center">
      <div className="mb-3 text-3xl">{icon}</div>
      <div className="mb-1 text-sm font-medium text-muted">{titre}</div>
      {sousTitre && <div className="text-xs text-faint">{sousTitre}</div>}
    </div>
  )
}

// --- Skeleton de chargement -----------------------------------------
export function Skeleton({ className = '' }) {
  return (
    <div className={`animate-pulse rounded-lg bg-line ${className}`} />
  )
}

// --- En-tête de section ---------------------------------------------
export function SectionTitle({ children, action }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-[13px] font-medium text-ink">{children}</h2>
      {action}
    </div>
  )
}
