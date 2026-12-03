import { Link, Navigate, useLocation } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import {
  CATEGORIES,
  cataloguePath,
  categoriePathFor,
  produitPathFor,
  produitsDeCategorie,
  getCataloguePage,
} from '../data/catalog'

const WHATSAPP = (texte) => `https://wa.me/221784389393?text=${encodeURIComponent(texte)}`

function CarteProduit({ produit }) {
  const couverture = produit.images[0]
  return (
    <Link
      to={produitPathFor(produit)}
      className="card-muted group flex flex-col overflow-hidden p-0 transition hover:border-brand"
    >
      <div className="flex aspect-[4/3] items-center justify-center bg-white p-3">
        <img
          src={couverture.src}
          alt={couverture.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 border-t border-slate-100 p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-brand">{produit.modele}</span>
        <h3 className="text-sm font-semibold leading-snug text-slate-900">{produit.nom}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{produit.accroche}</p>
        <span className="mt-2 text-xs font-semibold text-slate-500">Prix sur devis</span>
      </div>
    </Link>
  )
}

function Grille({ produits }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {produits.map((p) => (
        <CarteProduit key={p.slug} produit={p} />
      ))}
    </div>
  )
}

function MenuCategories({ activeSlug }) {
  return (
    <nav aria-label="Catégories du catalogue" className="space-y-1">
      <Link
        to={cataloguePath}
        className={`block rounded-lg px-3 py-2 text-sm transition ${
          !activeSlug ? 'bg-brand/10 font-semibold text-brand' : 'text-slate-700 hover:bg-slate-50'
        }`}
      >
        Tout le catalogue
      </Link>
      {CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          to={categoriePathFor(c.slug)}
          className={`block rounded-lg px-3 py-2 text-sm transition ${
            activeSlug === c.slug ? 'bg-brand/10 font-semibold text-brand' : 'text-slate-700 hover:bg-slate-50'
          }`}
        >
          {c.nom}
          <span className="ml-1 text-xs text-slate-400">({produitsDeCategorie(c.slug).length})</span>
        </Link>
      ))}
    </nav>
  )
}

export default function CataloguePage() {
  const { pathname } = useLocation()
  const page = getCataloguePage(pathname)

  if (!page) return <Navigate to="/404" replace />

  const estCategorie = page.family === 'categorie'
  const categorie = estCategorie ? page.categorie : null
  const produits = estCategorie ? produitsDeCategorie(categorie.slug) : []

  return (
    <>
      <div className="container-page pt-6">
        <Breadcrumbs
          items={[
            { label: 'Accueil', to: '/' },
            { label: 'Catalogue', to: cataloguePath },
            ...(categorie ? [{ label: categorie.nom }] : []),
          ]}
        />
        <header className="mt-5 max-w-3xl">
          <h1 className="font-heading text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
            {estCategorie ? categorie.nom : 'Le matériel que nous livrons'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
            {estCategorie
              ? categorie.description
              : 'Unités dentaires complètes, autoclaves de table et mobilier de cabinet. Photos réelles, fiches détaillées, prix sur devis.'}
          </p>
        </header>
      </div>

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <MenuCategories activeSlug={categorie?.slug} />
          <div className="card-muted mt-6 p-4">
            <p className="text-xs leading-relaxed text-slate-600">
              Vous hésitez entre deux modèles ? Décrivez votre local et votre volume de soins : nous proposons une
              configuration, pas un catalogue à parcourir seul.
            </p>
            <a
              href={WHATSAPP('Bonjour AfriSmile, je souhaite être conseillé sur le choix d’un équipement dentaire.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-3 w-full justify-center text-xs"
            >
              Parler à un conseiller
            </a>
          </div>
        </aside>

        <div>
          {estCategorie ? (
            <Grille produits={produits} />
          ) : (
            <div className="space-y-12">
              {CATEGORIES.map((c) => (
                <section key={c.slug}>
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <h2 className="section-title">{c.nom}</h2>
                      <p className="section-subtitle">{c.accroche}</p>
                    </div>
                    <Link to={categoriePathFor(c.slug)} className="text-sm font-semibold text-brand hover:underline">
                      Voir la catégorie →
                    </Link>
                  </div>
                  <Grille produits={produitsDeCategorie(c.slug)} />
                </section>
              ))}
            </div>
          )}

          <section className="section-shell mt-12">
            <h2 className="section-title">Commander ou demander un devis</h2>
            <p className="section-subtitle">
              Chaque fiche produit donne les éléments visibles et les dimensions connues. Le devis précise la
              configuration retenue, le délai et les conditions de livraison et d’installation.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/devis-materiel-dentaire" className="btn-primary">
                Demander un devis
              </Link>
              <Link to="/service-technique" className="btn-secondary">
                Installation et service technique
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
