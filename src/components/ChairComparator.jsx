import { Link } from 'react-router-dom'
import { produitsDeCategorie, produitPathFor } from '../data/catalog'

// Comparateur alimenté par le catalogue réel : aucune caractéristique inventée,
// seules les informations présentes sur les fiches produits sont reprises.
export default function ChairComparator() {
  const chairs = produitsDeCategorie('unites-dentaires')

  const valeur = (produit, label) => produit.specs.find((s) => s.label === label)?.value || '—'

  return (
    <section className="card min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="section-title">Comparateur d’unités dentaires</h2>
          <p className="section-subtitle mt-1">Les six modèles côte à côte, sur les critères qui changent le quotidien au fauteuil.</p>
        </div>
        <span className="chip">Prix sur devis</span>
      </div>
      <div className="mt-5 w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="min-w-[720px] text-sm">
          <thead>
            <tr className="bg-brand-light text-left text-brand-dark">
              <th className="p-3 font-semibold">Modèle</th>
              <th className="p-3 font-semibold">Éclairage</th>
              <th className="p-3 font-semibold">Console</th>
              <th className="p-3 font-semibold">Finitions</th>
              <th className="p-3 font-semibold">Tarif</th>
            </tr>
          </thead>
          <tbody>
            {chairs.map((chair) => (
              <tr key={chair.slug} className="border-b border-slate-100 bg-white transition hover:bg-slate-50 last:border-none">
                <td className="p-3 font-medium text-slate-800">
                  <Link to={produitPathFor(chair)} className="hover:text-brand-blue">
                    {chair.modele}
                  </Link>
                </td>
                <td className="p-3 text-slate-600">{valeur(chair, 'Éclairage')}</td>
                <td className="p-3 text-slate-600">{valeur(chair, 'Instrumentation')}</td>
                <td className="p-3 text-slate-600">{valeur(chair, 'Finitions') || valeur(chair, 'Finition')}</td>
                <td className="p-3 font-semibold text-brand-blue">Sur devis</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Caractéristiques issues des fiches fournisseur. La configuration exacte est confirmée sur le devis.
      </p>
    </section>
  )
}
