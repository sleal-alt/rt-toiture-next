import Providers from './providers'
import JsonLd from '@/components/seo/JsonLd'
import '@/index.css'

const BASE_URL = 'https://www.rt-toiture74.fr'

export const metadata = {
  metadataBase: new URL(BASE_URL),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  title: {
    default: 'Couvreur Haute-Savoie 74 — RT Toiture | Devis Gratuit Sous 24h',
    template: '%s | RT Toiture 74',
  },
  description: 'Artisan couvreur en Haute-Savoie (74) basé à Poisy. Démoussage, traitement hydrofuge garanti 10 ans, couverture, zinguerie, étanchéité EPDM. Certifié RGE. Devis gratuit ☎ 06 69 43 41 42.',
  keywords: ['couvreur haute-savoie', 'couvreur 74', 'démoussage toiture', 'traitement hydrofuge', 'artisan toiture annecy', 'couvreur RGE', 'rénovation toiture haute-savoie'],
  authors: [{ name: 'Reinhardt Timothée Rénovation Toiture-Couverture' }],
  creator: 'RT Toiture 74',
  publisher: 'RT Toiture 74',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: BASE_URL,
    siteName: 'RT Toiture 74',
    title: 'Couvreur Haute-Savoie 74 — RT Toiture | Devis Gratuit Sous 24h',
    description: 'Artisan couvreur en Haute-Savoie (74) basé à Poisy. Démoussage, traitement hydrofuge garanti 10 ans, couverture, zinguerie. Certifié RGE. Devis gratuit ☎ 06 69 43 41 42.',
    images: [{ url: '/images/hero.png', width: 1200, height: 630, alt: 'Couvreur Haute-Savoie — RT Toiture 74' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Couvreur Haute-Savoie 74 — RT Toiture',
    description: 'Artisan couvreur certifié RGE en Haute-Savoie. Démoussage, hydrofuge garanti 10 ans, couverture, zinguerie. Devis gratuit sous 24h.',
    images: ['/images/hero.png'],
  },
  alternates: { canonical: BASE_URL },
  verification: {},
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  '@id': `${BASE_URL}/#organization`,
  name: 'Reinhardt Timothée Rénovation Toiture-Couverture',
  alternateName: 'RT Toiture 74',
  url: BASE_URL,
  logo: `${BASE_URL}/images/logo.png`,
  image: `${BASE_URL}/images/hero.png`,
  description: 'Entreprise de rénovation de couverture et de tout travaux de toiture en Haute-Savoie (74). Démoussage, traitement hydrofuge garanti 10 ans, couverture, zinguerie, étanchéité EPDM Retridex. Artisan certifié RGE.',
  telephone: '+33669434142',
  email: 'maldinireinhardt74@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '48 Route des Creusettes',
    addressLocality: 'Poisy',
    postalCode: '74330',
    addressRegion: 'Haute-Savoie',
    addressCountry: 'FR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 45.8715,
    longitude: 6.0594,
  },
  hasMap: 'https://www.google.com/maps/place/Reinhardt+Timoth%C3%A9e+R%C3%A9novation+Toiture-Couverture/@46.044944,6.4246654,17z/data=!3m1!1e3!4m6!3m5!1s0x2f687d4b5381194f:0x4bda54dbd36ba11f!8m2!3d46.044944!4d6.4246654!16s%2Fg%2F11yx_02np3',
  areaServed: [
    {
      '@type': 'AdministrativeArea',
      name: 'Haute-Savoie',
      containedInPlace: { '@type': 'Country', name: 'France' },
    },
  ],
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: { '@type': 'GeoCoordinates', latitude: 45.8715, longitude: 6.0594 },
    geoRadius: '80000',
  },
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Chèque, Virement, Espèces',
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '07:00', closes: '19:00' },
  ],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Certification RGE', name: 'Reconnu Garant de l\'Environnement' },
  ],
  knowsAbout: ['Démoussage toiture', 'Traitement hydrofuge', 'Couverture', 'Zinguerie', 'Étanchéité EPDM', 'Peinture toiture'],
  sameAs: [
    'https://www.google.com/maps/place/Reinhardt+Timoth%C3%A9e+R%C3%A9novation+Toiture-Couverture/@46.044944,6.4246654,17z/data=!3m1!1e3!4m6!3m5!1s0x2f687d4b5381194f:0x4bda54dbd36ba11f!8m2!3d46.044944!4d6.4246654!16s%2Fg%2F11yx_02np3',
  ],
  taxID: '938 199 213',
  legalName: 'Reinhardt Timothée Rénovation Toiture-Couverture',
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: BASE_URL,
  name: 'RT Toiture 74',
  description: 'Site officiel de RT Toiture 74 — Artisan couvreur en Haute-Savoie',
  publisher: { '@id': `${BASE_URL}/#organization` },
  inLanguage: 'fr-FR',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${BASE_URL}/services?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body>
        <Providers>{children}</Providers>
        {/* Compte les clics sur le numéro, l'e-mail et la demande de devis. Aucun cookie, aucune donnée personnelle. */}
        <script src="https://renk-relay.carlcarre69.workers.dev/t.js?c=c_1782654054062" defer />
      </body>
    </html>
  )
}
