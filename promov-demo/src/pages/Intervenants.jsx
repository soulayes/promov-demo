import { useState, useEffect } from 'react'
import { db } from '../lib/db'
import { PageHeader } from '../components/Layout'
import { Skeleton, EmptyState } from '../components/UI'
import { initiales, avatarColor } from '../lib/utils'

// Vue transversale : tous les intervenants de tous les programmes.
export default function Intervenants() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function charger() {
      const progs = await db.getProgrammes()
      const tout = []
      for (const p of progs) {
        const its = await db.getIntervenants(p.id)
        its.forEach((it) => tout.push({ ...it, programmeNom: p.nom }))
      }
      setData(tout)
      setLoading(false)
    }
    charger()
  }, [])

  return (
    <div>
      <PageHeader
        titre="Intervenants"
        sousTitre={`${data.length} contacts sur l'ensemble des programmes`}
      />

      <div className="p-4 sm:p-7">
        {loading ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
        ) : data.length === 0 ? (
          <EmptyState icon="👥" titre="Aucun intervenant enregistré" />
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {data.map((it) => {
              const col = avatarColor(it.nom)
              return (
                <div
                  key={it.id}
                  className="rounded-xl border border-line bg-white p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-xs font-medium"
                      style={{ background: col.bg, color: col.text }}
                    >
                      {initiales(it.nom)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-ink">
                        {it.nom}
                      </div>
                      <div className="text-[11px] text-faint">{it.role}</div>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1 border-t border-line pt-3 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-faint">Téléphone</span>
                      <span className="text-muted">{it.telephone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-faint">Email</span>
                      <span className="text-brand-600">{it.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-faint">Programme</span>
                      <span className="text-muted">{it.programmeNom}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
