import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar, { MobileTopBar } from './Sidebar'

// Coquille de l'application : sidebar (fixe sur desktop, coulissante sur
// mobile) + zone de contenu defilante.
export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-[#f4f3ef]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <MobileTopBar onOpenMenu={() => setMobileMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

// En-tete de page reutilisable, pose en haut de chaque vue.
// Sur mobile, le titre et les actions passent en colonne.
export function PageHeader({ titre, sousTitre, actions }) {
  return (
    <div className="sticky top-0 z-10 border-b border-line bg-white/95 px-4 py-3 backdrop-blur sm:px-7 sm:py-3.5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[15px] font-semibold text-ink">{titre}</h1>
          {sousTitre && (
            <p className="mt-0.5 text-xs text-faint">{sousTitre}</p>
          )}
        </div>
        {actions && (
          <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}
