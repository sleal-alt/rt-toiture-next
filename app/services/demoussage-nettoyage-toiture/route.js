// Ancienne adresse de la page démoussage : renvoi permanent vers la page unique (Renk, 28/12/2026).
export const dynamic = 'force-static'

export function GET() {
  return new Response(null, { status: 308, headers: { Location: '/demoussage-toiture' } })
}
