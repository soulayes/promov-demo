// =====================================================================
// Couche d'accès aux données — API unifiée
// ---------------------------------------------------------------------
// Tous les composants passent par ce fichier. Il bascule automatiquement
// entre le mode démo (données locales en mémoire) et Supabase, selon
// la variable DEMO_MODE. Les composants n'ont pas à savoir lequel.
// =====================================================================

import { supabase, DEMO_MODE } from './supabase'
import {
  demoProgrammes, demoLots, demoIntervenants,
  demoBilan, demoAlertes, demoEtapes,
} from '../data/demoData'

// --- État en mémoire pour le mode démo (clone modifiable) ------------
const store = {
  programmes: structuredClone(demoProgrammes),
  lots: structuredClone(demoLots),
  intervenants: structuredClone(demoIntervenants),
  bilan_lignes: structuredClone(demoBilan),
  alertes: structuredClone(demoAlertes),
  etapes_timeline: structuredClone(demoEtapes),
}

// Abonnés temps réel simulés en mode démo
const listeners = {}
function notify(table) {
  ;(listeners[table] || []).forEach((fn) => fn())
}
function genId() {
  return 'x' + Math.random().toString(36).slice(2, 9)
}

// =====================================================================
// API PUBLIQUE
// =====================================================================

export const db = {
  // --- Lecture -------------------------------------------------------
  async getProgrammes() {
    if (DEMO_MODE) return [...store.programmes]
    const { data } = await supabase
      .from('programmes')
      .select('*')
      .order('created_at')
    return data ?? []
  },

  async getProgramme(id) {
    if (DEMO_MODE) return store.programmes.find((p) => p.id === id) ?? null
    const { data } = await supabase
      .from('programmes')
      .select('*')
      .eq('id', id)
      .single()
    return data ?? null
  },

  async getLots(programmeId) {
    if (DEMO_MODE)
      return store.lots.filter((l) => l.programme_id === programmeId)
    const { data } = await supabase
      .from('lots')
      .select('*')
      .eq('programme_id', programmeId)
      .order('reference')
    return data ?? []
  },

  async getIntervenants(programmeId) {
    if (DEMO_MODE)
      return store.intervenants.filter((i) => i.programme_id === programmeId)
    const { data } = await supabase
      .from('intervenants')
      .select('*')
      .eq('programme_id', programmeId)
    return data ?? []
  },

  async getBilan(programmeId) {
    if (DEMO_MODE)
      return store.bilan_lignes.filter((b) => b.programme_id === programmeId)
    const { data } = await supabase
      .from('bilan_lignes')
      .select('*')
      .eq('programme_id', programmeId)
      .order('date_prevue')
    return data ?? []
  },

  async getEtapes(programmeId) {
    if (DEMO_MODE)
      return store.etapes_timeline
        .filter((e) => e.programme_id === programmeId)
        .sort((a, b) => a.ordre - b.ordre)
    const { data } = await supabase
      .from('etapes_timeline')
      .select('*')
      .eq('programme_id', programmeId)
      .order('ordre')
    return data ?? []
  },

  async getAlertes() {
    if (DEMO_MODE) return [...store.alertes]
    const { data } = await supabase
      .from('alertes')
      .select('*')
      .order('created_at', { ascending: false })
    return data ?? []
  },

  // --- Écriture : bilan ---------------------------------------------
  async addBilanLigne(ligne) {
    if (DEMO_MODE) {
      const row = { id: genId(), ...ligne }
      store.bilan_lignes.push(row)
      notify('bilan_lignes')
      return row
    }
    const { data } = await supabase
      .from('bilan_lignes')
      .insert(ligne)
      .select()
      .single()
    return data
  },

  async updateBilanLigne(id, patch) {
    if (DEMO_MODE) {
      const row = store.bilan_lignes.find((b) => b.id === id)
      if (row) Object.assign(row, patch)
      notify('bilan_lignes')
      return row
    }
    const { data } = await supabase
      .from('bilan_lignes')
      .update(patch)
      .eq('id', id)
      .select()
      .single()
    return data
  },

  async deleteBilanLigne(id) {
    if (DEMO_MODE) {
      store.bilan_lignes = store.bilan_lignes.filter((b) => b.id !== id)
      notify('bilan_lignes')
      return
    }
    await supabase.from('bilan_lignes').delete().eq('id', id)
  },

  // --- Écriture : lots ----------------------------------------------
  async updateLot(id, patch) {
    if (DEMO_MODE) {
      const row = store.lots.find((l) => l.id === id)
      if (row) Object.assign(row, patch)
      notify('lots')
      return row
    }
    const { data } = await supabase
      .from('lots')
      .update(patch)
      .eq('id', id)
      .select()
      .single()
    return data
  },

  async addLot(lot) {
    if (DEMO_MODE) {
      const row = { id: genId(), ...lot }
      store.lots.push(row)
      notify('lots')
      return row
    }
    const { data } = await supabase
      .from('lots')
      .insert(lot)
      .select()
      .single()
    return data
  },

  // --- Écriture : programmes ----------------------------------------
  async addProgramme(prog) {
    if (DEMO_MODE) {
      const row = { id: genId(), ...prog }
      store.programmes.push(row)
      notify('programmes')
      return row
    }
    const { data: user } = await supabase.auth.getUser()
    const { data } = await supabase
      .from('programmes')
      .insert({ ...prog, user_id: user?.user?.id })
      .select()
      .single()
    return data
  },

  // --- Temps réel ----------------------------------------------------
  // Renvoie une fonction de désabonnement, comme l'API Supabase.
  subscribe(table, callback) {
    if (DEMO_MODE) {
      listeners[table] = listeners[table] || []
      listeners[table].push(callback)
      return () => {
        listeners[table] = listeners[table].filter((fn) => fn !== callback)
      }
    }
    const channel = supabase
      .channel('rt-' + table)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table },
        callback,
      )
      .subscribe()
    return () => supabase.removeChannel(channel)
  },
}
