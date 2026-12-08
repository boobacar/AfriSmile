import { Link, useLocation } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import Fold from '../components/Fold'
import { getPrixPageByPath } from '../data/geoPrix'

// Même hiérarchie que les pages pays : une réponse, ce qui fait le prix,
// puis le reste replié. Les liens et les textes restent dans le HTML.

function LienGrille({ items, colonnes = 3 }) {
  return (
    <ul
      className={`grid gap-x-6 gap-y-1.5 text-sm ${
        colonnes === 2 ? 'sm:grid-cols-2' : colonnes === 4 ? 'sm:grid-cols-2 md:grid-cols-4' : 'sm:grid-cols-2 md:grid-cols-3'
      }`}
    >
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

function Points({ items }) {
  return (
    <ul className="grid gap-1.5 text-sm text-slate-700 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-400" />
          {item}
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

export default function PrixLandingPage() {
  const { pathname } = useLocation()
  const page = getPrixPageByPath(pathname)

  if (!page) {
    return (
      <main className="container-page page-wrap py-20 text-center">
        <h1 className="text-2xl font-bold text-brand-dark">Page introuvable</h1>
        <p className="mt-3 text-slate-600">Cette page n’existe pas ou a été déplacée.</p>
        <Link to="/" className="btn-primary mt-6 inline-flex">Retour à l’accueil</Link>
      </main>
    )
  }

  const isVille = page.family === 'ville'
  const isPrixIndex = page.family === 'prix-index'
  const isVilleIndex = page.family === 'ville-index'
  const isIndex = isPrixIndex || isVilleIndex
  const isPrix = !isVille && !isIndex

  const faqJsonLd = page.faq
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null

  const serviceJsonLd = page.iso ? {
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
  } : null

  return (
    <main className="container-page pb-14">
      {serviceJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} /> : null}
      {faqJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} /> : null}

      <div className="pt-6">
        <Breadcrumbs items={[{ label: 'Accueil', to: '/' }, { label: page.breadcrumbName }]} />
      </div>

      {/* En-tête */}
      <header className="max-w-3xl border-b border-slate-200 pb-8 pt-5">
        <h1 className="font-heading text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">{page.h1}</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{page.lead}</p>
        {page.quickAnswer ? (
          <p className="mt-3 border-l-2 border-slate-300 pl-3 text-sm leading-relaxed text-slate-600">
            {page.quickAnswer}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link to="/devis-materiel-dentaire" className="font-semibold text-brand-blue underline-offset-4 hover:underline">
            Demander un devis →
          </Link>
          <Link to="/produits" className="text-slate-600 underline-offset-4 hover:text-brand-blue hover:underline">
            Voir le catalogue
          </Link>
        </div>
      </header>

      {/* Index « prix » : soins puis villes */}
      {isPrixIndex && (
        <>
          <section className="border-b border-slate-200 py-8">
            <h2 className="font-heading text-xl font-bold text-slate-900">Choisissez un soin, puis un pays</h2>
            <div className="mt-4 space-y-5">
              {page.soinGroups.map((group) => (
                <div key={group.name}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                    Prix {group.name}
                  </p>
                  <LienGrille items={group.links} colonnes={4} />
                </div>
              ))}
            </div>
          </section>
          {(page.cityGroups?.length ?? 0) > 0 && (
            <div className="py-2">
              <Fold title="Les mêmes repères par ville" count={`${page.cityGroups.length} villes`}>
                <div className="space-y-5">
                  {page.cityGroups.map((group) => (
                    <div key={group.name}>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                        Prix {group.name}
                      </p>
                      <LienGrille items={group.links} colonnes={4} />
                    </div>
                  ))}
                </div>
              </Fold>
            </div>
          )}
        </>
      )}

      {/* Index « villes » */}
      {isVilleIndex && (
        <section className="border-b border-slate-200 py-8">
          <h2 className="font-heading text-xl font-bold text-slate-900">Choisissez votre ville</h2>
          <div className="mt-4 space-y-5">
            {page.villeGroups.map((group) => (
              <div key={group.name}>
                <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  <img src={group.flag} alt="" className="h-3.5 w-5 rounded-sm object-cover" loading="lazy" />
                  {group.name}
                </p>
                <LienGrille items={group.links} colonnes={4} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Page prix (soin × pays) */}
      {isPrix && (
        <section className="border-b border-slate-200 py-8">
          <h2 className="font-heading text-xl font-bold text-slate-900">Ce qui fait varier le prix</h2>
          <p className="mb-3 mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Les mêmes soins affichent des écarts importants d’un cabinet à l’autre : voilà ce qui explique réellement
            la différence.
          </p>
          <Points items={page.priceFactors} />
        </section>
      )}

      {/* Page ville */}
      {isVille && (
        <section className="border-b border-slate-200 py-8">
          <h2 className="font-heading text-xl font-bold text-slate-900">Ce que nous livrons et installons</h2>
          <div className="mt-3">
            <Points items={page.features} />
          </div>
        </section>
      )}

      {/* Blocs repliés */}
      <div className="py-2">
        {isPrix && (
          <Fold title="Ce qu’un devis doit contenir" count={`${page.features.length} points`}>
            <Points items={page.features} />
          </Fold>
        )}
        {isPrix && (
          <Fold title="À vérifier avant de vous engager" count={`${page.verify.length} points`}>
            <Points items={page.verify} />
          </Fold>
        )}
        {(page.relatedPrix || []).length > 0 && (
          <Fold title={`Autres repères de prix — ${page.breadcrumbName.replace('Matériel dentaire à ', '')}`} count={`${page.relatedPrix.length}`}>
            <LienGrille items={page.relatedPrix} />
          </Fold>
        )}
        {(page.relatedVilles || []).length > 0 && (
          <Fold title={isVille ? 'Autres villes desservies' : 'Villes desservies dans ce pays'} count={`${page.relatedVilles.length}`}>
            <LienGrille items={page.relatedVilles} />
          </Fold>
        )}
        {page.relatedCountries.length > 0 && (
          <Fold title="Le même sujet dans les autres pays" count={`${page.relatedCountries.length}`}>
            <LienGrille items={page.relatedCountries.map((c) => ({ label: c.name, path: c.path }))} colonnes={4} />
          </Fold>
        )}
        {page.relatedPages.length > 0 && (
          <Fold title="Pour aller plus loin" count={`${page.relatedPages.length}`}>
            <LienGrille items={page.relatedPages} />
          </Fold>
        )}
        {page.articles.length > 0 && (
          <Fold title="Guides et conseils" count={`${page.articles.length}`}>
            <LienGrille items={page.articles} />
          </Fold>
        )}
        {page.faq && (
          <Fold title="Questions fréquentes" count={`${page.faq.length}`}>
            <Faq items={page.faq} />
          </Fold>
        )}
      </div>

      {isPrix && (
        <section className="border-t border-slate-200 py-7">
          <h2 className="font-heading text-lg font-bold text-slate-900">AfriSmile n’est pas un cabinet dentaire</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Nous ne réalisons pas de soins : pour un traitement, adressez-vous à un chirurgien-dentiste. Nous équipons
            les cabinets et cliniques de la sous-région en fauteuils, stérilisation, imagerie, instruments et
            consommables, avec installation et service après-vente.
          </p>
        </section>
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
