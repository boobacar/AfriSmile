import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import {
  cataloguePath,
  categoriePathFor,
  produitPathFor,
  produitsDeCategorie,
  getCataloguePage,
  productJsonLd,
} from '../data/catalog'

const WHATSAPP = (texte) => `https://wa.me/221784389393?text=${encodeURIComponent(texte)}`

function injectProductJsonLd(produit) {
  const id = 'jsonld-product'
  document.getElementById(id)?.remove()
  const script = document.createElement('script')
  script.id = id
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(productJsonLd(produit))
  document.head.appendChild(script)
}

function Galerie({ images }) {
  const [index, setIndex] = useState(0)
  const image = images[index] || images[0]
  return (
    <>
      <div className="card-muted overflow-hidden bg-white p-3">
        <img
          src={image.src}
          alt={image.alt}
          className="mx-auto max-h-[520px] w-full object-contain"
          width="1200"
          height="900"
          decoding="async"
        />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Afficher : ${img.alt}`}
              aria-current={i === index}
              className={`overflow-hidden rounded-lg border bg-white p-1 transition ${
                i === index ? 'border-brand ring-1 ring-brand' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="aspect-square w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </>
  )
}

export default function ProduitPage() {
  const { pathname } = useLocation()
  const page = getCataloguePage(pathname)

  useEffect(() => {
    if (page?.family === 'produit') injectProductJsonLd(page.produit)
    return () => {
      document.getElementById('jsonld-product')?.remove()
    }
  }, [page])

  if (!page || page.family !== 'produit') return <Navigate to="/404" replace />

  const { produit, categorie } = page
  const autres = produitsDeCategorie(categorie.slug).filter((p) => p.slug !== produit.slug)

  return (
    <>
      <Breadcrumbs
        className="container-page pt-6"
        items={[
          { label: 'Accueil', to: '/' },
          { label: 'Catalogue', to: cataloguePath },
          { label: categorie.nom, to: categoriePathFor(categorie.slug) },
          { label: produit.nom },
        ]}
      />

      <div className="container-page grid gap-10 py-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Galerie — remontée à chaque produit via `key` */}
        <div>
          <Galerie key={produit.slug} images={produit.images} />
        </div>

        {/* Informations */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">{categorie.nom}</p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
            {produit.nom}
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-500">Référence : {produit.modele}</p>
          <p className="mt-4 text-base leading-relaxed text-slate-700">{produit.accroche}</p>

          <ul className="mt-5 space-y-2">
            {produit.points.map((point) => (
              <li key={point} className="flex gap-2 text-sm text-slate-700">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {point}
              </li>
            ))}
          </ul>

          <div className="card-muted mt-6 p-4">
            <p className="text-sm font-semibold text-slate-900">Prix sur devis</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Le tarif dépend de la configuration, du coloris et du lieu de livraison. Le devis précise le matériel,
              le délai et l’installation.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Link to="/devis-materiel-dentaire" className="btn-primary justify-center">
                Demander un devis
              </Link>
              <a
                href={WHATSAPP(`Bonjour AfriSmile, je souhaite un devis pour ${produit.nom} (${produit.modele}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary justify-center"
              >
                Écrire sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Description + specs */}
      <div className="container-page grid gap-10 pb-12 lg:grid-cols-[1.05fr_0.95fr]">
        <section>
          <h2 className="section-title">À propos de ce modèle</h2>
          <div className="mt-3 space-y-4 text-sm leading-relaxed text-slate-700">
            {produit.description.map((paragraphe) => (
              <p key={paragraphe.slice(0, 40)}>{paragraphe}</p>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Photos et caractéristiques issues de la fiche fournisseur. Les configurations peuvent évoluer : le devis
            fait foi.
          </p>
        </section>

        <section>
          <h2 className="section-title">Caractéristiques</h2>
          <dl className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
            {produit.specs.map((spec) => (
              <div key={spec.label} className="grid grid-cols-[38%_1fr] gap-3 px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{spec.label}</dt>
                <dd className="text-sm text-slate-800">{spec.value}</dd>
              </div>
            ))}
          </dl>
          {produit.equipementPath && (
            <Link
              to={produit.equipementPath}
              className="mt-3 inline-block text-sm font-semibold text-brand hover:underline"
            >
              Voir la page équipement correspondante →
            </Link>
          )}
        </section>
      </div>

      {autres.length > 0 && (
        <div className="container-page pb-16">
          <h2 className="section-title">Dans la même catégorie</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
            {autres.slice(0, 3).map((p) => (
              <Link
                key={p.slug}
                to={produitPathFor(p)}
                className="card-muted group flex flex-col overflow-hidden p-0 transition hover:border-brand"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-white p-3">
                  <img
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    loading="lazy"
                    className="h-full w-full object-contain transition group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-slate-100 p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-brand">{p.modele}</span>
                  <h3 className="mt-1 text-sm font-semibold text-slate-900">{p.nom}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
