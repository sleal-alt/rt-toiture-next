import { SERVICES, COMMUNES, communesDe, lienService } from '@/lib/siteData'
import { BLOG_ARTICLES } from '@/lib/blogContent'
import { URGENCE_REPARATION_SLUGS } from '@/lib/urgenceReparationCommunes'
import { renkPage } from '@/lib/renkPages'
import RENK_DATES from '@/renk/dates.json'

const BASE = 'https://www.rt-toiture74.fr'
// Vraie date de mise à jour (Renk, 24/12/2026) : celle de la page quand elle est connue, sinon aucune. Une date du jour
// posée partout à chaque mise en ligne est ignorée par Google.
const maj = (metier, slug) => {
  const page = renkPage(metier, slug)
  const date = (page && page.maj) || RENK_DATES[metier + '/' + slug]
  return date ? { lastModified: date } : {}
}

// Articles à haute intention commerciale — priorité maximale dans le blog
const HIGH_INTENT_SLUGS = new Set([
  'prix-refaire-toiture-haute-savoie',
  'cout-demoussage-toiture-2025',
  'choisir-couvreur-haute-savoie',
  'aides-isolation-toiture-haute-savoie',
  'subventions-maprimenrenov-toiture',
  'certification-rge-importance',
  'traitement-anti-mousse-professionnel',
  'traitement-hydrofuge-indispensable',
])

// Communes à fort volume de recherche — priorité élevée
const HIGH_PRIORITY_COMMUNES = new Set([
  'annecy', 'annemasse', 'chamonix-mont-blanc', 'bonneville',
  'cluses', 'megeve', 'sallanches', 'saint-julien-en-genevois',
])

export default function sitemap() {
  const staticPages = [
    { url: BASE,                          changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/services`,            changeFrequency: 'weekly',  priority: 0.95 },
    { url: `${BASE}/couvreur`,            changeFrequency: 'weekly',  priority: 0.90 },
    { url: `${BASE}/demoussage-toiture`, changeFrequency: 'weekly',  priority: 0.92 },
    { url: `${BASE}/devis`,               changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE}/contact`,             changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/realisations`,        changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/avis`,                changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/a-propos`,            changeFrequency: 'monthly', priority: 0.65 },
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.80 },
  ]

  const servicePages = SERVICES.filter(s => lienService(s.slug).startsWith('/services/')).map(s => ({
    url: `${BASE}/services/${s.slug}`,
    changeFrequency: 'monthly',
    priority: 0.92,
  }))

  const communePages = communesDe('couvreur').map(c => ({
    url: `${BASE}/couvreur/${c.slug}`,
    ...maj('couvreur', c.slug),
    changeFrequency: 'monthly',
    priority: HIGH_PRIORITY_COMMUNES.has(c.slug) ? 0.88 : 0.80,
  }))

  const zingueurPages = [
    { url: `${BASE}/zingueur`, changeFrequency: 'monthly', priority: 0.90 },
    ...communesDe('zingueur').map(c => ({
      url: `${BASE}/zingueur/${c.slug}`,
      ...maj('zingueur', c.slug),
      changeFrequency: 'monthly',
      priority: HIGH_PRIORITY_COMMUNES.has(c.slug) ? 0.86 : 0.78,
    })),
  ]

  const blogPages = BLOG_ARTICLES.map(a => ({
    url: `${BASE}/blog/${a.slug}`,
    lastModified: a.maj || a.date,
    changeFrequency: 'monthly',
    priority: HIGH_INTENT_SLUGS.has(a.slug) ? 0.85 : 0.72,
  }))

  const demoussagePages = [
    ...communesDe('demoussage').map(c => ({
      url: `${BASE}/demoussage-toiture/${c.slug}`,
      ...maj('demoussage', c.slug),
      changeFrequency: 'monthly',
      priority: HIGH_PRIORITY_COMMUNES.has(c.slug) ? 0.90 : 0.82,
    })),
  ]

  // Pages hydrofuge réécrites une par une (Renk, 24/12/2026)
  const hydrofugePages = communesDe('hydrofuge').map(c => ({
    url: `${BASE}/hydrofuge-toiture/${c.slug}`,
    lastModified: '2026-12-24',
    changeFrequency: 'monthly',
    priority: 0.78,
  }))

  const urgenceReparationPages = ['urgence-toiture', 'reparation-toiture'].flatMap(silo => [
    { url: `${BASE}/${silo}`, changeFrequency: 'monthly', priority: 0.90 },
    ...URGENCE_REPARATION_SLUGS.map(slug => ({
      url: `${BASE}/${silo}/${slug}`,
      changeFrequency: 'monthly',
      priority: HIGH_PRIORITY_COMMUNES.has(slug) ? 0.86 : 0.78,
    })),
  ])

  return [...staticPages, ...servicePages, ...communePages, ...zingueurPages, ...demoussagePages, ...hydrofugePages, ...urgenceReparationPages, ...blogPages]
}
