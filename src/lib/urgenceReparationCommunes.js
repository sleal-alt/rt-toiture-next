// Communes couvertes par les silos /urgence-toiture/ et /reparation-toiture/.
// Choisies d'après les impressions Search Console des pages /couvreur/ (août-nov. 2026).
// Leurs textes sont dans urgenceData.js, reparationData.js et urgenceReparationExtra.js.
// Publication en deux vagues pour ne pas ajouter toutes les pages d'un coup :
// vague 1 en ligne le 07/12/2026, vague 2 à ajouter à la liste une semaine plus tard.
const VAGUE_1 = ['bons-en-chablais', 'douvaine', 'sciez', 'annemasse', 'poisy']
export const VAGUE_2 = ['saint-julien-en-genevois', 'veigy-foncenex', 'la-roche-sur-foron', 'cluses', 'bonneville']

export const URGENCE_REPARATION_SLUGS = [...VAGUE_1]

export const hasUrgenceReparation = slug => URGENCE_REPARATION_SLUGS.includes(slug)
