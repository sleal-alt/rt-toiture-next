// Renvoi définitif vers la page démoussage de la commune (Renk, 24/12/2026).
export const dynamic = 'force-dynamic'

export function GET() {
  return new Response(null, { status: 308, headers: { Location: 'https://www.rt-toiture74.fr/demoussage-toiture/saint-julien-en-genevois' } })
}
