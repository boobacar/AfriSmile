import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import HomePage from './pages/HomePage'
import CataloguePage from './pages/CataloguePage'
import ProduitPage from './pages/ProduitPage'
import SolutionsPage from './pages/SolutionsPage'
import BrandsPage from './pages/BrandsPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ServiceTechniquePage from './pages/ServiceTechniquePage'
import ModelesAchatPage from './pages/ModelesAchatPage'
import ConditionsPage from './pages/ConditionsPage'
import PrivacyPage from './pages/PrivacyPage'
import MentionsPage from './pages/MentionsPage'
import MaterielDentaireSenegalPage from './pages/MaterielDentaireSenegalPage'
import EquipementDentaireDakarPage from './pages/EquipementDentaireDakarPage'
import FauteuilDentaireSenegalPage from './pages/FauteuilDentaireSenegalPage'
import AutoclaveDentaireClasseBSenegalPage from './pages/AutoclaveDentaireClasseBSenegalPage'
import ScannerIntraOralSenegalPage from './pages/ScannerIntraOralSenegalPage'
import MaterielDentaireCoteDIvoirePage from './pages/MaterielDentaireCoteDIvoirePage'
import MaterielDentaireMaliPage from './pages/MaterielDentaireMaliPage'
import MaterielDentaireCamerounPage from './pages/MaterielDentaireCamerounPage'
import MaterielDentaireGhanaPage from './pages/MaterielDentaireGhanaPage'
import MaterielDentaireNigeriaPage from './pages/MaterielDentaireNigeriaPage'
import MaterielDentaireMauritaniePage from './pages/MaterielDentaireMauritaniePage'
import MaterielDentaireNigerPage from './pages/MaterielDentaireNigerPage'
import MaterielDentaireGuineeBissauPage from './pages/MaterielDentaireGuineeBissauPage'
import MaterielDentaireBurkinaFasoPage from './pages/MaterielDentaireBurkinaFasoPage'
import NotFoundPage from './pages/NotFoundPage'
import DevisMaterielDentairePage from './pages/DevisMaterielDentairePage'
import RadiologieDentaire2DPage from './pages/RadiologieDentaire2DPage'

const GeoLandingPage = lazy(() => import('./pages/GeoLandingPage'))
const PrixLandingPage = lazy(() => import('./pages/PrixLandingPage'))
import { blogPosts } from './data/siteData'
import { SITE_ORIGIN, getSeoForPath } from './data/seoData'
import { catalogSeoForPath, getCataloguePage } from './data/catalog'

const pathLabels = {
  produits: 'Produits',
  'solutions-cabinets': 'Solutions cabinets',
  'service-technique': 'Service technique',
  'modeles-achat': 'Modèles d’achat',
  marques: 'Marques',
  blog: 'Blog',
  'a-propos': 'À propos',
  contact: 'Contact',
  'conditions-generales': 'Conditions générales',
  'politique-confidentialite': 'Politique de confidentialité',
  'mentions-legales': 'Mentions légales',
  'materiel-dentaire-senegal': 'Matériel dentaire Sénégal',
  'equipement-dentaire-dakar': 'Équipement dentaire Dakar',
  'fauteuil-dentaire-senegal': 'Fauteuil dentaire Sénégal',
  'autoclave-dentaire-classe-b-senegal': 'Autoclave dentaire Classe B',
  'scanner-intra-oral-senegal': 'Scanner intra-oral Sénégal',
  'materiel-dentaire-cameroun': 'Matériel dentaire Cameroun',
  'materiel-dentaire-ghana': 'Matériel dentaire Ghana',
  'materiel-dentaire-nigeria': 'Matériel dentaire Nigeria',
  'materiel-dentaire-mauritanie': 'Matériel dentaire Mauritanie',
  'materiel-dentaire-niger': 'Matériel dentaire Niger',
  'materiel-dentaire-guinee-bissau': 'Matériel dentaire Guinée-Bissau',
  'materiel-dentaire-burkina-faso': 'Matériel dentaire Burkina Faso',
  'devis-materiel-dentaire': 'Devis matériel dentaire',
  equipements: 'Équipements dentaires',
  secteurs: 'Secteurs',
  pays: 'Pays desservis',
  prix: 'Prix des soins',
  villes: 'Villes desservies',
  'radiologie-dentaire-2d': 'Radiologie dentaire 2D',
  '404': 'Page introuvable',
}

function ensureMeta(propertyOrName, attr = 'name') {
  const selector = `meta[${attr}="${propertyOrName}"]`
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, propertyOrName)
    document.head.appendChild(tag)
  }
  return tag
}

function makeBreadcrumbJsonLd(origin, pathname, extraNames = {}) {
  const segments = pathname.split('/').filter(Boolean)
  const items = [{ name: 'Accueil', item: `${origin}/` }]

  let currentPath = ''
  segments.forEach((segment) => {
    currentPath += `/${segment}`

    let name = pathLabels[segment] || extraNames[segment]
    if (!name && segments[0] === 'blog' && segment !== 'blog') {
      const post = blogPosts.find((item) => item.slug === segment)
      name = post?.title || 'Article'
    }
    if (!name) {
      name = segment
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
    }

    items.push({ name, item: `${origin}${currentPath}` })
  })

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  }
}

function SeoHandler() {
  const location = useLocation()

  useEffect(() => {
    const origin = SITE_ORIGIN

    const applyHead = (current, breadcrumbNames) => {
      const canonicalPath = current.canonicalPath
      const canonicalUrl = current.canonicalUrl
      const socialImageUrl = current.socialImageUrl
      const robotsContent = current.robots

      document.title = current.title

      ensureMeta('description').setAttribute('content', current.description)
      ensureMeta('robots').setAttribute('content', robotsContent)
      ensureMeta('og:title', 'property').setAttribute('content', current.title)
      ensureMeta('og:description', 'property').setAttribute('content', current.description)
      ensureMeta('og:type', 'property').setAttribute('content', current.type || 'website')
      ensureMeta('og:site_name', 'property').setAttribute('content', 'AfriSmile')
      ensureMeta('og:locale', 'property').setAttribute('content', 'fr_SN')
      ensureMeta('og:url', 'property').setAttribute('content', canonicalUrl)
      ensureMeta('og:image', 'property').setAttribute('content', socialImageUrl)
      ensureMeta('twitter:card').setAttribute('content', 'summary_large_image')
      ensureMeta('twitter:title').setAttribute('content', current.title)
      ensureMeta('twitter:description').setAttribute('content', current.description)
      ensureMeta('twitter:image').setAttribute('content', socialImageUrl)

      let canonical = document.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', canonicalUrl)

      const oldOrg = document.getElementById('jsonld-organization')
      if (oldOrg) oldOrg.remove()
      const oldService = document.getElementById('jsonld-service')
      if (oldService) oldService.remove()
      const oldBreadcrumb = document.getElementById('jsonld-breadcrumb')
      if (oldBreadcrumb) oldBreadcrumb.remove()

      const organizationJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': `${origin}#organization`,
        name: 'AfriSmile',
        url: origin,
        logo: `${origin}/assets/logo-afrismile.png`,
        image: `${origin}/assets/page-home.jpg`,
        email: 'contact@afrismile.net',
        telephone: '+221784389393',
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Liberté 06 Cité CSE Villa 72',
          addressLocality: 'Dakar',
          addressRegion: 'Dakar',
          addressCountry: 'SN',
        },
        areaServed: [
          'Sénégal',
          'Mauritanie',
          'Côte d’Ivoire',
          'Bénin',
          'Burkina Faso',
          'Cameroun',
          'Cap-Vert',
          'Gambie',
          'Ghana',
          'Guinée',
          'Guinée-Bissau',
          'Niger',
          'Nigeria',
          'Togo',
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+221784389393',
          contactType: 'customer service',
          areaServed: ['SN', 'MR', 'CI', 'BJ', 'BF', 'CM', 'CV', 'GM', 'GH', 'GN', 'GW', 'NE', 'NG', 'TG'],
          availableLanguage: ['fr'],
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Catalogue AfriSmile',
          itemListElement: [
            { '@type': 'OfferCatalog', name: 'Fauteuils dentaires' },
            { '@type': 'OfferCatalog', name: 'Stérilisation & autoclaves Classe B' },
            { '@type': 'OfferCatalog', name: 'Scanner intra-oral & imagerie' },
            { '@type': 'OfferCatalog', name: 'Consommables & instruments' },
            { '@type': 'OfferCatalog', name: 'Installation & service technique' },
          ],
        },
      }

      const orgScript = document.createElement('script')
      orgScript.id = 'jsonld-organization'
      orgScript.type = 'application/ld+json'
      orgScript.textContent = JSON.stringify(organizationJsonLd)
      document.head.appendChild(orgScript)

      const serviceJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${origin}#service`,
        serviceType: 'Fourniture, installation et maintenance de matériel dentaire',
        provider: {
          '@type': 'LocalBusiness',
          '@id': `${origin}#organization`,
        },
        areaServed: ['SN', 'MR', 'CI', 'BJ', 'BF', 'CM', 'CV', 'GM', 'GH', 'GN', 'GW', 'NE', 'NG', 'TG'],
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `${origin}/contact`,
          availableLanguage: ['fr'],
        },
        offers: {
          '@type': 'Offer',
          url: `${origin}/contact`,
          priceCurrency: 'XOF',
          description: 'Tarification et déploiement sur devis selon configuration du cabinet et pays d’intervention.',
        },
      }

      const serviceScript = document.createElement('script')
      serviceScript.id = 'jsonld-service'
      serviceScript.type = 'application/ld+json'
      serviceScript.textContent = JSON.stringify(serviceJsonLd)
      document.head.appendChild(serviceScript)

      const breadcrumbJsonLd = makeBreadcrumbJsonLd(origin, canonicalPath, breadcrumbNames)
      const breadcrumbScript = document.createElement('script')
      breadcrumbScript.id = 'jsonld-breadcrumb'
      breadcrumbScript.type = 'application/ld+json'
      breadcrumbScript.textContent = JSON.stringify(breadcrumbJsonLd)
      document.head.appendChild(breadcrumbScript)
    }

    const pathname = location.pathname

    if (pathname === '/produits' || pathname.startsWith('/produits/')) {
      const seo = catalogSeoForPath(pathname)
      if (seo) {
        const cataloguePage = getCataloguePage(pathname)
        const names = {}
        if (cataloguePage?.categorie) names[cataloguePage.categorie.slug] = cataloguePage.categorie.nom
        if (cataloguePage?.produit) names[cataloguePage.produit.slug] = cataloguePage.produit.nom
        applyHead(seo, names)
      } else {
        // catégorie ou produit inexistant : jamais d'indexation d'une page vide
        applyHead({ ...getSeoForPath(pathname), robots: 'noindex,follow' })
      }
      return
    }

    if (pathname === '/prix' || pathname === '/villes' || pathname.startsWith('/prix/') || pathname.startsWith('/villes/')) {
      let cancelledPrix = false
      import('./data/geoPrix.js')
        .then(({ prixSeoForPath, getPrixPageByPath }) => {
          if (cancelledPrix) return
          const seo = prixSeoForPath(pathname)
          if (seo) {
            const prixPage = getPrixPageByPath(pathname)
            const lastSegment = pathname.split('/').filter(Boolean).pop()
            const names = prixPage ? { [lastSegment]: prixPage.breadcrumbName } : undefined
            applyHead(seo, names)
          } else {
            applyHead(getSeoForPath(pathname))
          }
        })
        .catch(() => {
          if (!cancelledPrix) applyHead(getSeoForPath(pathname))
        })
      return () => {
        cancelledPrix = true
      }
    }

    const isGeoPath =
      pathname === '/pays' ||
      pathname.startsWith('/pays/') ||
      pathname.startsWith('/equipements/') ||
      pathname.startsWith('/secteurs/')

    if (!isGeoPath) {
      applyHead(getSeoForPath(pathname))
      return
    }

    let cancelled = false
    import('./data/geoData.js')
      .then(({ geoSeoForPath, getGeoPageByPath }) => {
        if (cancelled) return
        const geoSeo = geoSeoForPath(pathname)
        if (geoSeo) {
          const geoPage = getGeoPageByPath(pathname)
          const lastSegment = pathname.split('/').filter(Boolean).pop()
          const names = geoPage ? { [lastSegment]: geoPage.breadcrumbName } : undefined
          applyHead(geoSeo, names)
        } else {
          applyHead(getSeoForPath(pathname))
        }
      })
      .catch(() => {
        if (!cancelled) applyHead(getSeoForPath(pathname))
      })
    return () => {
      cancelled = true
    }
  }, [location.pathname])

  return null
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <>
      <SeoHandler />
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
        <Route path="/produits" element={<CataloguePage />} />
        <Route path="/produits/:categorie" element={<CataloguePage />} />
        <Route path="/produits/:categorie/:produitSlug" element={<ProduitPage />} />
        <Route path="/solutions-cabinets" element={<SolutionsPage />} />
        <Route path="/service-technique" element={<ServiceTechniquePage />} />
        <Route path="/modeles-achat" element={<ModelesAchatPage />} />
        <Route path="/marques" element={<BrandsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/conditions-generales" element={<ConditionsPage />} />
        <Route path="/politique-confidentialite" element={<PrivacyPage />} />
        <Route path="/mentions-legales" element={<MentionsPage />} />
        <Route path="/materiel-dentaire-senegal" element={<MaterielDentaireSenegalPage />} />
        <Route path="/equipement-dentaire-dakar" element={<EquipementDentaireDakarPage />} />
        <Route path="/fauteuil-dentaire-senegal" element={<FauteuilDentaireSenegalPage />} />
        <Route path="/autoclave-dentaire-classe-b-senegal" element={<AutoclaveDentaireClasseBSenegalPage />} />
        <Route path="/scanner-intra-oral-senegal" element={<ScannerIntraOralSenegalPage />} />
        <Route path="/radiologie-dentaire-2d" element={<RadiologieDentaire2DPage />} />
        <Route path="/materiel-dentaire-cote-divoire" element={<MaterielDentaireCoteDIvoirePage />} />
        <Route path="/materiel-dentaire-mali" element={<MaterielDentaireMaliPage />} />
        <Route path="/materiel-dentaire-cameroun" element={<MaterielDentaireCamerounPage />} />
        <Route path="/materiel-dentaire-ghana" element={<MaterielDentaireGhanaPage />} />
        <Route path="/materiel-dentaire-nigeria" element={<MaterielDentaireNigeriaPage />} />
        <Route path="/materiel-dentaire-mauritanie" element={<MaterielDentaireMauritaniePage />} />
        <Route path="/materiel-dentaire-niger" element={<MaterielDentaireNigerPage />} />
        <Route path="/materiel-dentaire-guinee-bissau" element={<MaterielDentaireGuineeBissauPage />} />
        <Route path="/materiel-dentaire-burkina-faso" element={<MaterielDentaireBurkinaFasoPage />} />
        <Route path="/devis-materiel-dentaire" element={<DevisMaterielDentairePage />} />
        <Route path="/pays" element={<GeoLandingPage />} />
        <Route path="/pays/:countrySlug" element={<GeoLandingPage />} />
        <Route path="/equipements/:geoSlug" element={<GeoLandingPage />} />
        <Route path="/secteurs/:secteurSlug" element={<GeoLandingPage />} />
        <Route path="/prix" element={<PrixLandingPage />} />
        <Route path="/prix/:prixSlug" element={<PrixLandingPage />} />
        <Route path="/villes" element={<PrixLandingPage />} />
        <Route path="/villes/:villeSlug" element={<PrixLandingPage />} />
        <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
