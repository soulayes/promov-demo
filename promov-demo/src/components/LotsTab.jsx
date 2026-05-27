import { useState } from 'react'
import { Badge, Button } from './UI'
import { STATUTS_LOT, formatMontant } from '../lib/utils'

// Onglet "Lots" — tableau éditable des lots d'un programme.
export default function LotsTab({ lots, devise, onModifierLot }) {
  const [editId, setEditId] = useState(null)

  const cycleStatut = (lot) => {
    const ordre = ['libre', 'reserve', 'vendu']
    const next = ordre[(ordre.indexOf(lot.statut) + 1) % 3]
    onModifierLot(lot.id, { statut: next })
  }

  if (lots.length === 0)
    return (
      <div className="py-10 text-center text-xs text-faint">
        Aucun lot enregistré pour ce programme.
      </div>
    )

  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="min-w-[520px]">
      {/* En-tête de tableau */}
      <div className="grid grid-cols-[60px_1fr_70px_90px_110px_40px] gap-2 border-b border-line px-1 pb-2 text-[10px] font-medium uppercase tracking-wide text-faint">
        <div>Lot</div>
        <div>Type / Surface</div>
        <div className="text-right">Prix</div>
        <div>Statut</div>
        <div>Acquéreur</div>
        <div></div>
      </div>

      {/* Lignes */}
      {lots.map((lot) => {
        const st = STATUTS_LOT[lot.statut]
        return (
          <div
            key={lot.id}
            className="grid grid-cols-[60px_1fr_70px_90px_110px_40px] items-center gap-2 border-b border-line px-1 py-2.5 text-xs last:border-0"
          >
            <div className="font-medium text-ink">{lot.reference}</div>
            <div className="text-muted">
              {lot.type_lot}
              {lot.surface ? ` · ${lot.surface} m²` : ''}
            </div>
            <div className="text-right text-muted">
              {formatMontant(lot.prix, devise)}
            </div>
            <div>
              <button
                onClick={() => cycleStatut(lot)}
                title="Cliquer pour changer le statut"
                className="transition-transform hover:scale-105"
              >
                <Badge label={st.label} bg={st.bg} text={st.text} />
              </button>
            </div>
            <div className="truncate text-muted">
              {lot.acquereur || <span className="text-faint">—</span>}
            </div>
            <div className="text-right">
              <button
                onClick={() => setEditId(editId === lot.id ? null : lot.id)}
                className="text-faint hover:text-ink"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>

            {/* Ligne d'édition dépliable */}
            {editId === lot.id && (
              <div className="col-span-6 mt-1 rounded-lg bg-surface p-3 fade-in">
                <div className="text-[11px] text-muted">
                  Astuce démo : cliquez sur la pastille de statut pour faire
                  défiler Libre → Réservé → Vendu. Les KPIs du programme se
                  recalculent instantanément.
                </div>
              </div>
            )}
          </div>
        )
      })}
      </div>
    </div>
  )
}
