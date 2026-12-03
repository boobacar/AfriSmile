import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { CATEGORIES, PRODUCTS, categoriePathFor, produitPathFor } from '../data/catalog'

// Page « gammes » : elle liste les lignes de modèles réellement proposées.
// Aucune marque tierce n'est citée comme partenaire si nous ne la distribuons pas.
const GAMMES = [
  {
    nom: 'Gamme M9+',
    resume: 'Haut de gamme, finitions Black et Gold.',
    produits: PRODUCTS.filter((p) => p.slug === 'm9-plus'),
  },
  {
    nom: 'Gamme M8+ PRO',
    resume: 'Unité complète de référence, cinq finitions.',
    produits: PRODUCTS.filter((p) => p.slug === 'm8-pro'),
  },
  {
    nom: 'Gamme M2+',
    resume: 'Milieu de gamme équipé : console large avec écran.',
    produits: PRODUCTS.filter((p) => p.slug === 'm2-plus'),
  },
  {
    nom: 'Gamme M1',
    resume: 'Configuration simple, montage au sol ou en hauteur.',
    produits: PRODUCTS.filter((p) => p.slug === 'm1' || p.slug === 'm1-top-mounted'),
  },
  {
    nom: 'Série C1',
    resume: 'Format compact pour les salles de soins à surface limitée.',
    produits: PRODUCTS.filter((p) => p.slug === 'c1'),
  },
  {
    nom: 'ESCO MONA',
    resume: 'Autoclaves de table MONA-LCD, de 8 à 23 litres.',
    produits: PRODUCTS.filter((p) => p.slug === 'autoclave-mona-lcd'),
  },
]

export default function BrandsPage() {
  return (
    <main className="container-page page-wrap space-y-8">
      <PageHero
        eyebrow="Gammes"
        title="Les gammes que nous distribuons, sans détour"
        subtitle="Une unité dentaire, ce n’est pas un logo sur une brochure : c’est un fauteuil, un éclairage, une console et un service derrière. Voici les lignes de modèles que nous livrons, avec leurs finitions et leurs configurations réelles."
        showImage={false}
        chips={['Unités dentaires', 'Stérilisation', 'Mobilier']}
      />

      <section className="section-shell">
        <h2 className="section-title">Nos gammes</h2>
        <p className="section-subtitle">
          Chaque gamme renvoie aux fiches produit correspondantes : photos fournisseur, caractéristiques visibles et
          devis détaillé.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GAMMES.map((gamme) => (
            <article key={gamme.nom} className="card">
              <h3 className="font-heading text-xl font-bold text-brand-dark">{gamme.nom}</h3>
              <p className="mt-2 text-sm text-slate-600">{gamme.resume}</p>
              <ul className="mt-4 space-y-2">
                {gamme.produits.map((produit) => (
                  <li key={produit.slug}>
                    <Link
                      to={produitPathFor(produit)}
                      className="text-sm font-semibold text-brand-blue transition hover:text-brand-cyan"
                    >
                      {produit.nom} →
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <h2 className="section-title">Par catégorie</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((categorie) => (
            <Link key={categorie.slug} to={categoriePathFor(categorie.slug)} className="btn-secondary">
              {categorie.nom}
            </Link>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Les modèles et finitions disponibles évoluent selon les arrivages. Le devis confirme la référence exacte
          avant commande.
        </p>
      </section>
    </main>
  )
}
