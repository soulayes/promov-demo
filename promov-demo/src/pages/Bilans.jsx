import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { db } from '../lib/db'
import { PageHeader } from '../components/Layout'
import { KpiCard, Skeleton, Button } from '../components/UI'
import { formatMontant } from '../lib/utils'
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell,
} from 'recharts'

// Vue consolidée : bilan financier de tous les programmes.
export default function Bilans() {
  const navigate = useNavigate()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function charger() {
      const progs = await db.getProgrammes()
      const result = []
      for (const p of progs) {
        const bilan = await db.getBilan(p.id)
        const recettes = bilan
          .filter((b) => b.categorie === 'recette')
          .reduce((s, b) => s + Number(b.montant), 0)
        const charges = bilan
          .filter((b) => b.categorie === 'charge')
          .reduce((s, b) => s + Number(b.montant), 0)
        result.push({
          id: p.id,
          nom: p.nom,
          devise: p.devise,
          recettes,
          charges,
          marge: recettes - charges,
        })
      }
      setRows(result)
      setLoading(false)
    }
    charger()
  }, [])

  // Note : les montants sont sommés en valeur brute. En production il
  // faudrait convertir DH/€ dans une devise commune avant d'agréger.
  const totalRecettes = rows.reduce((s, r) => s + r.recettes, 0)
  const totalCharges = rows.reduce((s, r) => s + r.charges, 0)
  const totalMarge = totalRecettes - totalCharges

  const chartData = rows.map((r) => ({
    nom: r.nom.length > 14 ? r.nom.slice(0, 13) + '…' : r.nom,
    Recettes: r.recettes,
    Charges: r.charges,
  }))

  return (
    <div>
      <PageHeader
        titre="Bilans financiers"
        sousTitre="Vue consolidée de tous les programmes"
      />

      <div className="p-4 sm:p-7">
        {loading ? (
          <Skeleton className="h-64" />
        ) : (
          <>
            {/* KPIs consolidés */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <KpiCard
                label="Recettes totales"
                value={formatMontant(totalRecettes, '', true)}
                sub="Tous programmes"
                accent="#3B6D11"
              />
              <KpiCard
                label="Charges totales"
                value={formatMontant(totalCharges, '', true)}
                sub="Tous programmes"
                accent="#A32D2D"
              />
              <KpiCard
                label="Marge consolidée"
                value={formatMontant(totalMarge, '', true)}
                sub="Recettes − charges"
                accent={totalMarge >= 0 ? '#3B6D11' : '#A32D2D'}
              />
            </div>

            {/* Graphique comparatif */}
            <div className="mb-6 rounded-xl border border-line bg-white p-4">
              <div className="mb-3 text-[13px] font-medium text-ink">
                Recettes vs charges par programme
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={chartData} barGap={4}>
                  <XAxis
                    dataKey="nom"
                    tick={{ fontSize: 11, fill: '#9b9a92' }}
                    axisLine={{ stroke: '#e8e6df' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#9b9a92' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
                  />
                  <Tooltip
                    formatter={(v) => formatMontant(v, '', true)}
                    contentStyle={{
                      fontSize: 12,
                      borderRadius: 8,
                      border: '1px solid #e8e6df',
                    }}
                  />
                  <Bar dataKey="Recettes" radius={[3, 3, 0, 0]}>
                    {chartData.map((_, i) => (
                      <Cell key={i} fill="#639922" />
                    ))}
                  </Bar>
                  <Bar dataKey="Charges" radius={[3, 3, 0, 0]}>
                    {chartData.map((_, i) => (
                      <Cell key={i} fill="#E24B4A" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Tableau détaillé */}
            <div className="overflow-hidden rounded-xl border border-line bg-white">
             <div className="overflow-x-auto">
              <div className="min-w-[560px]">
              <div className="grid grid-cols-[1fr_110px_110px_110px_80px] gap-2 border-b border-line bg-surface px-4 py-2.5 text-[10px] font-medium uppercase tracking-wide text-faint">
                <div>Programme</div>
                <div className="text-right">Recettes</div>
                <div className="text-right">Charges</div>
                <div className="text-right">Marge</div>
                <div></div>
              </div>
              {rows.map((r, i) => (
                <div
                  key={r.id}
                  className={`grid grid-cols-[1fr_110px_110px_110px_80px] items-center gap-2 px-4 py-3 text-xs ${
                    i !== 0 ? 'border-t border-line' : ''
                  }`}
                >
                  <div className="font-medium text-ink">{r.nom}</div>
                  <div className="text-right text-muted">
                    {formatMontant(r.recettes, r.devise, true)}
                  </div>
                  <div className="text-right text-muted">
                    {formatMontant(r.charges, r.devise, true)}
                  </div>
                  <div
                    className="text-right font-medium"
                    style={{ color: r.marge >= 0 ? '#3B6D11' : '#A32D2D' }}
                  >
                    {formatMontant(r.marge, r.devise, true)}
                  </div>
                  <div className="text-right">
                    <Button
                      variant="ghost"
                      onClick={() => navigate(`/programmes/${r.id}`)}
                    >
                      Détail
                    </Button>
                  </div>
                </div>
              ))}
              </div>
             </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
