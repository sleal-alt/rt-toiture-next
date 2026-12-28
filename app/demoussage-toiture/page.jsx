import Link from 'next/link'
import { communesDe } from '@/lib/siteData'
import ServiceDetail from '@/views/ServiceDetail'
import { MapPin, ArrowRight, Check, Droplets } from 'lucide-react'

// Page démoussage unique (Renk, 28/12/2026) : elle réunit l'ancienne page /services/demoussage-nettoyage-toiture
// (photos, vidéos, méthode, questions, formulaire) et la liste des communes.
export const metadata = {
  title: 'Démoussage de toiture en Haute-Savoie (74) : nettoyage et traitement',
  description: 'Démoussage et nettoyage de toiture en Haute-Savoie (74) : mousses, lichens, algues, traitement anti-mousse. Artisan RGE, 15 à 35 € par m². Devis gratuit au 06 69 43 41 42.',
  alternates: { canonical: 'https://www.rt-toiture74.fr/demoussage-toiture' },
  openGraph: { url: 'https://www.rt-toiture74.fr/demoussage-toiture' },
}

const PRESTATIONS = [
  'Nettoyage à une pression adaptée au support',
  'Traitement fongicide biocide homologué',
  'Hydrofuge siloxane garanti 10 ans',
  'Revêtement hydrofuge teinté',
  'Peinture toiture anti-mousse',
  'Diagnostic état complet de toiture',
  'Traitement préventif anti-lichens',
  'Rapport d\'intervention photos',
]

const ZONES_PRINCIPALES = [
  { name: 'Annecy', desc: 'Lac & montagne — hygrométrie élevée, mousses rapides' },
  { name: 'Annemasse', desc: 'Bassin genevois — brouillards et pluies fréquentes' },
  { name: 'Chamonix-Mont-Blanc', desc: 'Altitude — mousses et lichens tenaces sur granit' },
  { name: 'Bonneville', desc: 'Vallée de l\'Arve — humidité de fond de vallée' },
  { name: 'Megève', desc: 'Station — neige et gel accélèrent la dégradation' },
  { name: 'Sallanches', desc: 'Piedmont — exposition mixte soleil/pluie' },
]

export default function DemoussageIndexPage() {
  return (
    <ServiceDetail service="demoussage-nettoyage-toiture">
      <section className="py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-heading text-2xl font-bold mb-6 text-center">Nos prestations de démoussage de toiture</h2>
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
              <Droplets className="w-4 h-4 text-primary shrink-0" /> Après le démoussage : l'hydrofuge garanti 10 ans
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Le <Link href="/services/traitement-hydrofuge-toiture" className="text-primary hover:underline font-medium">traitement hydrofuge</Link> rend les tuiles imperméables. Il ralentit la repousse des mousses et protège le toit du gel, de la pluie et du soleil.
            </p>
          </div>
        </div>
      </section>

      {/* Zones principales */}
      <section className="py-10 bg-muted/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-xl font-bold mb-6">Démoussage de toiture : nos principaux secteurs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {ZONES_PRINCIPALES.map(z => {
              const commune = communesDe('demoussage').find(c => c.name === z.name)
              return commune ? (
                <Link key={z.name} href={`/demoussage-toiture/${commune.slug}`}
                  className="p-4 bg-card border border-border/50 rounded-xl hover:border-primary/40 hover:shadow-sm transition group">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <span className="font-semibold group-hover:text-primary transition">Démoussage {z.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{z.desc}</p>
                </Link>
              ) : null
            })}
          </div>
        </div>
      </section>

      {/* Grille 28 communes */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-2xl font-bold mb-3 text-center">
            Démoussage toiture disponible sur {communesDe('demoussage').length} communes de Haute-Savoie
          </h2>
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
            Sélectionnez votre commune pour accéder à la page dédiée : spécificités climatiques locales, tarifs indicatifs et exemples de réalisations de démoussage à proximité.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {communesDe('demoussage').sort((a, b) => a.name.localeCompare(b.name)).map(c => (
              <Link
                key={c.slug}
                href={`/demoussage-toiture/${c.slug}`}
                className="flex items-center gap-2 p-3 bg-muted/50 rounded-xl hover:bg-primary/10 hover:text-primary transition text-sm font-medium group"
              >
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>Démoussage {c.name}</span>
                <ArrowRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </ServiceDetail>
  )
}
