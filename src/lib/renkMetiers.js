// Textes propres à chaque métier, par commune, écrits par Renk (proposés par le CRM, publiés après validation).
// Chaque champ remplace celui de COMMUNE_DATA pour ce métier seulement ; un champ absent garde le texte commun.
// Champs possibles : geo, climat, bati, expertise, expertiseZingueur, materiaux, processus, realisation, faqLocal.
// Exemple :
//   'annemasse': {
//     zingueur: { expertiseZingueur: '…', faqLocal: [{ q: '…', a: '…' }] },
//     demoussage: { expertise: '…' },
//   },
export const RENK_METIERS = {}
