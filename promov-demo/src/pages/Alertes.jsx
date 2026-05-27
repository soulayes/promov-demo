import { useState, useEffect } from 'react'
import { db } from '../lib/db'
import { PageHeader } from '../components/Layout'
import { EmptyState } from '../components/UI'
import { NIVEAUX } from '../lib/utils'

export default function Alertes() {
  const [alertes, setAlertes] = useState([])
  const [filtre, setFiltre] = useState('tous')
  const [progs, setProgs] = useState({})

  useEffect(() => {
    db.getAlertes().then(setAlertes)
    db.getProgrammes().then((list) => {
      const map = {}
      list.forEach((p) => (map[p.id] = p.nom))
      setProgs(map)
    })
  }, [])

  const filtres = [
    { key: 'tous', label: 'Toutes' },
    { key: 'urgent', label: 'Urgentes' },
    { key: 'attention', label: 'Attention' },
    { key: 'info', label: 'Info' },
  ]

  const visibles =
    filtre === 'tous'
      ? alertes
      : alertes.filter((a) => a.niveau === filtre)

  return (
    <div>
      <PageHeader
        titre="Alertes"
        sousTitre={`${alertes.filter((a) => !a.lue).length} alertes non lues`}
      />

      <div className="p-4 sm:p-7">
        <div className="mb-4 flex gap-1.5">
          {filtres.map((f) => (
            <button
              key={f.key}
              onClick={() => setFiltre(f.key)}
              className={`rounded-lg border px-3 py-1 text-xs transition-colors ${
                filtre === f.key
                  ? 'border-brand-200 bg-brand-50 font-medium text-brand-800'
                  : 'border-transparent text-muted hover:bg-surface'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {visibles.length === 0 ? (
          <EmptyState icon="🔕" titre="Aucune alerte dans cette catégorie" />
        ) : (
          <div className="overflow-hidden rounded-xl border border-line bg-white">
            {visibles.map((a, i) => {
              const niv = NIVEAUX[a.niveau]
              return (
                <div
                  key={a.id}
                  className={`flex items-start gap-3 px-4 py-3.5 ${
                    i !== 0 ? 'border-t border-line' : ''
                  } ${a.lue ? 'opacity-60' : ''}`}
                >
                  <span
                    className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full"
                    style={{ background: niv.dot }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-medium text-ink">
                      {a.titre}
                    </div>
                    <div className="mt-0.5 text-[11px] text-faint">
                      {a.description}
                    </div>
                    {progs[a.programme_id] && (
                      <div className="mt-1 text-[10px] text-faint">
                        Programme : {progs[a.programme_id]}
                      </div>
                    )}
                  </div>
                  <span
                    className="flex-shrink-0 rounded-md px-2 py-0.5 text-[10px] font-medium"
                    style={{ background: niv.bg, color: niv.text }}
                  >
                    {niv.label}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
