import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

// Coquille de l'application : sidebar fixe + zone de contenu défilante.
export default function Layout() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f4f3ef]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}

// En-tête de page réutilisable, posé en haut de chaque vue.
export function PageHeader({ titre, sousTitre, actions }) {
  return (
    <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-white/95 px-7 py-3.5 backdrop-blur">
      <div>
        <h1 className="text-[15px] font-semibold text-ink">{titre}</h1>
        {sousTitre && (
          <p className="mt-0.5 text-xs text-faint">{sousTitre}</p>
        )}
      </div>
      {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
    </div>
  )
}
