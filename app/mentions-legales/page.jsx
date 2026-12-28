import MentionsLegales from '@/views/MentionsLegales'

export const metadata = {
  title: 'Mentions Légales',
  description: 'Mentions légales du site rt-toiture74.fr — Reinhardt Timothée Rénovation Toiture-Couverture, SIRET 938 199 213.',
  alternates: { canonical: 'https://www.rt-toiture74.fr/mentions-legales' },
  robots: { index: false, follow: false },
}

export default function MentionsLegalesPage() { return <MentionsLegales /> }
