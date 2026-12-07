'use client'
import React from "react";
import Link from "next/link";
import { COMMUNES, COMPANY } from "@/lib/siteData";
import { REPARATION_DATA } from "@/lib/reparationData";
import { REPARATION_EXTRA } from "@/lib/urgenceReparationExtra";
import { URGENCE_REPARATION_SLUGS } from "@/lib/urgenceReparationCommunes";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTABand from "@/components/shared/CTABand";
import GoogleReviews from "@/components/home/GoogleReviews";
import FAQSection from "@/components/shared/FAQSection";
import ContactForm from "@/components/shared/ContactForm";
import { Phone, ArrowRight, MapPin, Check, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const BASE = "https://www.rt-toiture74.fr"

const REPARATION_PRESTATIONS = [
  "Remplacement de tuiles et d'ardoises",
  "Reprise de faîtage, à sec ou au mortier",
  "Fixation des tuiles de rive",
  "Réfection de solins de cheminée",
  "Abergements de fenêtres de toit",
  "Noues et chéneaux en zinc",
  "Remaniage de toiture",
  "Réparation d'étanchéité de toit plat",
]

const ETAPES = [
  { n: "01", t: "Visite", d: "Diagnostic gratuit sur place" },
  { n: "02", t: "Constat", d: "Photos et explications" },
  { n: "03", t: "Devis", d: "Détaillé, poste par poste" },
  { n: "04", t: "Travaux", d: "Réparation et nettoyage du chantier" },
]

const PHOTOS = [
  { url: "/images/urgence-toiture-faitage-degrade-diagnostic.jpg", alt: "Faîtage dégradé avant réparation — RT Toiture 74", label: "DIAGNOSTIC" },
  { url: "/images/zinguerie-pose-closoir-faitage-artisan.jpg", alt: "Pose d'un closoir de faîtage par un artisan couvreur — RT Toiture 74", label: "FAÎTAGE" },
  { url: "/images/zinguerie-solin-cheminee-zinc.jpg", alt: "Solin de cheminée en zinc refait — RT Toiture 74", label: "SOLIN" },
  { url: "/images/zinguerie-bavette-solin-zinc-neuf.jpg", alt: "Bavette et solin en zinc neufs sur toiture — RT Toiture 74", label: "ZINGUERIE" },
]

const ARTICLES = [
  { slug: "reparation-faitage-prix-methode", title: "Réparation faîtage : prix et méthode" },
  { slug: "detecter-fuite-toiture", title: "Comment détecter une fuite de toiture ?" },
  { slug: "prix-refaire-toiture-haute-savoie", title: "Quel prix pour refaire une toiture en Haute-Savoie ?" },
]

function getReparationContent(commune) {
  const { name, code } = commune
  const data = REPARATION_DATA[commune.slug]
  const extra = REPARATION_EXTRA[commune.slug]

  const faqs = [
    ...data.faq,
    extra.faq,
    { q: `Le devis de réparation est-il gratuit à ${name} ?`, a: `Oui. Nous nous déplaçons à ${name} pour inspecter la toiture et vous remettons un devis détaillé, gratuit et sans engagement. Appelez le ${COMPANY.phone}.` },
    { q: "Ma toiture fuit en ce moment, que faire ?", a: "Pour une fuite active, consultez notre page urgence toiture : nous mettons d'abord la toiture hors d'eau, puis nous réalisons la réparation durable." },
  ].map(f => ({ question: f.q, answer: f.a }))

  return {
    h1: `Réparation Toiture à ${name} (${code}) — Tuiles, Faîtage, Fuites`,
    intro: data.intro,
    sections: [
      { h2: `Pourquoi les toitures s'abîment à ${name}`, text: data.pathologies },
      { h2: `Nos réparations de toiture à ${name}`, text: data.travaux },
      { h2: "Réparer ou rénover : notre conseil", text: data.conseil },
    ],
    diagnostic: extra.diagnostic,
    materiaux: extra.materiaux,
    secteur: extra.secteur,
    faqs,
  }
}

export default function ReparationPage({ slug }) {
  const commune = COMMUNES.find(c => c.slug === slug)
  const content = getReparationContent(commune)
  const autresCommunes = COMMUNES.filter(c => URGENCE_REPARATION_SLUGS.includes(c.slug) && c.slug !== slug)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Réparation Toiture Haute-Savoie', item: `${BASE}/reparation-toiture` },
      { '@type': 'ListItem', position: 3, name: `Réparation Toiture ${commune.name}`, item: `${BASE}/reparation-toiture/${slug}` },
    ],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Réparation de toiture',
    name: `Réparation de toiture à ${commune.name}`,
    description: `Réparation de toiture à ${commune.name} (${commune.code}) : tuiles, ardoises, faîtage, solins, zinguerie et étanchéité.`,
    url: `${BASE}/reparation-toiture/${slug}`,
    provider: { '@type': 'RoofingContractor', name: COMPANY.name, telephone: COMPANY.phone, url: BASE },
    areaServed: { '@type': 'City', name: commune.name, postalCode: commune.code },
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
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <Breadcrumbs items={[
        { label: 'Réparation Toiture Haute-Savoie', href: '/reparation-toiture' },
        { label: `Réparation ${commune.name}` }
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
              {content.sections.slice(0, 2).map((section, si) => (
                <div key={si} className="mb-8">
                  <h2 className="font-heading text-2xl font-bold mb-4 text-foreground">{section.h2}</h2>
                  {section.text.split("\n\n").map((p, pi) => (
                    <p key={pi} className="text-muted-foreground leading-relaxed mb-3">{p}</p>
                  ))}
                </div>
              ))}

              <h3 className="font-heading text-xl font-bold mb-4">Nos prestations de réparation à {commune.name}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {REPARATION_PRESTATIONS.map(s => (
                  <div key={s} className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium">{s}</span>
                  </div>
                ))}
              </div>

              {/* Diagnostic */}
              <h2 className="font-heading text-2xl font-bold mb-4">Ce que nous contrôlons lors du diagnostic</h2>
              <div className="p-5 bg-muted/40 rounded-2xl mb-6 flex gap-3">
                <Search className="w-6 h-6 text-primary shrink-0 mt-1" />
                <p className="text-muted-foreground leading-relaxed">{content.diagnostic}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {ETAPES.map(step => (
                  <div key={step.n} className="text-center p-3 bg-muted/50 rounded-xl">
                    <div className="w-10 h-10 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center mx-auto mb-2">{step.n}</div>
                    <p className="font-semibold text-sm mb-1">{step.t}</p>
                    <p className="text-xs text-muted-foreground">{step.d}</p>
                  </div>
                ))}
              </div>

              <h2 className="font-heading text-2xl font-bold mb-4">Les matériaux que nous utilisons à {commune.name}</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">{content.materiaux}</p>

              {content.sections.slice(2).map((section, si) => (
                <div key={si} className="mb-8">
                  <h2 className="font-heading text-2xl font-bold mb-4 text-foreground">{section.h2}</h2>
                  <p className="text-muted-foreground leading-relaxed">{section.text}</p>
                </div>
              ))}

              {/* Maillage interne */}
              <div className="mt-4 p-5 bg-primary/5 border border-primary/20 rounded-2xl space-y-2">
                <p className="text-sm font-semibold mb-3">Nos autres services à {commune.name}</p>
                <Link href={`/urgence-toiture/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Urgence toiture à {commune.name} — fuite en cours
                </Link>
                <Link href={`/couvreur/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Couvreur à {commune.name}
                </Link>
                <Link href={`/zingueur/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Zingueur à {commune.name}
                </Link>
                <Link href={`/demoussage-toiture/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Démoussage de toiture à {commune.name}
                </Link>
                <Link href="/reparation-toiture" className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Réparation de toiture en Haute-Savoie
                </Link>
              </div>

              <div className="mt-6 p-5 bg-muted/40 rounded-2xl space-y-2">
                <p className="text-sm font-semibold mb-3">Nos conseils pour votre toiture</p>
                {ARTICLES.map(a => (
                  <Link key={a.slug} href={`/blog/${a.slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                    <ArrowRight className="w-4 h-4" /> {a.title}
                  </Link>
                ))}
              </div>

              {/* Secteur */}
              <h2 className="font-heading text-2xl font-bold mt-10 mb-4">Réparation de toiture autour de {commune.name}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">{content.secteur}</p>
              <div className="flex flex-wrap gap-2">
                {autresCommunes.map(c => (
                  <Link key={c.slug} href={`/reparation-toiture/${c.slug}`}
                    className="px-4 py-2 bg-muted/50 rounded-full text-sm hover:bg-primary/10 hover:text-primary transition">
                    Réparation toiture {c.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar formulaire */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-lg sticky top-24">
                <p className="font-heading text-xl font-bold mb-2 text-center">Devis réparation à {commune.name}</p>
                <p className="text-xs text-muted-foreground text-center mb-4">Gratuit — réponse sous 24 h</p>
                <ContactForm source={`reparation-${slug}`} compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie photos */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-xl md:text-2xl font-bold mb-2 text-center">
            Nos réparations de toiture en photos
          </h2>
          <p className="text-center text-sm text-muted-foreground mb-6">
            Photos de chantiers réels de RT Toiture 74 en Haute-Savoie
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PHOTOS.map((photo, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-muted">
                <img
                  src={photo.url}
                  alt={photo.alt}
                  title={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-2 left-2 text-white text-xs font-bold px-2 py-0.5 rounded bg-primary">
                  {photo.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={content.faqs} title={`FAQ — Réparation Toiture à ${commune.name}`} />
      <GoogleReviews />
      <CTABand title={`Réparation Toiture à ${commune.name} — Devis Gratuit`} />
    </>
  )
}
