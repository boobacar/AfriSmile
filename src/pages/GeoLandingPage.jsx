import { Link, useLocation } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import Fold from '../components/Fold'
import { getGeoPageByPath } from '../data/geoData'
import { PRIX_SOINS, PRIX_SOIN_ARTICLES, prixPathFor, villesForCountry } from '../data/geoPrix'

// Hiérarchie volontairement courte : une réponse, un catalogue, les villes,
// puis le reste (prix, guides, FAQ, autres pays) replié. Le contenu replié
// reste dans le HTML — rien n'est retiré pour l'indexation.

function FlagGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 md:grid-cols-4">
      {items.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className="flex items-center gap-2 py-1.5 text-sm text-slate-700 hover:text-brand-blue"
        >
          <img src={item.flag} alt="" className="h-3.5 w-5 shrink-0 rounded-sm object-cover" loading="lazy" />
          {item.name}
        </Link>
      ))}
    </div>
  )
}

function LinkList({ items, colonnes = 2 }) {
  return (
    <ul className={`grid gap-x-6 gap-y-1.5 text-sm ${colonnes === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
      {items.map((item) => (
        <li key={item.path}>
          <Link to={item.path} className="text-slate-700 underline-offset-4 hover:text-brand-blue hover:underline">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function Faq({ items }) {
  return (
    <dl className="space-y-4">
      {items.map((item) => (
        <div key={item.q}>
          <dt className="text-sm font-semibold text-slate-900">{item.q}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-slate-600">{item.a}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function GeoLandingPage() {
  const { pathname } = useLocation()
  const page = getGeoPageByPath(pathname)

  if (!page) {
    return (
      <main className="container-page page-wrap py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-dark">Page introuvable</h1>
        <p className="mt-3 text-slate-600">Cette page n’existe pas ou a été déplacée.</p>
        <Link to="/" className="btn-primary mt-6 inline-flex">Retour à l’accueil</Link>
      </main>
    )
  }

  const countrySlug = page.family === 'pays' ? page.path.replace('/pays/', '') : null
  const isPays = page.family === 'pays'
  const isIndex = page.family === 'pays-index'
  const isProduit = page.family === 'competence' || page.family === 'secteur'

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  const serviceJsonLd = !isIndex
    ? {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Fourniture, installation et maintenance de matériel dentaire',
        provider: { '@type': 'LocalBusiness', '@id': 'https://www.afrismile.net#organization' },
        areaServed: [page.iso],
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: 'https://www.afrismile.net/devis-materiel-dentaire',
          availableLanguage: ['fr'],
        },
      }
    : null

  const prixItems =
    isPays && countrySlug
      ? PRIX_SOINS.filter((soin) => !(PRIX_SOIN_ARTICLES[countrySlug] || {})[soin.slug]).map((soin) => ({
          label: `Prix ${soin.titleName}`,
          path: prixPathFor(soin.slug, countrySlug),
        }))
      : []

  return (
    <main className="container-page pb-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {serviceJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} /> : null}

      <div className="pt-6">
        <Breadcrumbs items={[{ label: 'Accueil', to: '/' }, { label: page.breadcrumbName }]} />
      </div>

      {/* En-tête */}
      <header className="max-w-3xl border-b border-slate-200 pb-8 pt-5">
        <h1 className="font-heading text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">{page.h1}</h1>
        {isPays && page.note ? <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{page.note}</p> : null}
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{page.lead}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link to="/devis-materiel-dentaire" className="font-semibold text-brand-blue underline-offset-4 hover:underline">
            Demander un devis →
          </Link>
          <Link to="/produits" className="text-slate-600 underline-offset-4 hover:text-brand-blue hover:underline">
            Voir le catalogue
          </Link>
        </div>
      </header>

      {/* En bref */}
      {isPays && page.cities && (
        <dl className="grid gap-x-8 gap-y-4 border-b border-slate-200 py-7 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Livraison</dt>
            <dd className="mt-1 text-slate-700">{page.cities.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Devis</dt>
            <dd className="mt-1 text-slate-700">Sous 24 h, en {page.currency}, sans engagement</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Sur place</dt>
            <dd className="mt-1 text-slate-700">Installation, réglages et formation de l’équipe</dd>
          </div>
        </dl>
      )}

      {/* Catalogue */}
      {isPays && (
        <section className="border-b border-slate-200 py-8">
          <h2 className="font-heading text-xl font-bold text-slate-900">Ce que nous installons ici</h2>
          <div className="mt-4 space-y-4">
            <LinkList items={page.relatedPages} />
            {page.staticPages.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Pages dédiées</p>
                <LinkList items={page.staticPages} colonnes={3} />
              </div>
            )}
            {page.relatedSecteurs.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Par type de structure</p>
                <LinkList items={page.relatedSecteurs} colonnes={3} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Villes */}
      {isPays && (
        <section className="border-b border-slate-200 py-7">
          <h2 className="font-heading text-xl font-bold text-slate-900">Villes desservies</h2>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-slate-700">
            {villesForCountry(countrySlug).map((ville) => (
              <Link
                key={ville.slug}
                to={`/villes/${ville.slug}`}
                className="underline-offset-4 hover:text-brand-blue hover:underline"
              >
                {ville.name}
              </Link>
            ))}
            <Link to="/villes" className="text-slate-500 underline-offset-4 hover:underline">
              Toutes les villes
            </Link>
          </p>
        </section>
      )}

      {/* Index des pays */}
      {isIndex && (
        <section className="border-b border-slate-200 py-8">
          <h2 className="font-heading text-xl font-bold text-slate-900">{page.relatedCountries.length} pays desservis</h2>
          <div className="mt-4">
            <FlagGrid items={page.relatedCountries} />
          </div>
        </section>
      )}

      {/* Compétences / secteurs */}
      {isProduit && (
        <>
          <section className="border-b border-slate-200 py-8">
            <h2 className="font-heading text-xl font-bold text-slate-900">Ce qui est inclus</h2>
            <ul className="mt-3 grid gap-1.5 text-sm text-slate-700 sm:grid-cols-2">
              {page.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <div className="py-2">
            {page.relatedCountries.length > 0 && (
              <Fold title="Disponible dans les autres pays" count={`${page.relatedCountries.length}`}>
                <FlagGrid items={page.relatedCountries} />
              </Fold>
            )}
            {page.relatedPages.length > 0 && (
              <Fold title="Pour aller plus loin" count={`${page.relatedPages.length} pages`}>
                <LinkList items={page.relatedPages} />
              </Fold>
            )}
            {page.articles.length > 0 && (
              <Fold title="Guides et conseils" count={`${page.articles.length}`}>
                <LinkList items={page.articles} />
              </Fold>
            )}
            {page.faq.length > 0 && (
              <Fold title="Questions fréquentes" count={`${page.faq.length}`}>
                <Faq items={page.faq} />
              </Fold>
            )}
          </div>
        </>
      )}

      {/* Blocs repliés : pays */}
      {isPays && (
        <div className="py-2">
          {prixItems.length > 0 && (
            <Fold title="Repères de prix par soin" count={`${prixItems.length}`}>
              <p className="mb-3 text-sm text-slate-600">
                Ce qui fait varier un tarif et ce qu’un devis doit détailler, soin par soin.
              </p>
              <LinkList items={prixItems} colonnes={3} />
            </Fold>
          )}
          {page.articles.length > 0 && (
            <Fold title="Guides et conseils" count={`${page.articles.length}`}>
              <LinkList items={page.articles} />
            </Fold>
          )}
          {page.faq.length > 0 && (
            <Fold title="Questions fréquentes" count={`${page.faq.length}`}>
              <Faq items={page.faq} />
            </Fold>
          )}
          {page.relatedCountries.length > 0 && (
            <Fold title="Les autres pays desservis" count={`${page.relatedCountries.length}`}>
              <FlagGrid items={page.relatedCountries} />
            </Fold>
          )}
        </div>
      )}

      <section className="border-t border-slate-200 pt-8">
        <h2 className="font-heading text-xl font-bold text-slate-900">Un projet d’équipement ?</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Envoyez votre liste de besoins : nous répondons par un devis détaillé, avec les délais et les options
          d’installation.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link to="/devis-materiel-dentaire" className="font-semibold text-brand-blue underline-offset-4 hover:underline">
            Demander un devis →
          </Link>
          <Link to="/contact" className="text-slate-600 underline-offset-4 hover:text-brand-blue hover:underline">
            Nous contacter
          </Link>
        </div>
      </section>
    </main>
  )
}
