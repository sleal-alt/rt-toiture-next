import Link from 'next/link'
import { COMMUNES, COMPANY } from '@/lib/siteData'
import { URGENCE_REPARATION_SLUGS } from '@/lib/urgenceReparationCommunes'
import { MapPin, ArrowRight, Phone, Check, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTABand from '@/components/shared/CTABand'
import Breadcrumbs from '@/components/shared/Breadcrumbs'
import JsonLd from '@/components/seo/JsonLd'

const BASE = 'https://www.rt-toiture74.fr'

export const metadata = {
  title: 'Réparation Toiture Haute-Savoie — Tuiles & Fuites',
  description: 'Réparation de toiture en Haute-Savoie : tuiles, ardoises, faîtage, solins, zinguerie. Diagnostic et devis gratuits, garantie décennale. ☎ 06 69 43 41 42.',
  alternates: { canonical: `${BASE}/reparation-toiture` },
  openGraph: { url: `${BASE}/reparation-toiture`, title: 'Réparation Toiture Haute-Savoie — RT Toiture 74' },
}

const PRESTATIONS = [
  'Remplacement de tuiles et d\'ardoises',
  'Reprise de faîtage, à sec ou au mortier',
  'Fixation des tuiles de rive',
  'Réfection de solins de cheminée',
  'Abergements de fenêtres de toit',
  'Noues et chéneaux en zinc',
  'Remaniage de toiture',
  'Réparation d\'étanchéité de toit plat',
]

export default function ReparationIndexPage() {
  const communes = COMMUNES.filter(c => URGENCE_REPARATION_SLUGS.includes(c.slug))
  const autres = COMMUNES.filter(c => !URGENCE_REPARATION_SLUGS.includes(c.slug) && (!c.metiers || c.metiers.includes('couvreur')))

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Réparation de toiture',
    name: 'Réparation de toiture en Haute-Savoie',
    url: `${BASE}/reparation-toiture`,
    provider: { '@type': 'RoofingContractor', name: COMPANY.name, telephone: COMPANY.phone, url: BASE },
    areaServed: communes.map(c => ({ '@type': 'City', name: c.name, postalCode: c.code })),
  }

  return (
    <>
      <JsonLd data={serviceSchema} />
      <Breadcrumbs items={[{ label: 'Réparation Toiture Haute-Savoie' }]} />

      <section className="bg-accent py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center gap-2 justify-center mb-4">
            <MapPin className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-semibold">Haute-Savoie (74)</span>
          </div>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Réparation de Toiture en Haute-Savoie — Tuiles, Faîtage, Fuites
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Tuiles cassées, faîtage fissuré, solin de cheminée qui fuit, zinguerie usée : RT Toiture 74 répare votre toiture durablement, après un diagnostic gratuit sur place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a href={COMPANY.phoneTel}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold gap-2">
                <Phone className="w-5 h-5" /> {COMPANY.phone}
              </Button>
            </a>
            <Link href="/devis">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold gap-2">
                Devis Gratuit <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-heading text-2xl font-bold mb-4">Réparer plutôt que refaire, quand c'est possible</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Beaucoup de toitures de Haute-Savoie ont 30 à 50 ans. Avec le gel, la neige et l'humidité, leurs points faibles apparaissent : tuiles poreuses qui se fendent, faîtages au mortier fissurés, solins de cheminée décollés, chéneaux en zinc percés. Ces défauts ne demandent pas toujours une réfection complète.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Si la charpente et la majorité des tuiles sont saines, une réparation ciblée suffit souvent à remettre la toiture en état pour de longues années. Si les tuiles s'effritent partout ou si les liteaux sont pourris sur de grandes surfaces, une réfection devient plus rentable. Nous vous donnons un avis franc, photos à l'appui.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Chaque réparation commence par un diagnostic gratuit : état des tuiles ou ardoises, faîtage, rives, raccords autour des cheminées et fenêtres de toit, zinguerie et, depuis les combles, liteaux et écran sous toiture. Vous recevez ensuite un devis détaillé, poste par poste.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold mb-4">Nos réparations de toiture</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {PRESTATIONS.map(s => (
                  <div key={s} className="flex items-center gap-2 p-3 bg-muted/40 rounded-xl">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium">{s}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl">
                <p className="text-sm font-semibold mb-1 flex items-center gap-2">
                  <Search className="w-4 h-4 text-primary" /> Diagnostic gratuit
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Nous inspectons la toiture, vous expliquons ce que nous avons constaté avec photos et vous remettons un devis gratuit, sans engagement. Nos travaux sont couverts par notre garantie décennale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-muted/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-2xl font-bold mb-3 text-center">Réparation de toiture dans votre commune</h2>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
            Chaque page présente les problèmes de toiture les plus courants dans la commune, nos réparations et les matériaux que nous utilisons.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {communes.map(c => (
              <Link key={c.slug} href={`/reparation-toiture/${c.slug}`}
                className="flex items-center gap-2 p-3 bg-card rounded-xl border border-border/50 hover:border-primary/40 hover:text-primary transition text-sm font-medium">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>Réparation {c.name}</span>
              </Link>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8 max-w-3xl mx-auto">
            Nous réparons aussi les toitures dans nos autres communes de Haute-Savoie, dont{' '}
            {autres.slice(0, 6).map((c, i) => (
              <span key={c.slug}>
                <Link href={`/couvreur/${c.slug}`} className="text-primary hover:underline">{c.name}</Link>
                {i < 5 ? ', ' : ''}
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-heading text-2xl font-bold mb-4">Une fuite en ce moment ?</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Si l'eau coule déjà, la priorité est de mettre la toiture hors d'eau. Nos urgences sont assurées 24h/24 et 7j/7 : nous intervenons sous 24 h pour bâcher ou réaliser une réparation provisoire, puis nous préparons la réparation durable.
          </p>
          <Link href="/urgence-toiture" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
            Urgence toiture en Haute-Savoie <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CTABand title="Réparation de Toiture Haute-Savoie — Devis Gratuit" />
    </>
  )
}
