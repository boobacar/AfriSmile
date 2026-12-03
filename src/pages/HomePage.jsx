import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import PromoBanner from '../components/PromoBanner'
import QuoteForm from '../components/QuoteForm'
import ChairComparator from '../components/ChairComparator'
import PageHero from '../components/PageHero'
import { blogPosts, brands, categories } from '../data/siteData'
import { PRODUCTS, produitPathFor } from '../data/catalog'

const trustSignals = ['Livraison & installation', 'Assistance rapide', 'Formation de votre équipe', 'Conseils avant achat']
const prioritySeoSlugs = [
  'fournisseur-materiel-dentaire-senegal-checklist-pro-2026',
  'devis-materiel-dentaire-senegal-comment-comparer-2026',
  'materiel-cabinet-dentaire-complet-prix-senegal-2026',
]
const prioritySeoPosts = prioritySeoSlugs
  .map((slug) => blogPosts.find((post) => post.slug === slug))
  .filter(Boolean)
const westAfricaMarkets = [
  { to: '/materiel-dentaire-cote-divoire', label: 'Côte d’Ivoire / Abidjan' },
  { to: '/materiel-dentaire-mali', label: 'Mali / Bamako' },
  { to: '/materiel-dentaire-burkina-faso', label: 'Burkina Faso / Ouagadougou' },
  { to: '/materiel-dentaire-cameroun', label: 'Cameroun / Douala & Yaoundé' },
  { to: '/materiel-dentaire-ghana', label: 'Ghana / Accra & Kumasi' },
  { to: '/materiel-dentaire-nigeria', label: 'Nigeria / Lagos & Abuja' },
  { to: '/materiel-dentaire-mauritanie', label: 'Mauritanie / Nouakchott' },
  { to: '/materiel-dentaire-niger', label: 'Niger / Niamey' },
  { to: '/materiel-dentaire-guinee-bissau', label: 'Guinée-Bissau / Bissau' },
]

export default function HomePage() {
  return (
    <main className="container-page page-wrap space-y-10">
      <PageHero
        eyebrow="Distributeur dentaire professionnel"
        title="Matériel dentaire au Sénégal pour équiper votre cabinet avec confiance"
        subtitle="AfriSmile accompagne les cabinets dentaires au Sénégal et en Afrique de l’Ouest avec des devis rapides et détaillés, l’installation et une assistance fiable après la mise en service."
        image="/assets/page-home.jpg"
        chips={['Sénégal + Afrique de l’Ouest', 'Devis personnalisés sous 24h', 'Installation et suivi complet']}
      >
        <Link to="/produits" className="btn-primary">Voir le catalogue</Link>
      </PageHero>

      <section className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">Les équipements, en photos</h2>
            <p className="section-subtitle">Les modèles que nous livrons réellement — fiche détaillée pour chacun, devis sur mesure.</p>
          </div>
          <Link to="/produits" className="btn-secondary">Tout le catalogue</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {['m8-pro', 'm9-plus', 'm2-plus', 'autoclave-mona-lcd'].map((slug) => {
            const produit = PRODUCTS.find((p) => p.slug === slug)
            if (!produit) return null
            return (
              <Link
                key={slug}
                to={produitPathFor(produit)}
                className="card-muted group flex flex-col overflow-hidden p-0 transition hover:border-brand"
              >
                <div className="flex aspect-square items-center justify-center bg-white p-3">
                  <img
                    src={produit.images[0].src}
                    alt={produit.images[0].alt}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-slate-100 p-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-brand">{produit.modele}</span>
                  <h3 className="mt-1 text-sm font-semibold leading-snug text-slate-900">{produit.nom}</h3>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section-shell">
        <div className="flex flex-wrap gap-2 text-sm">
          <Link to="/devis-materiel-dentaire" className="btn-primary">Devis gratuit →</Link>
          <Link to="/blog/devis-materiel-dentaire-senegal-comment-comparer-2026" className="btn-secondary">Comparer un devis</Link>
          <Link to="/blog/materiel-cabinet-dentaire-complet-prix-senegal-2026" className="btn-secondary">Prix cabinet complet</Link>
          <Link to="/blog/appareil-dentaire-prix-dakar-senegal-2026" className="btn-secondary">Prix appareil dentaire Dakar</Link>
          <Link to="/materiel-dentaire-senegal" className="btn-secondary">Matériel dentaire Sénégal</Link>
          <Link to="/equipement-dentaire-dakar" className="btn-secondary">Équipement dentaire Dakar</Link>
          <Link to="/fauteuil-dentaire-senegal" className="btn-secondary">Fauteuil dentaire Sénégal</Link>
          <Link to="/autoclave-dentaire-classe-b-senegal" className="btn-secondary">Autoclave Classe B Sénégal</Link>
          <Link to="/scanner-intra-oral-senegal" className="btn-secondary">Scanner intra-oral Sénégal</Link>
          <Link to="/materiel-dentaire-cameroun" className="btn-secondary">Matériel dentaire Cameroun</Link>
          <Link to="/materiel-dentaire-ghana" className="btn-secondary">Matériel dentaire Ghana</Link>
          <Link to="/materiel-dentaire-nigeria" className="btn-secondary">Matériel dentaire Nigeria</Link>
          <Link to="/materiel-dentaire-cote-divoire" className="btn-secondary">Matériel dentaire Côte d’Ivoire</Link>
          <Link to="/materiel-dentaire-mali" className="btn-secondary">Matériel dentaire Mali</Link>
          <Link to="/materiel-dentaire-burkina-faso" className="btn-secondary">Matériel dentaire Burkina Faso</Link>
          <Link to="/materiel-dentaire-mauritanie" className="btn-secondary">Matériel dentaire Mauritanie</Link>
          <Link to="/materiel-dentaire-niger" className="btn-secondary">Matériel dentaire Niger</Link>
          <Link to="/materiel-dentaire-guinee-bissau" className="btn-secondary">Matériel dentaire Guinée-Bissau</Link>
        </div>
      </section>

      <section className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">AfriSmile en Afrique de l’Ouest</h2>
            <p className="section-subtitle">Retrouvez nos pages dédiées par pays pour comparer plus facilement les prix, les équipements et les solutions d’installation.</p>
          </div>
          <Link to="/contact" className="btn-primary">Recevoir un devis pour votre pays</Link>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {westAfricaMarkets.map((market) => (
            <Link key={market.to} to={market.to} className="card-muted text-sm font-semibold text-brand-dark transition hover:border-brand-cyan hover:text-brand-cyan">
              {market.label}
            </Link>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-brand-cyan/20 bg-brand-light/60 p-4 text-sm text-slate-700">
          <strong>Avant de commander :</strong> comparez le prix global, la livraison, la disponibilité des pièces et l’aide prévue après l’installation.
        </div>
      </section>

      <section className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">Guides utiles pour choisir votre matériel dentaire</h2>
            <p className="section-subtitle">Des contenus pratiques pour comparer un devis, estimer le budget d’un cabinet et préparer un achat plus sereinement.</p>
          </div>
          <Link to="/blog" className="btn-secondary">Tous les guides</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {prioritySeoPosts.map((post) => (
            <article key={post.id} className="card p-5">
              <Link to={`/blog/${post.slug}`} className="block">
                <h3 className="font-heading text-xl font-bold text-brand-dark transition hover:text-brand-blue">{post.title}</h3>
              </Link>
              <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`} className="mt-4 inline-flex text-sm font-semibold text-brand-blue transition hover:text-brand-cyan">Lire le guide →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="section-shell">
          <h2 className="section-title">Pourquoi les cabinets choisissent AfriSmile</h2>
          <p className="section-subtitle">Une approche simple et fiable pour acheter le bon matériel, l’installer correctement et démarrer sereinement.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {trustSignals.map((signal) => (
              <article key={signal} className="card-muted">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark"><CheckCircle2 size={16} className="text-brand-cyan" /> {signal}</p>
                <p className="mt-1 text-sm text-slate-600">Un interlocuteur unique, des réponses claires et un accompagnement concret à chaque étape.</p>
              </article>
            ))}
          </div>
        </div>
        <PromoBanner />
      </section>

      <section className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">Le catalogue, par catégorie</h2>
            <p className="section-subtitle">Unités dentaires complètes, autoclaves et mobilier — les références que nous livrons et installons.</p>
          </div>
          <Link to="/produits" className="btn-secondary">Tout le catalogue</Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((cat) => (
            <article key={cat.key} className="card p-5">
              <h3 className="font-heading text-xl font-bold text-brand-dark">{cat.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{cat.tagline}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-cyan">
                  {cat.products.length} référence{cat.products.length > 1 ? 's' : ''}
                </span>
                <Link
                  className="text-sm font-semibold text-brand-blue transition hover:text-brand-cyan"
                  to={`/produits/${cat.slug}`}
                >
                  Explorer →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <QuoteForm />
        </div>
        <div className="min-w-0">
          <ChairComparator />
        </div>
      </section>

      <section className="section-shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="section-title">Gammes et fabricants</h2>
            <p className="section-subtitle">Les lignes de modèles que nous distribuons, avec leurs finitions et leurs configurations.</p>
          </div>
          <Link to="/marques" className="btn-secondary">Voir les gammes</Link>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {brands.map((brand) => (
            <span key={brand} className="chip">{brand}</span>
          ))}
        </div>
      </section>
    </main>
  )
}
