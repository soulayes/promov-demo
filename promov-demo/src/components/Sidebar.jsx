import { NavLink } from 'react-router-dom'
import { DEMO_MODE } from '../lib/supabase'

const Icon = ({ path }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>
)

const ICONS = {
  dashboard: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
  building: 'M3 21h18M5 21V7l8-4v18M19 21V11l-6-3',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  chart: 'M3 3v18h18M18 17V9M13 17V5M8 17v-3',
}

const navItems = [
  { to: '/', label: 'Tableau de bord', icon: 'dashboard', end: true },
  { to: '/programmes', label: 'Programmes', icon: 'building', badge: '4' },
  { to: '/alertes', label: 'Alertes', icon: 'bell', badge: '3', urgent: true },
  { to: '/intervenants', label: 'Intervenants', icon: 'users' },
  { to: '/bilans', label: 'Bilans financiers', icon: 'chart' },
]

// Contenu interne de la sidebar, partage entre desktop et mobile.
function SidebarContent({ onNavigate }) {
  return (
    <>
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-line p-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-400 text-sm font-semibold text-white">
          P
        </div>
        <span className="text-sm font-semibold text-ink">Promov</span>
        <span className="ml-auto rounded-md bg-brand-50 px-1.5 py-0.5 text-[10px] font-medium text-brand-400">
          Beta
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors ${
                isActive
                  ? 'bg-brand-50 font-medium text-brand-800'
                  : 'text-muted hover:bg-surface'
              }`
            }
          >
            <Icon path={ICONS[item.icon]} />
            <span>{item.label}</span>
            {item.badge && (
              <span
                className="ml-auto rounded-md px-1.5 py-0.5 text-[10px] font-medium text-white"
                style={{ background: item.urgent ? '#E24B4A' : '#378ADD' }}
              >
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Indicateur de mode */}
      {DEMO_MODE && (
        <div className="mx-3 mb-2 rounded-lg bg-warn-bg px-2.5 py-2 text-[10px] leading-relaxed text-warn-text">
          <span className="font-medium">Mode demo</span> &mdash; donnees fictives.
          Branche Supabase via le fichier .env
        </div>
      )}

      {/* Utilisateur */}
      <div className="border-t border-line p-3">
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-surface">
          <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-[11px] font-medium text-brand-800">
            KA
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-ink">Karim Alami</div>
            <div className="text-[10px] text-faint">Plan Pro &middot; Maroc</div>
          </div>
        </div>
      </div>
    </>
  )
}

// Barre superieure mobile : visible uniquement sous le point de rupture md.
export function MobileTopBar({ onOpenMenu }) {
  return (
    <div className="flex items-center gap-3 border-b border-line bg-white px-4 py-3 md:hidden">
      <button
        onClick={onOpenMenu}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted"
        aria-label="Ouvrir le menu"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12h18M3 6h18M3 18h18" />
        </svg>
      </button>
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-400 text-xs font-semibold text-white">
          P
        </div>
        <span className="text-sm font-semibold text-ink">Promov</span>
      </div>
    </div>
  )
}

// Sidebar principale.
// - Desktop (md et plus) : colonne fixe toujours visible.
// - Mobile : panneau coulissant par-dessus le contenu, ouvert via le hamburger.
export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Version desktop : fixe */}
      <aside className="hidden w-[224px] flex-shrink-0 flex-col border-r border-line bg-white md:flex">
        <SidebarContent />
      </aside>

      {/* Version mobile : panneau coulissant + voile sombre */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <aside className="absolute left-0 top-0 flex h-full w-[260px] flex-col bg-white shadow-xl fade-in">
            <SidebarContent onNavigate={onClose} />
          </aside>
        </div>
      )}
    </>
  )
}
