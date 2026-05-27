import { useState } from 'react'
import { useProgrammes } from '../hooks/useProgrammes'
import { PageHeader } from '../components/Layout'
import ProgrammeCard from '../components/ProgrammeCard'
import { Button, Skeleton, EmptyState } from '../components/UI'
import { STATUTS } from '../lib/utils'

const FILTRES = [
  { key: 'tous', label: 'Tous' },
  { key: 'etude', label: 'Étude' },
  { key: 'construction', label: 'Construction' },
  { key: 'commercialisation', label: 'Commercialisation' },
  { key: 'livraison', label: 'Livraison' },
]

export default function Programmes() {
  const { programmes, loading, ajouterProgramme } = useProgrammes()
  const [filtre, setFiltre] = useState('tous')
  const [showForm, setShowForm] = useState(false)

  const visibles =
    filtre === 'tous'
      ? programmes
      : programmes.filter((p) => p.statut === filtre)

  return (
    <div>
      <PageHeader
        titre="Programmes"
        sousTitre={`${programmes.length} programmes au total`}
        actions={
          <Button variant="primary" onClick={() => setShowForm(true)}>
            + Nouveau programme
          </Button>
        }
      />

      <div className="p-4 sm:p-7">
        {/* Filtres par statut */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {FILTRES.map((f) => (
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

        {/* Grille de programmes */}
        {loading ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-44" />
            ))}
          </div>
        ) : visibles.length === 0 ? (
          <EmptyState
            icon="🏗️"
            titre="Aucun programme dans cette catégorie"
            sousTitre="Changez de filtre ou créez un nouveau programme"
          />
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {visibles.map((p) => (
              <ProgrammeCard key={p.id} programme={p} />
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <NouveauProgrammeModal
          onClose={() => setShowForm(false)}
          onCreate={async (data) => {
            await ajouterProgramme(data)
            setShowForm(false)
          }}
        />
      )}
    </div>
  )
}

// --- Modale de création de programme --------------------------------
function NouveauProgrammeModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    nom: '',
    localisation: '',
    pays: 'maroc',
    statut: 'etude',
    icon: '🏢',
    livraison: '',
    devise: 'DH',
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl bg-white p-5 fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-4 text-sm font-semibold text-ink">
          Nouveau programme
        </h3>

        <div className="space-y-3">
          <Champ label="Nom du programme">
            <input
              className="input"
              value={form.nom}
              onChange={set('nom')}
              placeholder="ex : Résidence Le Parc"
            />
          </Champ>
          <Champ label="Localisation">
            <input
              className="input"
              value={form.localisation}
              onChange={set('localisation')}
              placeholder="ex : Casablanca, Maroc"
            />
          </Champ>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Champ label="Pays">
              <select
                className="input"
                value={form.pays}
                onChange={(e) => {
                  const pays = e.target.value
                  setForm({
                    ...form,
                    pays,
                    devise: pays === 'maroc' ? 'DH' : '€',
                  })
                }}
              >
                <option value="maroc">Maroc</option>
                <option value="espagne">Espagne</option>
                <option value="portugal">Portugal</option>
              </select>
            </Champ>
            <Champ label="Statut">
              <select className="input" value={form.statut} onChange={set('statut')}>
                {Object.entries(STATUTS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </Champ>
          </div>
          <Champ label="Livraison prévue">
            <input
              className="input"
              value={form.livraison}
              onChange={set('livraison')}
              placeholder="ex : T4 2026"
            />
          </Champ>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button onClick={onClose}>Annuler</Button>
          <Button
            variant="primary"
            onClick={() => form.nom && onCreate(form)}
          >
            Créer le programme
          </Button>
        </div>
      </div>
      <style>{`
        .input {
          width: 100%;
          border: 1px solid #e8e6df;
          border-radius: 8px;
          padding: 7px 10px;
          font-size: 13px;
          outline: none;
        }
        .input:focus { border-color: #85B7EB; }
      `}</style>
    </div>
  )
}

function Champ({ label, children }) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-medium text-muted">
        {label}
      </label>
      {children}
    </div>
  )
}
