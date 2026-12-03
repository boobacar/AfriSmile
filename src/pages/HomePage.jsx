import { Link } from 'react-router-dom'
import { CATEGORIES, PRODUCTS, produitPathFor, produitsDeCategorie } from '../data/catalog'
import { blogPosts } from '../data/siteData'

// Page d'accueil volontairement sobre : une entrée catalogue, quatre photos réelles,
// trois informations utiles et les derniers guides. Pas de bandeau promotionnel,
// pas de cartes empilées ni de listes de liens déguisées en boutons.

const SELECTION = ['m8-pro', 'i-mta-sp', 'autoclave-mona-lcd', 'canule-aspiration']

const GUIDES = [
  'devis-materiel-dentaire-senegal-comment-comparer-2026',
  'materiel-cabinet-dentaire-complet-prix-senegal-2026',
  'fournisseur-materiel-dentaire-senegal-checklist-pro-2026',
]
  .map((slug) => blogPosts.find((post) => post.slug === slug))
  .filter(Boolean)

const MARCHES = [
  { to: '/materiel-dentaire-senegal', label: 'Sénégal' },
  { to: '/materiel-dentaire-cote-divoire', label: 'Côte d’Ivoire' },
  { to: '/materiel-dentaire-mali', label: 'Mali' },
  { to: '/materiel-dentaire-burkina-faso', label: 'Burkina Faso' },
  { to: '/materiel-dentaire-cameroun', label: 'Cameroun' },
  { to: '/materiel-dentaire-ghana', label: 'Ghana' },
  { to: '/pays', label: 'Tous les pays' },
]

export default function HomePage() {
  const selection = SELECTION.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(Boolean)

  return (
    <main>
      {/* En-tête */}
      <section className="container-page border-b border-slate-200 pb-10 pt-12">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">AfriSmile · Dakar</p>
        <h1 className="mt-4 max-w-3xl font-heading text-3xl font-extrabold leading-tight text-slate-900 md:text-[2.6rem]">
          Matériel dentaire pour les cabinets du Sénégal et d’Afrique de l’Ouest
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-600 md:text-base">
          Unités dentaires, autoclaves, mobilier de cabinet et consommables. Nous livrons, installons et assurons le
          suivi après la mise en service. Le catalogue ne présente que le matériel que nous fournissons réellement, avec
          ses photos.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
          <Link to="/produits" className="font-semibold text-brand-blue underline-offset-4 hover:underline">
            Voir le catalogue →
          </Link>
          <Link to="/devis-materiel-dentaire" className="font-semibold text-brand-blue underline-offset-4 hover:underline">
            Demander un devis
          </Link>
          <a
            href="https://wa.me/221784389393"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline"
          >
            WhatsApp
          </a>
        </div>
      </section>

      {/* Catalogue : liste de catégories */}
      <section className="container-page py-11">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-heading text-xl font-bold text-slate-900">Le catalogue</h2>
          <Link to="/produits" className="text-sm text-slate-500 underline-offset-4 hover:text-brand-blue hover:underline">
            {PRODUCTS.length} références
          </Link>
        </div>
        <ul className="mt-4 border-y border-slate-200">
          {CATEGORIES.map((categorie) => {
            const nombre = produitsDeCategorie(categorie.slug).length
            return (
              <li key={categorie.slug} className="border-b border-slate-200 last:border-b-0">
                <Link
                  to={`/produits/${categorie.slug}`}
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                >
                  <span className="min-w-0">
                    <span className="text-[15px] font-semibold text-slate-900 group-hover:text-brand-blue">
                      {categorie.nom}
                    </span>
                    <span className="mt-0.5 block text-sm text-slate-500 md:mt-0 md:ml-3 md:inline">
                      {categorie.accroche}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-slate-400">
                    {nombre} réf. →
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Sélection de matériel */}
      <section className="container-page pb-12">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {selection.map((produit) => (
            <Link key={produit.slug} to={produitPathFor(produit)} className="group">
              <div className="flex aspect-[4/3] items-center justify-center bg-slate-50">
                <img
                  src={produit.images[0].src}
                  alt={produit.images[0].alt}
                  loading="lazy"
                  className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-slate-500">{produit.modele}</p>
              <p className="mt-1 text-sm font-medium leading-snug text-slate-900 group-hover:text-brand-blue">
                {produit.nom}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Ce que nous faisons */}
      <section className="border-y border-slate-200 bg-slate-50/70">
        <div className="container-page grid gap-8 py-11 md:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Livraison</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Départ atelier, dédouanement et acheminement vers Dakar, Abidjan, Bamako, Ouagadougou, Douala ou Lomé. Le
              devis précise le délai et le lieu de livraison.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Installation</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Montage de l’unité, raccordements, mise en service de l’autoclave et vérification des réglages avec votre
              équipe, dans le cabinet.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Après la mise en service</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Pièces détachées, consommables et assistance technique. Nous restons l’interlocuteur unique du matériel
              que nous avons livré.
            </p>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="container-page py-11">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-heading text-xl font-bold text-slate-900">Guides</h2>
          <Link to="/blog" className="text-sm text-slate-500 underline-offset-4 hover:text-brand-blue hover:underline">
            Tous les articles
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
          {GUIDES.map((post) => (
            <li key={post.id}>
              <Link to={`/blog/${post.slug}`} className="group block py-4">
                <p className="text-[15px] font-medium text-slate-900 group-hover:text-brand-blue">{post.title}</p>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Marchés + contact */}
      <section className="container-page border-t border-slate-200 py-11">
        <div className="grid gap-8 md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <h2 className="font-heading text-xl font-bold text-slate-900">Où nous livrons</h2>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
              {MARCHES.map((marche) => (
                <Link
                  key={marche.to}
                  to={marche.to}
                  className="underline-offset-4 hover:text-brand-blue hover:underline"
                >
                  {marche.label}
                </Link>
              ))}
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-slate-900">Nous écrire</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Décrivez votre cabinet et le matériel recherché : nous répondons par un devis détaillé, sans engagement.
            </p>
            <Link
              to="/devis-materiel-dentaire"
              className="mt-3 inline-block text-sm font-semibold text-brand-blue underline-offset-4 hover:underline"
            >
              Demander un devis →
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
