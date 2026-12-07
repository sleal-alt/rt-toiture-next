import UrgencePage from '@/views/UrgencePage'
import { COMMUNES } from '@/lib/siteData'
import { URGENCE_REPARATION_SLUGS } from '@/lib/urgenceReparationCommunes'
import { fitTitle } from '@/lib/seoTitle'

export const dynamicParams = false

export async function generateStaticParams() {
  return URGENCE_REPARATION_SLUGS.map(slug => ({ slug }))
}

export async function generateMetadata({ params }) {
  const commune = COMMUNES.find(c => c.slug === params.slug)
  if (!commune) return {}
  const { name, code } = commune
  const url = `https://www.rt-toiture74.fr/urgence-toiture/${params.slug}`
  const description = `Fuite ou toiture endommagée à ${name} (${code}) ? Bâchage, mise hors d'eau et réparation provisoire sous 24 h. ☎ 06 69 43 41 42.`
  return {
    title: fitTitle(`Urgence Toiture à ${name} (${code}) — Fuite & Bâchage`, `Urgence Toiture à ${name} (${code})`, `Urgence Toiture à ${name}`),
    description,
    alternates: { canonical: url },
    openGraph: { url, title: `Urgence Toiture ${name} — RT Toiture 74`, description },
  }
}

export default function UrgenceSlugPage({ params }) { return <UrgencePage slug={params.slug} /> }
