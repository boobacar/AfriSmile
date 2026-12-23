import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import QuickAnswer from '../components/QuickAnswer'
import Breadcrumbs from '../components/Breadcrumbs'
import { PRODUCTS, produitPathFor } from '../data/catalog'

const faqs = [
  { q: 'Un scanner intra-oral est-il rentable ?', a: 'Oui, il peut réduire les reprises, accélérer la prise d’empreinte et améliorer l’expérience patient.' },
  { q: 'Proposez-vous la formation des équipes ?', a: 'Oui, AfriSmile accompagne la prise en main et l’organisation du travail au cabinet.' },
  { q: 'Que comparer avant d’acheter un scanner intra-oral ?', a: 'Il faut comparer la précision, la rapidité, l’ergonomie, les abonnements logiciels, la compatibilité laboratoire et l’accompagnement après installation.' },
]

const relatedLinks = [
  { label: 'Recevoir un devis scanner', to: '/devis-materiel-dentaire' },
  { label: 'Voir les solutions cabinets', to: '/solutions-cabinets' },
  { label: 'Comparer le matériel dentaire au Sénégal', to: '/materiel-dentaire-senegal' },
]

export default function ScannerIntraOralSenegalPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
  }

  return (
    <main className="container-page page-wrap space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumbs items={[{ label: 'Accueil', to: '/' }, { label: 'Scanner intra-oral Sénégal' }]} />

      <PageHero
        eyebrow="Dentisterie numérique"
        title="Scanner intra-oral au Sénégal : gagnez en précision et en productivité"
        subtitle="Digitalisez vos empreintes, gagnez du temps au fauteuil et améliorez l’expérience patient avec un scanner intra-oral adapté."
        image="/assets/page-solutions.jpg"
        chips={['Cabinet numérique', 'Formation', 'Assistance locale']}
      >
        <Link to="/contact" className="btn-primary">Recevoir une proposition</Link>
      </PageHero>

      <QuickAnswer text="AfriSmile aide les cabinets sénégalais à adopter le scanner intra-oral : empreintes numériques, gain de temps au fauteuil et meilleure expérience patient, avec accompagnement au choix et à l'installation." />

      <section className="section-shell">
        <h2 className="section-title">Bénéfices pour votre cabinet</h2>
        <ul className="mt-4 grid gap-3 text-sm text-slate-700 md:grid-cols-2">
          <li className="card-muted">Empreintes plus rapides et confort patient amélioré</li>
          <li className="card-muted">Meilleure communication praticien-laboratoire</li>
          <li className="card-muted">Réduction des reprises et gain de temps clinique</li>
          <li className="card-muted">Traçabilité numérique des cas</li>
        </ul>
      </section>

      <section className="section-shell">
        <h2 className="section-title">Prix, ROI et intégration laboratoire</h2>
        <p className="section-subtitle">
          Le choix d’un scanner intra-oral ne se limite pas au prix d’achat. Il faut vérifier la compatibilité
          logicielle, les coûts d’abonnement éventuels, la formation de l’équipe, le temps gagné en empreinte
          et la qualité de collaboration avec le laboratoire prothétique.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="card-muted text-sm text-slate-700"><strong>Cas fréquents</strong><br/>Prothèse, esthétique, orthodontie, implantologie et communication patient.</div>
          <div className="card-muted text-sm text-slate-700"><strong>Critères techniques</strong><br/>Précision, rapidité, ergonomie, format d’export et stabilité du logiciel.</div>
          <div className="card-muted text-sm text-slate-700"><strong>Accompagnement</strong><br/>Démonstration, formation, mise en place au cabinet et aide après installation.</div>
        </div>
      </section>

      <section className="section-shell">
        <h2 className="section-title">Les modèles que nous livrons</h2>
        <p className="section-subtitle">Photos et caractéristiques réelles, prix sur devis.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {['scanner-intra-oral-v5', 'eco-scanner-02', 'capteur-rx-size-2'].map((slug) => {
            const produit = PRODUCTS.find((item) => item.slug === slug)
            if (!produit) return null
            return (
              <Link key={slug} to={produitPathFor(produit)} className="group">
                <div className="flex aspect-[4/3] items-center justify-center bg-slate-50">
                  <img src={produit.images[0].src} alt={produit.images[0].alt} loading="lazy" className="h-full w-full object-contain p-3" />
                </div>
                <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-slate-500">{produit.modele}</p>
                <p className="mt-1 text-sm font-medium text-slate-900 group-hover:text-brand-blue">{produit.nom}</p>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section-shell">
        <h2 className="section-title">Pages complémentaires pour avancer</h2>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          {relatedLinks.map((item) => (
            <Link key={item.to} to={item.to} className="btn-secondary">{item.label}</Link>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <h2 className="section-title">FAQ scanner intra-oral Sénégal</h2>
        <div className="mt-4 grid gap-3">
          {faqs.map((item) => (
            <article key={item.q} className="card-muted">
              <h3 className="font-semibold text-brand-dark">{item.q}</h3>
              <p className="mt-1 text-sm text-slate-700">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
