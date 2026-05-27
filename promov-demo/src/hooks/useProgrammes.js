import { useEffect, useState } from 'react'
import { db } from '../lib/db'

// Charge la liste des programmes et fournit une fonction d'ajout.
export function useProgrammes() {
  const [programmes, setProgrammes] = useState([])
  const [loading, setLoading] = useState(true)

  async function refresh() {
    const data = await db.getProgrammes()
    setProgrammes(data)
    setLoading(false)
  }

  useEffect(() => {
    refresh()
    const unsub = db.subscribe('programmes', refresh)
    return unsub
  }, [])

  async function ajouterProgramme(prog) {
    await db.addProgramme(prog)
    refresh()
  }

  return { programmes, loading, ajouterProgramme, refresh }
}

// Charge un seul programme par son id.
export function useProgramme(id) {
  const [programme, setProgramme] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    let actif = true
    db.getProgramme(id).then((p) => {
      if (actif) {
        setProgramme(p)
        setLoading(false)
      }
    })
    return () => {
      actif = false
    }
  }, [id])

  return { programme, loading }
}
