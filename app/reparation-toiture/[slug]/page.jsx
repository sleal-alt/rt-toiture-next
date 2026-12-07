import ReparationPage from '@/views/ReparationPage'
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
  const url = `https://www.rt-toiture74.fr/reparation-toiture/${params.slug}`
  const description = `Réparation de toiture à ${name} (${code}) : tuiles, ardoises, faîtage, solins, zinguerie. Diagnostic et devis gratuits. ☎ 06 69 43 41 42.`
  return {
    title: fitTitle(`Réparation Toiture à ${name} (${code}) — Tuiles & Fuites`, `Réparation Toiture à ${name} (${code})`, `Réparation Toiture à ${name}`),
    description,
    alternates: { canonical: url },
    openGraph: { url, title: `Réparation Toiture ${name} — RT Toiture 74`, description },
  }
}

export default function ReparationSlugPage({ params }) { return <ReparationPage slug={params.slug} /> }
