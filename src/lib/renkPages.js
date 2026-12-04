import fs from 'fs'
import path from 'path'

// Pages écrites par Renk dans son gabarit : un fichier par page, src/renk/<métier>/<commune>.json
// ({ html, faqs, description }). Lu pendant la fabrication du site (pages statiques).
// Sans fichier, la page garde exactement le gabarit d'origine du site.
export function renkPage(metier, slug) {
  if (!/^[a-z0-9-]+$/.test(String(slug || ''))) return null
  const fichier = path.join(process.cwd(), 'src', 'renk', metier, slug + '.json')
  if (!fs.existsSync(fichier)) return null
  const page = JSON.parse(fs.readFileSync(fichier, 'utf8'))
  return page && typeof page.html === 'string' && page.html ? page : null
}
