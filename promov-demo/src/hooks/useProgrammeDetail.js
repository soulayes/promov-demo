import { useEffect, useState, useMemo } from 'react'
import { db } from '../lib/db'
import { pct } from '../lib/utils'

// Charge toutes les données liées à un programme : lots, intervenants, étapes.
export function useProgrammeDetail(programmeId) {
  const [lots, setLots] = useState([])
  const [intervenants, setIntervenants] = useState([])
  const [etapes, setEtapes] = useState([])
  const [loading, setLoading] = useState(true)

  async function refreshLots() {
    setLots(await db.getLots(programmeId))
  }

  async function refreshAll() {
    const [l, i, e] = await Promise.all([
      db.getLots(programmeId),
      db.getIntervenants(programmeId),
      db.getEtapes(programmeId),
    ])
    setLots(l)
    setIntervenants(i)
    setEtapes(e)
    setLoading(false)
  }

  useEffect(() => {
    if (!programmeId) return
    refreshAll()
    const unsub = db.subscribe('lots', refreshLots)
    return unsub
  }, [programmeId])

  async function modifierLot(id, patch) {
    await db.updateLot(id, patch)
    refreshLots()
  }

  // Statistiques de commercialisation dérivées des lots.
  const stats = useMemo(() => {
    const total = lots.length
    const vendus = lots.filter((l) => l.statut === 'vendu').length
    const reserves = lots.filter((l) => l.statut === 'reserve').length
    const libres = lots.filter((l) => l.statut === 'libre').length
    const caPotentiel = lots.reduce((s, l) => s + Number(l.prix), 0)
    const caEngage = lots
      .filter((l) => l.statut !== 'libre')
      .reduce((s, l) => s + Number(l.prix), 0)
    return {
      total,
      vendus,
      reserves,
      libres,
      caPotentiel,
      caEngage,
      avancement: pct(vendus, total),
    }
  }, [lots])

  return {
    lots,
    intervenants,
    etapes,
    stats,
    loading,
    modifierLot,
    refreshAll,
  }
}
