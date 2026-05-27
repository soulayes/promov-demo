import { useEffect, useState, useMemo } from 'react'
import { db } from '../lib/db'

// Hook du module Bilan financier.
// Charge les lignes, écoute le temps réel, et expose les totaux calculés.
export function useBilan(programmeId) {
  const [lignes, setLignes] = useState([])
  const [loading, setLoading] = useState(true)

  async function refresh() {
    const data = await db.getBilan(programmeId)
    setLignes(data)
    setLoading(false)
  }

  useEffect(() => {
    if (!programmeId) return
    refresh()
    // Souscription temps réel : toute modification re-synchronise la vue.
    const unsub = db.subscribe('bilan_lignes', refresh)
    return unsub
  }, [programmeId])

  async function ajouterLigne(ligne) {
    await db.addBilanLigne({ programme_id: programmeId, ...ligne })
    refresh()
  }

  async function modifierLigne(id, patch) {
    await db.updateBilanLigne(id, patch)
    refresh()
  }

  async function supprimerLigne(id) {
    await db.deleteBilanLigne(id)
    refresh()
  }

  // Totaux dérivés — recalculés automatiquement à chaque changement.
  const totaux = useMemo(() => {
    const recettes = lignes.filter((l) => l.categorie === 'recette')
    const charges = lignes.filter((l) => l.categorie === 'charge')
    const totalRecettes = recettes.reduce((s, l) => s + Number(l.montant), 0)
    const totalCharges = charges.reduce((s, l) => s + Number(l.montant), 0)
    const marge = totalRecettes - totalCharges
    const tauxMarge = totalRecettes ? (marge / totalRecettes) * 100 : 0
    return {
      recettes,
      charges,
      totalRecettes,
      totalCharges,
      marge,
      tauxMarge,
    }
  }, [lignes])

  return { lignes, loading, ...totaux, ajouterLigne, modifierLigne, supprimerLigne }
}
