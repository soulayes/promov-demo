import { useState } from 'react'
import { useBilan } from '../hooks/useBilan'
import { KpiCard, Button } from './UI'
import { formatMontant, STATUTS_BILAN } from '../lib/utils'

// =====================================================================
// Module Bilan financier — recettes, charges, marge, édition en direct
// =====================================================================
export default function BilanFinancier({ programmeId, devise = 'DH' }) {
  const {
    loading,
    recettes,
    charges,
    totalRecettes,
    totalCharges,
    marge,
    tauxMarge,
    ajouterLigne,
    modifierLigne,
    supprimerLigne,
  } = useBilan(programmeId)

  const [showForm, setShowForm] = useState(null) // 'recette' | 'charge' | null

  if (loading)
    return <div className="py-8 text-center text-xs text-faint">Chargement du bilan…</div>

  return (
    <div>
      {/* KPIs financiers */}
      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard
          label="Recettes"
          value={formatMontant(totalRecettes, devise, true)}
          sub={`${recettes.length} lignes`}
          accent="#3B6D11"
        />
        <KpiCard
          label="Charges"
          value={formatMontant(totalCharges, devise, true)}
          sub={`${charges.length} lignes`}
          accent="#A32D2D"
        />
        <KpiCard
          label="Marge"
          value={formatMontant(marge, devise, true)}
          sub="Recettes − charges"
          accent={marge >= 0 ? '#3B6D11' : '#A32D2D'}
        />
        <KpiCard
          label="Taux de marge"
          value={`${tauxMarge.toFixed(1)}%`}
          sub={tauxMarge >= 20 ? 'Marge saine' : 'À surveiller'}
          accent={tauxMarge >= 20 ? '#3B6D11' : '#633806'}
        />
      </div>

      {/* Section recettes */}
      <SectionBilan
        titre="Recettes"
        couleur="#3B6D11"
        lignes={recettes}
        devise={devise}
        onModifier={modifierLigne}
        onSupprimer={supprimerLigne}
        onAjouter={() => setShowForm('recette')}
      />

      {/* Section charges */}
      <SectionBilan
        titre="Charges"
        couleur="#A32D2D"
        lignes={charges}
        devise={devise}
        onModifier={modifierLigne}
        onSupprimer={supprimerLigne}
        onAjouter={() => setShowForm('charge')}
      />

      {showForm && (
        <AjoutLigneModal
          categorie={showForm}
          onClose={() => setShowForm(null)}
          onAjouter={async (ligne) => {
            await ajouterLigne(ligne)
            setShowForm(null)
          }}
        />
      )}
    </div>
  )
}

// --- Une section (recettes ou charges) ------------------------------
function SectionBilan({ titre, couleur, lignes, devise, onModifier, onSupprimer, onAjouter }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: couleur }} />
          <span className="text-[13px] font-medium text-ink">{titre}</span>
          <span className="text-[11px] text-faint">({lignes.length})</span>
        </div>
        <Button variant="ghost" onClick={onAjouter}>
          + Ajouter
        </Button>
      </div>

      <div className="overflow-hidden rounded-xl border border-line">
        {lignes.length === 0 ? (
          <div className="py-6 text-center text-xs text-faint">
            Aucune ligne. Cliquez sur « Ajouter » pour commencer.
          </div>
        ) : (
          lignes.map((l, i) => (
            <LigneBilan
              key={l.id}
              ligne={l}
              devise={devise}
              premier={i === 0}
              onModifier={onModifier}
              onSupprimer={onSupprimer}
            />
          ))
        )}
      </div>
    </div>
  )
}

// --- Une ligne éditable ---------------------------------------------
function LigneBilan({ ligne, devise, premier, onModifier, onSupprimer }) {
  const [editMontant, setEditMontant] = useState(false)
  const [valeur, setValeur] = useState(ligne.montant)

  const valider = () => {
    const n = Number(valeur)
    if (!isNaN(n) && n !== ligne.montant) {
      onModifier(ligne.id, { montant: n })
    }
    setEditMontant(false)
  }

  return (
    <div
      className={`flex items-center gap-3 bg-white px-4 py-2.5 ${
        premier ? '' : 'border-t border-line'
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className="text-xs font-medium text-ink">{ligne.libelle}</div>
        <div className="text-[10px] text-faint">
          {STATUTS_BILAN[ligne.statut] || ligne.statut}
          {ligne.date_prevue ? ` · ${ligne.date_prevue}` : ''}
        </div>
      </div>

      {/* Montant éditable au clic */}
      {editMontant ? (
        <input
          autoFocus
          type="number"
          value={valeur}
          onChange={(e) => setValeur(e.target.value)}
          onBlur={valider}
          onKeyDown={(e) => e.key === 'Enter' && valider()}
          className="w-32 rounded-md border border-brand-200 px-2 py-1 text-right text-xs outline-none"
        />
      ) : (
        <button
          onClick={() => {
            setValeur(ligne.montant)
            setEditMontant(true)
          }}
          className="rounded-md px-2 py-1 text-right text-xs font-medium text-ink hover:bg-surface"
          title="Cliquer pour modifier"
        >
          {formatMontant(ligne.montant, devise)}
        </button>
      )}

      <button
        onClick={() => onSupprimer(ligne.id)}
        className="text-faint hover:text-danger-text"
        title="Supprimer"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  )
}

// --- Modale d'ajout de ligne ----------------------------------------
function AjoutLigneModal({ categorie, onClose, onAjouter }) {
  const [form, setForm] = useState({
    libelle: '',
    montant: '',
    statut: 'prevu',
    date_prevue: '',
  })
  const estRecette = categorie === 'recette'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-white p-5 fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-4 text-sm font-semibold text-ink">
          Ajouter une {estRecette ? 'recette' : 'charge'}
        </h3>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-[11px] font-medium text-muted">
              Libellé
            </label>
            <input
              className="modal-input"
              value={form.libelle}
              onChange={(e) => setForm({ ...form, libelle: e.target.value })}
              placeholder={estRecette ? 'ex : Ventes phase 2' : 'ex : Travaux'}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-muted">
              Montant
            </label>
            <input
              className="modal-input"
              type="number"
              value={form.montant}
              onChange={(e) => setForm({ ...form, montant: e.target.value })}
              placeholder="0"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-muted">
              Statut
            </label>
            <select
              className="modal-input"
              value={form.statut}
              onChange={(e) => setForm({ ...form, statut: e.target.value })}
            >
              <option value="prevu">Prévu</option>
              <option value={estRecette ? 'encaisse' : 'paye'}>
                {estRecette ? 'Encaissé' : 'Payé'}
              </option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <Button onClick={onClose}>Annuler</Button>
          <Button
            variant="primary"
            onClick={() =>
              form.libelle &&
              onAjouter({
                categorie,
                libelle: form.libelle,
                montant: Number(form.montant) || 0,
                statut: form.statut,
                date_prevue: form.date_prevue || null,
              })
            }
          >
            Ajouter
          </Button>
        </div>
      </div>
      <style>{`
        .modal-input {
          width: 100%;
          border: 1px solid #e8e6df;
          border-radius: 8px;
          padding: 7px 10px;
          font-size: 13px;
          outline: none;
        }
        .modal-input:focus { border-color: #85B7EB; }
      `}</style>
    </div>
  )
}
