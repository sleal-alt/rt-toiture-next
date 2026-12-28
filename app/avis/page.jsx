import Avis from '@/views/Avis'
import { AVIS_GOOGLE } from '@/lib/siteData'

export const metadata = {
  title: 'Avis Clients — Couvreur Haute-Savoie 74',
  description: `Découvrez les avis de nos clients en Haute-Savoie. Note Google : ${AVIS_GOOGLE}. RT Toiture 74, votre couvreur artisan de confiance. ☎ 06 69 43 41 42.`,
  alternates: { canonical: 'https://www.rt-toiture74.fr/avis' },
  openGraph: { url: 'https://www.rt-toiture74.fr/avis' },
}

export default function AvisPage() { return <Avis /> }
