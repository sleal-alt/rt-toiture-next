import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import JsonLd from '@/components/seo/JsonLd'
import CommunePhotoGallery from '@/components/shared/CommunePhotoGallery'
import GoogleReviews from '@/components/home/GoogleReviews'
import CTABand from '@/components/shared/CTABand'

const BASE = 'https://www.rt-toiture74.fr'

const GUIDES = (name) => [
  { slug: 'quand-nettoyer-toiture-montagne', title: 'Quand nettoyer sa toiture en montagne ?' },
  { slug: 'mousses-toit-dangereuses', title: 'Les mousses sur le toit sont-elles dangereuses ?' },
  { slug: 'prix-refaire-toiture-haute-savoie', title: `Quel prix pour refaire une toiture à ${name} ?` },
  { slug: 'traitement-hydrofuge-indispensable', title: "Traitement hydrofuge : pourquoi c'est indispensable ?" },
  { slug: 'detecter-fuite-toiture', title: 'Comment détecter une fuite de toiture ?' },
  { slug: 'cout-demoussage-toiture-2025', title: 'Combien coûte un démoussage de toiture en 2025 ?' },
]

// Page d'une commune dans le gabarit Renk (même mise en page que les autres clients Renk).
// Le menu, le pied de page, les réalisations, les avis Google et le bandeau devis restent ceux du site.
export default function RenkPage({ page, commune, chemin, service, ctaTitle }) {
  const url = `${BASE}/${chemin}/${commune.slug}`
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service} à ${commune.name} (${commune.code})`,
    description: page.description || `${service} à ${commune.name} (${commune.code}) par RT Toiture 74.`,
    url,
    provider: { '@id': `${BASE}/#organization` },
    areaServed: { '@type': 'City', name: commune.name, postalCode: commune.code, addressCountry: 'FR' },
  }
  // Une seule page démoussage (28/12/2026) : les textes déjà écrits citent encore l'ancienne adresse.
  const html = String(page.html || '').replaceAll('/services/demoussage-nettoyage-toiture', '/demoussage-toiture')
  const faqs = Array.isArray(page.faqs) ? page.faqs.filter(f => f && f.q && f.a) : []
  const faqSchema = faqs.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null

  return (
    <>
      <JsonLd data={serviceSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <CommunePhotoGallery commune={commune.name} slug={commune.slug} />
      <section className="py-12 bg-muted/30 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-xl font-bold mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Guides et conseils pour votre toiture
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GUIDES(commune.name).map(art => (
              <Link key={art.slug} href={`/blog/${art.slug}`}
                className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border/50 hover:border-primary/40 hover:shadow-sm transition group">
                <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                <span className="text-sm font-medium text-foreground/80 group-hover:text-primary transition">{art.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <GoogleReviews />
      <CTABand title={ctaTitle} />
    </>
  )
}
