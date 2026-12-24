'use client'
import React from "react";
import { COMMUNES, COMPANY, communesDe } from "@/lib/siteData";
import { HYDROFUGE_LOCAL } from "@/lib/hydrofugeLocal";
import Link from "next/link";
import { useParams } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTABand from "@/components/shared/CTABand";
import GoogleReviews from "@/components/home/GoogleReviews";
import FAQSection from "@/components/shared/FAQSection";
import ContactForm from "@/components/shared/ContactForm";
import { Phone, ArrowRight, MapPin, Shield, Clock, Award, Check, Droplets, AlertTriangle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const HYDROFUGE_PRESTATIONS = [
  "Traitement hydrofuge siloxane garanti 10 ans",
  "Hydrofuge incolore — aspect naturel conservé",
  "Hydrofuge teinté — ravalement et protection",
  "Hydrofuge anti-mousse et anti-algues",
  "Hydrofuge sur tuiles, ardoises, béton",
  "Diagnostic humidité avant traitement",
  "Rapport d'intervention et attestation garantie",
]

const PHOTOS_HYDROFUGE = [
  { url: "/images/avant-hydrofugation-tuiles.jpg", alt: "Tuiles avant traitement hydrofuge — porosité et mousses — RT Toiture 74", label: "AVANT" },
  { url: "/images/apres-hydrofugation-tuiles.jpg", alt: "Tuiles après traitement hydrofuge garanti 10 ans — RT Toiture 74 Haute-Savoie", label: "APRÈS" },
  { url: "/images/fongicide-hydrofuge-application-en-cours.jpg", alt: "Application hydrofuge siloxane sur toiture — artisan RT Toiture 74", label: "CHANTIER" },
  { url: "/images/fongicide-traitement-artisan-combinaison-haute-savoie.webp", alt: "Artisan traitement hydrofuge toiture Haute-Savoie — RT Toiture 74", label: "CHANTIER" },
  { url: "/images/fongicide-toiture-avant-apres-haute-savoie.jpg", alt: "Résultat traitement hydrofuge avant après toiture Haute-Savoie — RT Toiture 74", label: "AVANT/APRÈS" },
  { url: "/images/fongicide-resultat-tuiles-canal-avant-apres.jpg", alt: "Tuiles canal avant et après hydrofugation — RT Toiture 74", label: "RÉSULTAT" },
]

const VIDEOS_HYDROFUGE = [
  { src: "/videos/hydrofugation.mp4", poster: "/images/avant-hydrofugation-tuiles.jpg", label: "HYDROFUGE", labelColor: "bg-blue-600" },
  { src: "/videos/hydrofugation-toit.mp4", poster: "/images/fongicide-hydrofuge-application-en-cours.jpg", label: "CHANTIER", labelColor: "bg-primary" },
  { src: "/videos/hydrofuge-colore.mp4", poster: "/images/apres-hydrofugation-tuiles.jpg", label: "TEINTÉ", labelColor: "bg-purple-600" },
]

const LABEL_COLORS = {
  "AVANT": "bg-red-500",
  "APRÈS": "bg-emerald-600",
  "AVANT/APRÈS": "bg-orange-500",
  "CHANTIER": "bg-primary",
  "RÉSULTAT": "bg-emerald-600",
  "HYDROFUGE": "bg-blue-600",
  "TEINTÉ": "bg-purple-600",
}

const BASE = "https://www.rt-toiture74.fr"

function getHydrofugeContent(commune) {
  const { name, code } = commune
  const local = HYDROFUGE_LOCAL[commune.slug] || { intro: "", sections: [], faqs: [], sources: [] }
  return { h1: `Traitement hydrofuge de toiture à ${name} (${code})`, ...local }
}

export default function HydrofugePage() {
  const { slug } = useParams()
  const commune = COMMUNES.find(c => c.slug === slug)

  if (!commune) {
    return <div className="min-h-screen flex items-center justify-center"><p>Commune introuvable.</p></div>
  }

  const content = getHydrofugeContent(commune)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Hydrofuge Toiture Haute-Savoie', item: `${BASE}/hydrofuge-toiture` },
      { '@type': 'ListItem', position: 3, name: `Hydrofuge Toiture ${commune.name}`, item: `${BASE}/hydrofuge-toiture/${slug}` },
    ],
  }

  const localServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: COMPANY.name,
    description: `Traitement hydrofuge toiture à ${commune.name} (${commune.code}) — hydrofuge siloxane garanti 10 ans. RT Toiture 74.`,
    url: `${BASE}/hydrofuge-toiture/${slug}`,
    telephone: COMPANY.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: commune.name,
      postalCode: commune.code,
      addressCountry: 'FR',
    },
    areaServed: { '@type': 'City', name: commune.name },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Traitement hydrofuge toiture',
      itemListElement: HYDROFUGE_PRESTATIONS.map(p => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: p },
      })),
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={localServiceSchema} />
      <JsonLd data={faqSchema} />
      <Breadcrumbs items={[
        { label: 'Hydrofuge Toiture Haute-Savoie', href: '/hydrofuge-toiture' },
        { label: `Hydrofuge ${commune.name}` }
      ]} />

      {/* Hero */}
      <section className="bg-accent py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center gap-2 justify-center mb-4">
            <MapPin className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-semibold">{commune.name} — {commune.code}</span>
          </div>
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">{content.h1}</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">{content.intro}</p>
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

      {/* Contenu principal */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold mb-6">
                Spécialiste Traitement Hydrofuge à {commune.name}
              </h2>

              {content.sections.map((section, si) => (
                <div key={si} className="mb-8">
                  <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">{section.h2}</h3>
                  {section.text.split("\n\n").map((p, pi) => (
                    <p key={pi} className="text-muted-foreground leading-relaxed mb-3">{p}</p>
                  ))}
                </div>
              ))}

              {content.sources.length > 0 && (
                <p className="text-sm text-muted-foreground">
                  Climat : fiches Météo-France 1991-2020,{" "}
                  {content.sources.map((s, i) => (
                    <span key={s.url}>{i > 0 ? " et " : ""}<a href={s.url} target="_blank" rel="noopener" className="text-primary hover:underline">{s.nom} (PDF)</a></span>
                  ))}.
                </p>
              )}

              {/* Maillage interne */}
              <div className="mt-10 p-5 bg-primary/5 border border-primary/20 rounded-2xl space-y-2">
                <p className="text-sm font-semibold mb-3">Autres services à {commune.name}</p>
                <Link href={`/demoussage-toiture/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Démoussage {commune.name} — nettoyage mousse et lichens
                </Link>
                <Link href={`/couvreur/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Couvreur {commune.name} — réfection et réparation toiture
                </Link>
                <Link href={`/zingueur/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Zingueur {commune.name} — gouttières zinc et zinguerie
                </Link>
                <Link href="/services/traitement-hydrofuge-toiture" className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Traitement Hydrofuge Toiture — tous nos services
                </Link>
              </div>

              {/* Communes proches */}
              <h3 className="font-heading text-xl font-bold mt-10 mb-4">Communes Voisines</h3>
              <div className="flex flex-wrap gap-2">
                {commune.nearby.map(n => {
                  const nearbyCommune = communesDe('hydrofuge').find(c => c.name === n)
                  return nearbyCommune ? (
                    <Link key={n} href={`/hydrofuge-toiture/${nearbyCommune.slug}`}
                      className="px-4 py-2 bg-muted/50 rounded-full text-sm hover:bg-primary/10 hover:text-primary transition">
                      Hydrofuge {n}
                    </Link>
                  ) : (
                    <span key={n} className="px-4 py-2 bg-muted/50 rounded-full text-sm">{n}</span>
                  )
                })}
              </div>
            </div>

            {/* Sidebar formulaire */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-lg sticky top-24">
                <h3 className="font-heading text-xl font-bold mb-2 text-center">Devis Hydrofuge à {commune.name}</h3>
                <p className="text-xs text-muted-foreground text-center mb-4">Gratuit — réponse sous 24h</p>
                <ContactForm source={`hydrofuge-${slug}`} compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie photos */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-xl md:text-2xl font-bold mb-2 text-center">
            Nos traitements hydrofuges en photos
          </h2>
          <p className="text-center text-sm text-muted-foreground mb-6">
            Photos et vidéos de chantiers en Haute-Savoie, avant et après traitement
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            {PHOTOS_HYDROFUGE.map((photo, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-muted">
                <img
                  src={photo.url}
                  alt={photo.alt}
                  title={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className={`absolute top-2 left-2 text-white text-xs font-bold px-2 py-0.5 rounded ${LABEL_COLORS[photo.label] || 'bg-primary'}`}>
                  {photo.label}
                </span>
              </div>
            ))}
          </div>

          {/* Vidéos */}
          <h3 className="font-heading text-lg font-bold mb-4 text-center">Vidéos chantier — Application hydrofuge en direct</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {VIDEOS_HYDROFUGE.map((v, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden bg-black">
                <span className={`absolute top-2 left-2 z-10 text-white text-xs font-bold px-2 py-0.5 rounded ${v.labelColor}`}>
                  {v.label}
                </span>
                <video
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster={v.poster}
                  className="w-full aspect-video"
                >
                  <source src={v.src} type="video/mp4" />
                </video>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={content.faqs} title={`FAQ — Traitement Hydrofuge Toiture ${commune.name}`} />
      <GoogleReviews />
      <CTABand title={`Traitement Hydrofuge à ${commune.name} — Devis Gratuit`} />
    </>
  )
}
