import { useNavigate } from 'react-router-dom'
import { useProgrammes } from '../hooks/useProgrammes'
import { useState, useEffect } from 'react'
import { db } from '../lib/db'
import { PageHeader } from '../components/Layout'
import ProgrammeCard from '../components/ProgrammeCard'
import { KpiCard, Button, SectionTitle, Skeleton } from '../components/UI'
import { NIVEAUX, formatMontant } from '../lib/utils'

export default function Dashboard() {
  const navigate = useNavigate()
  const { programmes, loading } = useProgrammes()
  const [alertes, setAlertes] = useState([])
  const [stats, setStats] = useState(null)

  // Agrège les chiffres de tous les programmes pour les KPIs globaux.
  useEffect(() => {
    db.getAlertes().then(setAlertes)
  }, [])

  useEffect(() => {
    if (!programmes.length) return
    async function agreger() {
      let totalLots = 0,
        totalVendus = 0,
        caEngage = 0
      for (const p of programmes) {
        const lots = await db.getLots(p.id)
        totalLots += lots.length
        totalVendus += lots.filter((l) => l.statut === 'vendu').length
        caEngage += lots
          .filter((l) => l.statut !== 'libre')
          .reduce((s, l) => s + Number(l.prix), 0)
      }
      setStats({ totalLots, totalVendus, caEngage })
    }
    agreger()
  }, [programmes])

  const alertesActives = alertes.filter((a) => !a.lue)

  return (
    <div>
      <PageHeader
        titre="Tableau de bord"
        sousTitre="Vue d'ensemble de votre activité de promotion"
        actions={
          <>
            <Button onClick={() => navigate('/programmes')}>
              Tous les programmes
            </Button>
            <Button variant="primary" onClick={() => navigate('/programmes')}>
              + Nouveau programme
            </Button>
          </>
        }
      />

      <div className="p-4 sm:p-7">
        {/* KPIs globaux */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
          <KpiCard
            label="Programmes actifs"
            value={loading ? '·' : programmes.length}
            sub="Tous pays confondus"
          />
          <KpiCard
            label="Lots en vente"
            value={stats ? stats.totalLots : '·'}
            sub={stats ? `${stats.totalVendus} vendus` : ' '}
          />
          <KpiCard
            label="CA engagé"
            value={stats ? formatMontant(stats.caEngage, '', true) : '·'}
            sub="Lots vendus + réservés"
            accent="#3B6D11"
          />
          <KpiCard
            label="Alertes actives"
            value={alertesActives.length}
            sub={`${alertesActives.filter((a) => a.niveau === 'urgent').length} urgentes`}
            accent={alertesActives.length ? '#A32D2D' : '#1a1a18'}
          />
        </div>

        {/* Programmes en cours */}
        <SectionTitle
          action={
            <Button variant="ghost" onClick={() => navigate('/programmes')}>
              Voir tout
            </Button>
          }
        >
          Programmes en cours
        </SectionTitle>
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {loading
            ? [0, 1].map((i) => <Skeleton key={i} className="h-44" />)
            : programmes
                .slice(0, 2)
                .map((p) => <ProgrammeCard key={p.id} programme={p} />)}
        </div>

        {/* Alertes récentes */}
        <SectionTitle
          action={
            <Button variant="ghost" onClick={() => navigate('/alertes')}>
              Toutes les alertes
            </Button>
          }
        >
          Alertes récentes
        </SectionTitle>
        <div className="overflow-hidden rounded-xl border border-line bg-white">
          {alertes.slice(0, 4).map((a, i) => {
            const niv = NIVEAUX[a.niveau]
            return (
              <div
                key={a.id}
                className={`flex items-start gap-3 px-4 py-3 ${
                  i !== 0 ? 'border-t border-line' : ''
                }`}
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                  style={{ background: niv.dot }}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-ink">{a.titre}</div>
                  <div className="mt-0.5 text-[11px] text-faint">
                    {a.description}
                  </div>
                </div>
                <span
                  className="flex-shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium"
                  style={{ background: niv.bg, color: niv.text }}
                >
                  {niv.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
