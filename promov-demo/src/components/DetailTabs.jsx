import { initiales, avatarColor } from '../lib/utils'

// --- Onglet Intervenants --------------------------------------------
export function IntervenantsTab({ intervenants }) {
  if (intervenants.length === 0)
    return (
      <div className="py-10 text-center text-xs text-faint">
        Aucun intervenant enregistré.
      </div>
    )

  return (
    <div>
      {intervenants.map((it) => {
        const col = avatarColor(it.nom)
        return (
          <div
            key={it.id}
            className="flex items-center gap-3 border-b border-line py-2.5 last:border-0"
          >
            <div
              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-medium"
              style={{ background: col.bg, color: col.text }}
            >
              {initiales(it.nom)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium text-ink">{it.nom}</div>
              <div className="text-[11px] text-faint">{it.role}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-muted">{it.telephone}</div>
              <div className="text-[10px] text-faint">{it.email}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// --- Onglet Timeline ------------------------------------------------
export function TimelineTab({ etapes }) {
  if (etapes.length === 0)
    return (
      <div className="py-10 text-center text-xs text-faint">
        Aucune étape planifiée.
      </div>
    )

  return (
    <div className="py-1">
      {etapes.map((et, i) => (
        <div
          key={et.id}
          className="flex items-start gap-3 border-b border-line py-2.5 last:border-0"
        >
          {/* Pastille + ligne verticale */}
          <div className="flex flex-col items-center">
            <div
              className="flex h-5 w-5 items-center justify-center rounded-full"
              style={{ background: et.terminee ? '#EAF3DE' : '#F1EFE8' }}
            >
              {et.terminee ? (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#3B6D11" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              ) : (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9b9a92" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 3" />
                </svg>
              )}
            </div>
          </div>
          <div className="flex-1">
            <div
              className="text-xs font-medium"
              style={{ color: et.terminee ? '#1a1a18' : '#6b6a64' }}
            >
              {et.libelle}
            </div>
          </div>
          <div className="text-[11px] text-faint">{et.date_etape}</div>
        </div>
      ))}
    </div>
  )
}
