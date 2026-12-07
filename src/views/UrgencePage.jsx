'use client'
import React from "react";
import Link from "next/link";
import { COMMUNES, COMPANY } from "@/lib/siteData";
import { URGENCE_DATA } from "@/lib/urgenceData";
import { URGENCE_EXTRA } from "@/lib/urgenceReparationExtra";
import { URGENCE_REPARATION_SLUGS } from "@/lib/urgenceReparationCommunes";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import CTABand from "@/components/shared/CTABand";
import GoogleReviews from "@/components/home/GoogleReviews";
import FAQSection from "@/components/shared/FAQSection";
import ContactForm from "@/components/shared/ContactForm";
import { Phone, ArrowRight, MapPin, Check, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const BASE = "https://www.rt-toiture74.fr"

const URGENCE_PRESTATIONS = [
  "Bâchage et mise hors d'eau",
  "Remplacement de tuiles cassées ou arrachées",
  "Remise en place de faîtières et tuiles de rive",
  "Sécurisation d'éléments instables",
  "Débouchage de gouttières et chéneaux",
  "Réparation provisoire d'étanchéité",
  "Recherche de l'origine de la fuite",
  "Photos et devis pour votre assurance",
]

const GESTES = [
  "Ne montez jamais sur le toit, surtout mouillé ou par vent fort",
  "Coupez l'électricité de la pièce si l'eau approche d'un circuit",
  "Placez des récipients et protégez sols et meubles",
  "Prenez des photos des dégâts, dedans et dehors",
  "Prévenez votre assurance dans les délais de votre contrat",
]

const ETAPES = [
  { n: "01", t: "Appel", d: "Description de la fuite et premiers conseils" },
  { n: "02", t: "Mise hors d'eau", d: "Bâchage ou réparation provisoire" },
  { n: "03", t: "Diagnostic", d: "Origine de la fuite, photos" },
  { n: "04", t: "Devis", d: "Réparation durable chiffrée" },
]

const PHOTOS = [
  { url: "/images/urgence-toiture-bachage-intervention.jpg", alt: "Bâchage d'urgence d'une toiture endommagée — RT Toiture 74", label: "BÂCHAGE" },
  { url: "/images/urgence-toiture-bachage-bache-bleue.jpg", alt: "Toiture protégée par une bâche après des intempéries — RT Toiture 74", label: "MISE HORS D'EAU" },
  { url: "/images/urgence-toiture-bachage-avant-apres.jpg", alt: "Toiture avant et après mise hors d'eau d'urgence — RT Toiture 74", label: "AVANT/APRÈS" },
  { url: "/images/urgence-toiture-faitage-degrade-diagnostic.jpg", alt: "Diagnostic d'un faîtage dégradé à l'origine d'une fuite — RT Toiture 74", label: "DIAGNOSTIC" },
]

const ARTICLES = [
  { slug: "urgence-toiture-tempete", title: "Urgence toiture : que faire en cas de tempête ?" },
  { slug: "infiltration-eau-toit-urgence", title: "Infiltration d'eau par le toit : urgence et solutions" },
  { slug: "detecter-fuite-toiture", title: "Comment détecter une fuite de toiture ?" },
]

function getUrgenceContent(commune) {
  const { name, code } = commune
  const data = URGENCE_DATA[commune.slug]
  const extra = URGENCE_EXTRA[commune.slug]

  const faqs = [
    ...data.faq,
    extra.faq,
    { q: `Quels sont vos horaires d'intervention à ${name} ?`, a: `Nous intervenons du lundi au samedi, sous 24 h selon la météo et les urgences en cours. Le dimanche, laissez-nous un message au ${COMPANY.phone} : nous vous rappelons dès que possible.` },
    { q: "Le bâchage suffit-il à régler le problème ?", a: "Non, c'est une protection provisoire qui évite que les dégâts s'aggravent. Une fois la toiture hors d'eau, nous recherchons l'origine de la fuite et vous remettons un devis pour la réparation durable." },
  ].map(f => ({ question: f.q, answer: f.a }))

  return {
    h1: `Urgence Toiture à ${name} (${code}) — Intervention sous 24 h`,
    intro: data.intro,
    sections: [
      { h2: `Urgence toiture à ${name} : les situations les plus fréquentes`, text: data.situations },
      { h2: `Quand les urgences arrivent à ${name}`, text: extra.saison },
    ],
    attente: data.attente,
    acces: data.acces,
    apres: data.apres,
    secteur: extra.secteur,
    faqs,
  }
}

export default function UrgencePage({ slug }) {
  const commune = COMMUNES.find(c => c.slug === slug)
  const content = getUrgenceContent(commune)
  const autresCommunes = COMMUNES.filter(c => URGENCE_REPARATION_SLUGS.includes(c.slug) && c.slug !== slug)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Urgence Toiture Haute-Savoie', item: `${BASE}/urgence-toiture` },
      { '@type': 'ListItem', position: 3, name: `Urgence Toiture ${commune.name}`, item: `${BASE}/urgence-toiture/${slug}` },
    ],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Urgence toiture',
    name: `Urgence toiture à ${commune.name}`,
    description: `Mise hors d'eau, bâchage et réparation provisoire de toiture à ${commune.name} (${commune.code}), intervention sous 24 h.`,
    url: `${BASE}/urgence-toiture/${slug}`,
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
        { label: 'Urgence Toiture Haute-Savoie', href: '/urgence-toiture' },
        { label: `Urgence ${commune.name}` }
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
                Demande d'intervention <ArrowRight className="w-5 h-5" />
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
              {content.sections.map((section, si) => (
                <div key={si} className="mb-8">
                  <h2 className="font-heading text-2xl font-bold mb-4 text-foreground">{section.h2}</h2>
                  {section.text.split("\n\n").map((p, pi) => (
                    <p key={pi} className="text-muted-foreground leading-relaxed mb-3">{p}</p>
                  ))}
                </div>
              ))}

              {/* En attendant */}
              <h2 className="font-heading text-2xl font-bold mb-4">Que faire en attendant notre arrivée à {commune.name} ?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">{content.attente}</p>
              <div className="p-5 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl mb-8">
                <p className="font-heading text-lg font-bold mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" /> Les bons réflexes en cas de fuite
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {GESTES.map(g => (
                    <div key={g} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{g}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Intervention */}
              <h2 className="font-heading text-2xl font-bold mb-4">Notre intervention d'urgence à {commune.name}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{content.acces}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {ETAPES.map(step => (
                  <div key={step.n} className="text-center p-3 bg-muted/50 rounded-xl">
                    <div className="w-10 h-10 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center mx-auto mb-2">{step.n}</div>
                    <p className="font-semibold text-sm mb-1">{step.t}</p>
                    <p className="text-xs text-muted-foreground">{step.d}</p>
                  </div>
                ))}
              </div>
              <h3 className="font-heading text-xl font-bold mb-4">Nos interventions d'urgence à {commune.name}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {URGENCE_PRESTATIONS.map(s => (
                  <div key={s} className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-medium">{s}</span>
                  </div>
                ))}
              </div>

              {/* Après l'urgence */}
              <h2 className="font-heading text-2xl font-bold mb-4">Après l'urgence : une réparation durable</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">{content.apres}</p>
              <Link href={`/reparation-toiture/${slug}`} className="inline-flex items-center gap-2 text-primary font-medium hover:underline mb-8">
                Réparation de toiture à {commune.name} <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Maillage interne */}
              <div className="mt-4 p-5 bg-primary/5 border border-primary/20 rounded-2xl space-y-2">
                <p className="text-sm font-semibold mb-3">Nos autres services à {commune.name}</p>
                <Link href={`/couvreur/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Couvreur à {commune.name}
                </Link>
                <Link href={`/reparation-toiture/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Réparation de toiture à {commune.name}
                </Link>
                <Link href={`/zingueur/${slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Zingueur à {commune.name}
                </Link>
                <Link href="/urgence-toiture" className="flex items-center gap-2 text-primary hover:underline text-sm">
                  <ArrowRight className="w-4 h-4" /> Urgence toiture en Haute-Savoie
                </Link>
              </div>

              <div className="mt-6 p-5 bg-muted/40 rounded-2xl space-y-2">
                <p className="text-sm font-semibold mb-3">Nos conseils en cas d'urgence</p>
                {ARTICLES.map(a => (
                  <Link key={a.slug} href={`/blog/${a.slug}`} className="flex items-center gap-2 text-primary hover:underline text-sm">
                    <ArrowRight className="w-4 h-4" /> {a.title}
                  </Link>
                ))}
              </div>

              {/* Secteur */}
              <h2 className="font-heading text-2xl font-bold mt-10 mb-4">Notre secteur d'intervention autour de {commune.name}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">{content.secteur}</p>
              <div className="flex flex-wrap gap-2">
                {autresCommunes.map(c => (
                  <Link key={c.slug} href={`/urgence-toiture/${c.slug}`}
                    className="px-4 py-2 bg-muted/50 rounded-full text-sm hover:bg-primary/10 hover:text-primary transition">
                    Urgence toiture {c.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar formulaire */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-lg sticky top-24">
                <p className="font-heading text-xl font-bold mb-2 text-center">Urgence à {commune.name}</p>
                <p className="text-xs text-muted-foreground text-center mb-4">Pour une fuite en cours, appelez le {COMPANY.phone}</p>
                <ContactForm source={`urgence-${slug}`} compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie photos */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-xl md:text-2xl font-bold mb-2 text-center">
            Nos interventions d'urgence en photos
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

      <FAQSection faqs={content.faqs} title={`FAQ — Urgence Toiture à ${commune.name}`} />
      <GoogleReviews />
      <CTABand title={`Urgence Toiture à ${commune.name} — ${COMPANY.phone}`} />
    </>
  )
}
