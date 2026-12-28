import Link from 'next/link'
import { COMMUNES, COMPANY } from '@/lib/siteData'
import { URGENCE_REPARATION_SLUGS } from '@/lib/urgenceReparationCommunes'
import { MapPin, ArrowRight, Phone, Check, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CTABand from '@/components/shared/CTABand'
import Breadcrumbs from '@/components/shared/Breadcrumbs'
import JsonLd from '@/components/seo/JsonLd'

const BASE = 'https://www.rt-toiture74.fr'

export const metadata = {
  title: 'Urgence Toiture Haute-Savoie — Fuite & Bâchage',
  description: "Fuite de toiture, tuiles arrachées, dégâts après un orage en Haute-Savoie ? Bâchage et mise hors d'eau sous 24 h. Urgences 24h/24, 7j/7. ☎ 06 69 43 41 42.",
  alternates: { canonical: `${BASE}/urgence-toiture` },
  openGraph: { url: `${BASE}/urgence-toiture`, title: 'Urgence Toiture Haute-Savoie — RT Toiture 74' },
}

const SITUATIONS = [
  'Fuite d\'eau au plafond ou dans les combles',
  'Tuiles ou ardoises arrachées par le vent',
  'Faîtières déplacées après une tempête',
  'Dégâts de grêle sur la couverture',
  'Gouttière ou chéneau arraché',
  'Infiltration sur une toiture-terrasse',
  'Remontée d\'eau sous les tuiles au redoux',
  'Élément de toiture instable au-dessus d\'un passage',
]

export default function UrgenceIndexPage() {
  const communes = COMMUNES.filter(c => URGENCE_REPARATION_SLUGS.includes(c.slug))
  const autres = COMMUNES.filter(c => !URGENCE_REPARATION_SLUGS.includes(c.slug) && (!c.metiers || c.metiers.includes('couvreur')))

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Urgence toiture',
    name: 'Urgence toiture en Haute-Savoie',
    url: `${BASE}/urgence-toiture`,
    provider: { '@type': 'RoofingContractor', name: COMPANY.name, telephone: COMPANY.phone, url: BASE },
    areaServed: communes.map(c => ({ '@type': 'City', name: c.name, postalCode: c.code })),
  }

  return (
    <>
      <JsonLd data={serviceSchema} />
      <Breadcrumbs items={[{ label: 'Urgence Toiture Haute-Savoie' }]} />

      <section className="bg-accent py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center gap-2 justify-center mb-4">
            <MapPin className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-semibold">Haute-Savoie (74)</span>
          </div>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Urgence Toiture en Haute-Savoie — Intervention sous 24 h
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Une fuite, des tuiles arrachées ou une toiture abîmée par un orage ? RT Toiture 74 répond aux urgences 24h/24 et 7j/7, met votre toiture hors d'eau sous 24 h, puis vous propose une réparation durable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a href={COMPANY.phoneTel}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold gap-2">
                <Phone className="w-5 h-5" /> {COMPANY.phone}
              </Button>
            </a>
            <Link href="/devis">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold gap-2">
                Demande d'intervention <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-heading text-2xl font-bold mb-4">Pourquoi les urgences de toiture sont fréquentes en Haute-Savoie</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                En Haute-Savoie, les toitures subissent des conditions très variées selon le secteur. Au bord du Léman et dans le Bas-Chablais, la bise et les tempêtes d'ouest soulèvent les tuiles de rive et les faîtières. Dans le Genevois, les orages de printemps et d'été apportent rafales et grêle. Dans la vallée de l'Arve, la neige reste longtemps sur les toits, la glace se forme en bas de pente et l'eau de fonte remonte sous les tuiles.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Dans tous les cas, une fuite non traitée s'aggrave vite : l'isolant se gorge d'eau, les liteaux pourrissent et les plafonds s'abîment. Une mise hors d'eau rapide limite fortement le coût des réparations et facilite la prise en charge par votre assurance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Notre intervention se fait en deux temps. D'abord, nous sécurisons la toiture et stoppons l'infiltration par un bâchage ou une réparation provisoire. Ensuite, nous recherchons l'origine exacte de la fuite et vous remettons des photos et un devis détaillé pour la réparation durable.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold mb-4">Les situations pour lesquelles vous pouvez nous appeler</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {SITUATIONS.map(s => (
                  <div key={s} className="flex items-center gap-2 p-3 bg-muted/40 rounded-xl">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium">{s}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl">
                <p className="text-sm font-semibold mb-1 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> En attendant notre arrivée
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Ne montez jamais sur le toit. Coupez l'électricité de la pièce si l'eau approche d'un circuit, protégez sols et meubles, et prenez des photos des dégâts pour votre assurance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-muted/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-2xl font-bold mb-3 text-center">Urgence toiture dans votre commune</h2>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
            Chaque page détaille les situations les plus fréquentes dans la commune, les gestes à faire en attendant et notre façon d'intervenir sur place.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {communes.map(c => (
              <Link key={c.slug} href={`/urgence-toiture/${c.slug}`}
                className="flex items-center gap-2 p-3 bg-card rounded-xl border border-border/50 hover:border-primary/40 hover:text-primary transition text-sm font-medium">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>Urgence {c.name}</span>
              </Link>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8 max-w-3xl mx-auto">
            Nous intervenons aussi en urgence dans nos autres communes de Haute-Savoie, dont{' '}
            {autres.slice(0, 6).map((c, i) => (
              <span key={c.slug}>
                <Link href={`/couvreur/${c.slug}`} className="text-primary hover:underline">{c.name}</Link>
                {i < 5 ? ', ' : ''}
              </span>
            ))}
            . Appelez le {COMPANY.phone} pour connaître le délai.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-heading text-2xl font-bold mb-4">Après l'urgence : réparer durablement</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Le bâchage n'est qu'une protection provisoire. Une fois la toiture hors d'eau, nous vous proposons la réparation adaptée : remplacement des tuiles ou ardoises, reprise du faîtage, réfection d'un solin de cheminée, remplacement d'un chéneau ou reprise d'étanchéité. Nos travaux sont couverts par notre garantie décennale.
          </p>
          <Link href="/reparation-toiture" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
            Réparation de toiture en Haute-Savoie <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CTABand title={`Urgence Toiture Haute-Savoie — ${COMPANY.phone}`} />
    </>
  )
}
