import HydrofugePage from '@/views/HydrofugePage'
import { COMMUNES, communesDe } from '@/lib/siteData'
import RenkPage from '@/components/renk/RenkPage'
import { renkPage } from '@/lib/renkPages'
import { permanentRedirect } from 'next/navigation'

// Anciennes pages presque identiques (Renk, 24/12/2026) : renvoi définitif vers la page démoussage de la même commune.
const RENVOYEES = COMMUNES.filter(c => c.metiers && c.metiers.includes('demoussage') && !c.metiers.includes('hydrofuge')).map(c => c.slug)

// Seules les pages publiées existent (une commune peut n'avoir que certains métiers).
export const dynamicParams = false

export async function generateStaticParams() {
  return [...communesDe('hydrofuge').map(c => ({ slug: c.slug })), ...RENVOYEES.map(slug => ({ slug }))]
}

export async function generateMetadata({ params }) {
  const commune = COMMUNES.find(c => c.slug === params.slug)
  if (!commune) return {}
  const { name, code } = commune
  return {
    title: `Traitement Hydrofuge Toiture à ${name} (${code}) — Protection 10 ans`,
    description: `Traitement hydrofuge toiture à ${name} (${code}). Hydrofuge siloxane garanti 10 ans. Protection contre infiltrations, mousses et gel. Artisan RGE certifié. Devis gratuit ☎ 06 69 43 41 42.`,
    alternates: { canonical: `https://www.rt-toiture74.fr/hydrofuge-toiture/${params.slug}` },
    openGraph: {
      url: `https://www.rt-toiture74.fr/hydrofuge-toiture/${params.slug}`,
      title: `Hydrofuge Toiture ${name} — RT Toiture 74`,
      description: `Hydrofuge siloxane professionnel à ${name} (${code}). Protection imperméabilisante 10 ans garanti. Artisan RGE. Devis gratuit sous 24h.`,
    },
  }
}

// Page écrite par Renk dans son gabarit si src/renk/hydrofuge/<commune>.json existe, sinon gabarit d'origine.
export default function HydrofugeSlugPage({ params }) {
  if (RENVOYEES.includes(params.slug)) permanentRedirect(`/demoussage-toiture/${params.slug}`)
  const page = renkPage('hydrofuge', params.slug)
  const commune = page && COMMUNES.find(c => c.slug === params.slug)
  if (commune) {
    const name = commune.name
    return <RenkPage page={page} commune={commune} chemin="hydrofuge-toiture" service="Traitement Hydrofuge Toiture" ctaTitle={`Traitement Hydrofuge à ${name} : devis gratuit`} />
  }
  return <HydrofugePage />
}
