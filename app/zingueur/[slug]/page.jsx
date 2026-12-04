import ZingueurPage from '@/views/ZingueurPage'
import { COMMUNES, communesDe } from '@/lib/siteData'
import RenkPage from '@/components/renk/RenkPage'
import { renkPage } from '@/lib/renkPages'

// Seules les pages publiées existent (une commune peut n'avoir que certains métiers).
export const dynamicParams = false

export async function generateStaticParams() {
  return communesDe('zingueur').map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
  const commune = COMMUNES.find(c => c.slug === params.slug)
  if (!commune) return {}
  const { name, code } = commune
  return {
    title: `Zingueur à ${name} (${code}) — Gouttières Zinc & Zinguerie`,
    description: `Zingueur professionnel à ${name} (${code}). Gouttières zinc, chéneaux, solins, noues, zinguerie façade. Artisan RGE certifié. Devis gratuit ☎ 06 69 43 41 42.`,
    alternates: { canonical: `https://www.rt-toiture74.fr/zingueur/${params.slug}` },
    openGraph: {
      url: `https://www.rt-toiture74.fr/zingueur/${params.slug}`,
      title: `Zingueur à ${name} — RT Toiture 74`,
      description: `Artisan zingueur certifié à ${name} (${code}). Gouttières zinc, solins, zinguerie complète. Devis gratuit sous 24h.`,
    },
  }
}

// Page écrite par Renk dans son gabarit si src/renk/zingueur/<commune>.json existe, sinon gabarit d'origine.
export default function ZingueurSlugPage({ params }) {
  const page = renkPage('zingueur', params.slug)
  const commune = page && COMMUNES.find(c => c.slug === params.slug)
  if (commune) {
    const name = commune.name
    return <RenkPage page={page} commune={commune} chemin="zingueur" service="Zingueur" ctaTitle={`Zingueur à ${name} — Devis Gratuit`} />
  }
  return <ZingueurPage />
}
