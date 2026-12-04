import DemoussagePage from '@/views/DemoussagePage'
import { COMMUNES, communesDe } from '@/lib/siteData'
import RenkPage from '@/components/renk/RenkPage'
import { renkPage } from '@/lib/renkPages'

// Seules les pages publiées existent (une commune peut n'avoir que certains métiers).
export const dynamicParams = false

export async function generateStaticParams() {
  return communesDe('demoussage').map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
  const commune = COMMUNES.find(c => c.slug === params.slug)
  if (!commune) return {}
  const { name, code } = commune
  return {
    title: `Démoussage Toiture à ${name} (${code}) — Nettoyage & Traitement Mousse`,
    description: `Démoussage toiture à ${name} (${code}). Nettoyage mousse, lichens, algues. Traitement fongicide + hydrofuge garanti 10 ans. Artisan RGE certifié. Devis gratuit ☎ 06 69 43 41 42.`,
    alternates: { canonical: `https://www.rt-toiture74.fr/demoussage-toiture/${params.slug}` },
    openGraph: {
      url: `https://www.rt-toiture74.fr/demoussage-toiture/${params.slug}`,
      title: `Démoussage Toiture ${name} — RT Toiture 74`,
      description: `Démoussage professionnel à ${name} (${code}). Mousse, lichens, algues éliminés. Traitement préventif garanti 10 ans. Devis gratuit sous 24h.`,
    },
  }
}

// Page écrite par Renk dans son gabarit si src/renk/demoussage/<commune>.json existe, sinon gabarit d'origine.
export default function DemoussageSlugPage({ params }) {
  const page = renkPage('demoussage', params.slug)
  const commune = page && COMMUNES.find(c => c.slug === params.slug)
  if (commune) {
    const name = commune.name
    return <RenkPage page={page} commune={commune} chemin="demoussage-toiture" service="Démoussage Toiture" ctaTitle={`Démoussage Toiture à ${name} — Devis Gratuit`} />
  }
  return <DemoussagePage />
}
