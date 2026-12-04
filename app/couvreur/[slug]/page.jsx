import CommunePage from '@/views/CommunePage'
import { COMMUNES, communesDe } from '@/lib/siteData'
import RenkPage from '@/components/renk/RenkPage'
import { renkPage } from '@/lib/renkPages'

// Seules les pages publiées existent (une commune peut n'avoir que certains métiers).
export const dynamicParams = false

export async function generateStaticParams() {
  return communesDe('couvreur').map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
  const commune = COMMUNES.find(c => c.slug === params.slug)
  if (!commune) return {}
  const { name, code, nearby = [] } = commune
  return {
    title: `Couvreur à ${name} (${code}) — Artisan Toiture RGE`,
    description: `Couvreur professionnel à ${name} (${code}). Démoussage, traitement hydrofuge garanti 10 ans, couverture, zinguerie. Artisan RGE certifié. Intervention rapide. ☎ Devis gratuit 06 69 43 41 42.`,
    alternates: { canonical: `https://www.rt-toiture74.fr/couvreur/${params.slug}` },
    openGraph: {
      url: `https://www.rt-toiture74.fr/couvreur/${params.slug}`,
      title: `Couvreur à ${name} — RT Toiture 74`,
      description: `Artisan couvreur certifié RGE à ${name} (${code}). Intervention rapide dans le ${code.slice(0, 2)}. Devis gratuit sous 24h.`,
    },
  }
}

// Page écrite par Renk dans son gabarit si src/renk/couvreur/<commune>.json existe, sinon gabarit d'origine.
export default function CouvreurPage({ params }) {
  const page = renkPage('couvreur', params.slug)
  const commune = page && COMMUNES.find(c => c.slug === params.slug)
  if (commune) {
    const name = commune.name
    return <RenkPage page={page} commune={commune} chemin="couvreur" service="Couvreur" ctaTitle={`Couvreur à ${name} — Devis Gratuit`} />
  }
  return <CommunePage />
}
