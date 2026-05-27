import { useNavigate } from 'react-router-dom'
import { useProgrammeDetail } from '../hooks/useProgrammeDetail'
import { Badge, ProgressBar } from './UI'
import { STATUTS, formatMontant } from '../lib/utils'

// Carte cliquable représentant un programme dans une liste.
export default function ProgrammeCard({ programme }) {
  const navigate = useNavigate()
  const { stats, loading } = useProgrammeDetail(programme.id)
  const st = STATUTS[programme.statut] || STATUTS.etude

  return (
    <div
      onClick={() => navigate(`/programmes/${programme.id}`)}
      className="cursor-pointer rounded-xl border border-line bg-white p-3.5 transition-colors hover:border-[#c9c7bd]"
    >
      {/* En-tête */}
      <div className="mb-2.5 flex items-start gap-2.5">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-surface text-lg">
          {programme.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-medium text-ink">{programme.nom}</div>
          <div className="mt-0.5 flex items-center gap-1 text-[11px] text-faint">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {programme.localisation}
          </div>
        </div>
        <div className="text-right">
          <Badge label={st.label} bg={st.bg} text={st.text} />
          <div className="mt-1 text-[10px] text-faint">
            Livraison {programme.livraison}
          </div>
        </div>
      </div>

      {/* Statistiques de lots */}
      <div className="grid grid-cols-4 gap-2">
        <Stat label="Lots" value={loading ? '·' : stats.total} />
        <Stat label="Vendus" value={loading ? '·' : stats.vendus} color="#3B6D11" />
        <Stat label="Réservés" value={loading ? '·' : stats.reserves} color="#0C447C" />
        <Stat label="Libres" value={loading ? '·' : stats.libres} />
      </div>

      {/* Avancement */}
      <div className="mt-2.5">
        <div className="flex justify-between text-[10px] text-faint">
          <span>Avancement commercialisation</span>
          <span className="font-medium text-ink">
            {loading ? '·' : `${stats.avancement}%`}
          </span>
        </div>
        <ProgressBar value={loading ? 0 : stats.avancement} />
      </div>
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className="rounded-md bg-surface p-2">
      <div className="text-[10px] text-faint">{label}</div>
      <div className="text-sm font-medium" style={{ color: color || '#1a1a18' }}>
        {value}
      </div>
    </div>
  )
}
