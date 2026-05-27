import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useProgramme } from '../hooks/useProgrammes'
import { useProgrammeDetail } from '../hooks/useProgrammeDetail'
import { PageHeader } from '../components/Layout'
import { KpiCard, Button, Badge, Skeleton } from '../components/UI'
import LotsTab from '../components/LotsTab'
import { IntervenantsTab, TimelineTab } from '../components/DetailTabs'
import BilanFinancier from '../components/BilanFinancier'
import { STATUTS, formatMontant } from '../lib/utils'

const ONGLETS = [
  { key: 'lots', label: 'Lots' },
  { key: 'intervenants', label: 'Intervenants' },
  { key: 'timeline', label: 'Timeline' },
  { key: 'bilan', label: 'Bilan financier' },
]

export default function ProgrammeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { programme, loading: loadingProg } = useProgramme(id)
  const { lots, intervenants, etapes, stats, loading, modifierLot } =
    useProgrammeDetail(id)
  const [onglet, setOnglet] = useState('lots')

  if (loadingProg)
    return (
      <div className="p-4 sm:p-7">
        <Skeleton className="mb-4 h-8 w-64" />
        <Skeleton className="h-44" />
      </div>
    )

  if (!programme)
    return (
      <div className="p-4 sm:p-7 text-center text-sm text-muted">
        Programme introuvable.
        <div className="mt-3">
          <Button onClick={() => navigate('/programmes')}>
            Retour aux programmes
          </Button>
        </div>
      </div>
    )

  const st = STATUTS[programme.statut] || STATUTS.etude

  return (
    <div>
      <PageHeader
        titre={
          <span className="flex items-center gap-2.5">
            {programme.icon} {programme.nom}
          </span>
        }
        sousTitre={programme.localisation}
        actions={
          <>
            <Button onClick={() => navigate('/programmes')}>← Retour</Button>
            <Button variant="primary">Export PDF</Button>
          </>
        }
      />

      <div className="p-4 sm:p-7">
        {/* Bandeau statut */}
        <div className="mb-5 flex items-center gap-3">
          <Badge label={st.label} bg={st.bg} text={st.text} />
          <span className="text-xs text-faint">
            Livraison prévue : {programme.livraison}
          </span>
        </div>

        {/* KPIs du programme */}
        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <KpiCard
            label="Total lots"
            value={loading ? '·' : stats.total}
            sub={loading ? ' ' : `${stats.libres} encore libres`}
          />
          <KpiCard
            label="CA potentiel"
            value={loading ? '·' : formatMontant(stats.caPotentiel, programme.devise, true)}
            sub="Tous lots confondus"
          />
          <KpiCard
            label="CA engagé"
            value={loading ? '·' : formatMontant(stats.caEngage, programme.devise, true)}
            sub={loading ? ' ' : `${stats.avancement}% commercialisé`}
            accent="#3B6D11"
          />
          <KpiCard
            label="Intervenants"
            value={loading ? '·' : intervenants.length}
            sub="Sur le projet"
          />
        </div>

        {/* Onglets */}
        <div className="overflow-hidden rounded-xl border border-line bg-white">
          <div className="flex overflow-x-auto border-b border-line px-3">
            {ONGLETS.map((o) => (
              <button
                key={o.key}
                onClick={() => setOnglet(o.key)}
                className={`-mb-px whitespace-nowrap border-b-2 px-3 py-2.5 text-xs transition-colors ${
                  onglet === o.key
                    ? 'border-brand-400 font-medium text-brand-800'
                    : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="p-4">
            {onglet === 'lots' && (
              <LotsTab
                lots={lots}
                devise={programme.devise}
                onModifierLot={modifierLot}
              />
            )}
            {onglet === 'intervenants' && (
              <IntervenantsTab intervenants={intervenants} />
            )}
            {onglet === 'timeline' && <TimelineTab etapes={etapes} />}
            {onglet === 'bilan' && (
              <BilanFinancier programmeId={id} devise={programme.devise} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
