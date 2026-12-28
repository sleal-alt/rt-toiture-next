export const COMPANY = {
  name: "Reinhardt Timothée Rénovation Toiture-Couverture",
  shortName: "RT Toiture 74",
  phone: "06 69 43 41 42",
  phoneTel: "tel:+33669434142",
  email: "maldinireinhardt74@gmail.com",
  address: "48 Route des Creusettes, 74330 Poisy",
  siret: "938 199 213",
  zone: "Haute-Savoie (74)",
  domain: "rt-toiture74.fr",
  siteUrl: "https://www.rt-toiture74.fr",
  whatsapp: "https://wa.me/33669434142",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2788.5!2d6.0594!3d45.8715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478b8f0b0a3c0001%3A0x0!2zNDXCsDUyJzE3LjQiTiA2wrAwMyczMy44IkU!5e0!3m2!1sfr!2sfr!4v1715000000000!5m2!1sfr!2sfr",
  googleBusiness: "https://share.google/9bjVg8JW1pUi7lBct",
  googleReview: "https://share.google/9bjVg8JW1pUi7lBct",
  // Note et nombre d'avis de la fiche Google : le seul endroit à changer pour tout le site (relevé le 28/12/2026).
  googleRating: 5,
  googleReviewCount: 23,
  guarantee: "10 ans",
  certification: "RGE",
};

const NOTE_GOOGLE = String(COMPANY.googleRating).replace(".", ",");
export const AVIS_GOOGLE = `${NOTE_GOOGLE}/5 · ${COMPANY.googleReviewCount}\u00a0avis`;

// Les textes déjà écrits citent la note et le nombre d'avis du jour où ils ont été rédigés : on affiche ceux d'aujourd'hui.
export const avisAJour = (texte) => String(texte || "").replace(
  /\b5(\/5| sur 5)([^.<]{0,60}?)\b\d+(\s)avis\b/g,
  (_, sur, entre, espace) => `${NOTE_GOOGLE}${sur}${entre}${COMPANY.googleReviewCount}${espace}avis`,
);

// Démoussage : une seule page principale, /demoussage-toiture (Renk, 28/12/2026). Avant, deux pages traitaient le même
// sujet et se faisaient concurrence. L'ancienne adresse /services/demoussage-nettoyage-toiture y renvoie.
export const lienService = (slug) => slug === "demoussage-nettoyage-toiture" ? "/demoussage-toiture" : `/services/${slug}`;

export const SERVICES = [
  {
    slug: "demoussage-nettoyage-toiture",
    title: "Démoussage et Nettoyage Toiture",
    shortTitle: "Démoussage & Nettoyage",
    icon: "Droplets",
    description: "Nettoyage professionnel de votre toiture en Haute-Savoie. Élimination mousse, lichens et salissures.",
    metaTitle: "Démoussage Toiture Haute-Savoie 74 — Artisan RGE",
    metaDescription: "Démoussage et nettoyage de toiture en Haute-Savoie (74). Élimination mousse, lichens, algues. Traitement préventif inclus. Artisan certifié RGE. ☎ Devis gratuit 24h.",
  },
  {
    slug: "traitement-fongicide-toiture",
    title: "Traitement Fongicide Toiture",
    shortTitle: "Traitement Fongicide",
    icon: "Shield",
    description: "Protection durable contre mousses et champignons. Traitement fongicide professionnel en Haute-Savoie.",
    metaTitle: "Traitement Fongicide Toiture Haute-Savoie — Anti-Mousse & Lichens",
    metaDescription: "Traitement fongicide professionnel en Haute-Savoie. Protection durable anti-mousses et champignons pour toiture tuiles, ardoises. Artisan RGE. Devis gratuit 06 69 43 41 42.",
  },
  {
    slug: "traitement-hydrofuge-toiture",
    title: "Traitement Hydrofuge Toiture",
    shortTitle: "Traitement Hydrofuge",
    icon: "ShieldCheck",
    description: "Imperméabilisation de votre toiture avec garantie 10 ans. Protection hydrofuge haute performance.",
    metaTitle: "Traitement Hydrofuge Toiture Garanti 10 ans — Haute-Savoie",
    metaDescription: "Imperméabilisation toiture en Haute-Savoie. Traitement hydrofuge garanti 10 ans, protège contre gel, pluie et neige alpine. Artisan RGE certifié. ☎ 06 69 43 41 42.",
  },
  {
    slug: "revetement-hydrofuge-teinte",
    title: "Revêtement Hydrofuge Teinté Toiture",
    shortTitle: "Hydrofuge Teinté",
    icon: "Paintbrush",
    description: "Redonnez couleur et protection à votre toiture avec notre revêtement hydrofuge teinté professionnel.",
    metaTitle: "Revêtement Hydrofuge Teinté Toiture 74 — Couleur & Protection",
    metaDescription: "Revêtement hydrofuge teinté pour toiture en Haute-Savoie. Rénovation esthétique + protection imperméable. Large choix de teintes. Artisan RGE. Devis gratuit sous 24h.",
  },
  {
    slug: "peinture-toiture",
    title: "Peinture Toiture",
    shortTitle: "Peinture Toiture",
    icon: "PaintBucket",
    description: "Rénovation esthétique de votre toiture par peinture professionnelle en Haute-Savoie.",
    metaTitle: "Peinture Toiture Haute-Savoie (74) — Artisan Couvreur",
    metaDescription: "Peinture toiture professionnelle en Haute-Savoie. Rénovation esthétique, protection longue durée, large gamme de couleurs. Artisan RGE. ☎ Devis gratuit 06 69 43 41 42.",
  },
  {
    slug: "couverture-toiture",
    title: "Couverture Toiture",
    shortTitle: "Couverture",
    icon: "Home",
    description: "Pose, réparation et réfection complète de couverture en Haute-Savoie par artisan certifié.",
    metaTitle: "Couverture Toiture Haute-Savoie — Pose, Réparation, Réfection",
    metaDescription: "Artisan couvreur en Haute-Savoie (74). Pose et réfection complète de couverture tuiles, ardoises, zinc. Certifié RGE, garantie décennale. ☎ Devis gratuit 06 69 43 41 42.",
  },
  {
    slug: "etancheite-toit-terrasse-epdm",
    title: "Étanchéité Toit Terrasse EPDM Retridex",
    shortTitle: "Étanchéité EPDM",
    icon: "Layers",
    description: "Étanchéité professionnelle de toit terrasse avec système EPDM Retridex. Solution durable et performante.",
    metaTitle: "Étanchéité Toit Terrasse EPDM Haute-Savoie — Retridex",
    metaDescription: "Étanchéité toit terrasse EPDM Retridex en Haute-Savoie. Solution imperméable durable, garantie 20 ans. Artisan certifié RGE. Devis gratuit sous 24h. ☎ 06 69 43 41 42.",
  },
  {
    slug: "zinguerie",
    title: "Zinguerie",
    shortTitle: "Zinguerie",
    icon: "Wrench",
    description: "Travaux de zinguerie : gouttières, chéneaux, descentes EP, habillage de toit en Haute-Savoie.",
    metaTitle: "Zinguerie Haute-Savoie — Gouttières, Chéneaux, Descentes EP",
    metaDescription: "Zinguerie professionnelle en Haute-Savoie (74). Pose et réparation gouttières, chéneaux, descentes EP, habillage zinc. Artisan RGE. ☎ Devis gratuit 06 69 43 41 42.",
  },
];

export const COMMUNES = [
  { slug: "vetraz-monthoux", name: "Vétraz-Monthoux", code: "74100", nearby: ["Annemasse", "Bonne", "Cranves-Sales"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "annemasse", name: "Annemasse", code: "74100", nearby: ["Vétraz-Monthoux", "Ambilly", "Gaillard"] },
  { slug: "bonne", name: "Bonne", code: "74380", nearby: ["Annemasse", "Vétraz-Monthoux", "Fillinges"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "sciez", name: "Sciez", code: "74140", nearby: ["Douvaine", "Chens-sur-Léman", "Excenevex"] },
  { slug: "collonges-sous-saleve", name: "Collonges-sous-Salève", code: "74160", nearby: ["Saint-Julien-en-Genevois", "Bossey", "Archamps"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "chamonix-mont-blanc", name: "Chamonix-Mont-Blanc", code: "74400", nearby: ["Les Houches", "Vallorcine", "Servoz"] },
  { slug: "bonneville", name: "Bonneville", code: "74130", nearby: ["Ayze", "Vougy", "Marignier"] },
  { slug: "cluses", name: "Cluses", code: "74300", nearby: ["Scionzier", "Thyez", "Marnaz"] },
  { slug: "saint-julien-en-genevois", name: "Saint-Julien-en-Genevois", code: "74160", nearby: ["Collonges-sous-Salève", "Neydens", "Viry"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "douvaine", name: "Douvaine", code: "74140", nearby: ["Sciez", "Chens-sur-Léman", "Veigy-Foncenex"] },
  { slug: "bons-en-chablais", name: "Bons-en-Chablais", code: "74890", nearby: ["Douvaine", "Sciez", "Loisin"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "saint-cergues", name: "Saint-Cergues", code: "74140", nearby: ["Annemasse", "Machilly", "Juvigny"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "veigy-foncenex", name: "Veigy-Foncenex", code: "74140", nearby: ["Douvaine", "Bons-en-Chablais", "Chens-sur-Léman"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "annecy", name: "Annecy", code: "74000", nearby: ["Seynod", "Cran-Gevrier", "Meythet", "Poisy"] },
  { slug: "veyrier-du-lac", name: "Veyrier-du-Lac", code: "74290", nearby: ["Annecy", "Menthon-Saint-Bernard", "Talloires"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "menthon-saint-bernard", name: "Menthon-Saint-Bernard", code: "74290", nearby: ["Veyrier-du-Lac", "Talloires", "Alex"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "talloires", name: "Talloires", code: "74290", nearby: ["Menthon-Saint-Bernard", "Doussard", "Angon"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "bossey", name: "Bossey", code: "74160", nearby: ["Collonges-sous-Salève", "Saint-Julien-en-Genevois", "Archamps"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "megeve", name: "Megève", code: "74120", nearby: ["Combloux", "Demi-Quartier", "Saint-Gervais"] },
  { slug: "sallanches", name: "Sallanches", code: "74700", nearby: ["Passy", "Domancy", "Cordon"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "la-roche-sur-foron", name: "La Roche-sur-Foron", code: "74800", nearby: ["Amancy", "Saint-Pierre-en-Faucigny", "Cornier"] },
  { slug: "reignier-esery", name: "Reignier-Ésery", code: "74930", nearby: ["Scientrier", "Pers-Jussy", "Monnetier-Mornex"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "viuz-en-sallaz", name: "Viuz-en-Sallaz", code: "74250", nearby: ["Peillonnex", "Saint-Jean-de-Tholome", "Bogève"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "chens-sur-leman", name: "Chens-sur-Léman", code: "74140", nearby: ["Douvaine", "Sciez", "Veigy-Foncenex"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "yvoire", name: "Yvoire", code: "74140", nearby: ["Excenevex", "Sciez", "Nernier"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "messery", name: "Messery", code: "74140", nearby: ["Yvoire", "Nernier", "Chens-sur-Léman"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "poisy", name: "Poisy", code: "74330", nearby: ["Annecy", "Épagny-Metz-Tessy", "Pringy"] },
  { slug: "epagny-metz-tessy", name: "Épagny-Metz-Tessy", code: "74330", nearby: ["Poisy", "Annecy", "Cran-Gevrier"], metiers: ["couvreur", "zingueur", "demoussage"] },
  { slug: "rumilly", name: "Rumilly", code: "74150", nearby: ["Sales","Moye","Massingy"], metiers: ["couvreur"] },
];

// Métiers publiés par commune (Renk) : sans « metiers », la commune a ses 4 pages.
export const communesDe = (metier) => COMMUNES.filter((c) => !c.metiers || c.metiers.includes(metier));

export const TESTIMONIALS = [
  { name: "Marie L.", location: "Annecy", rating: 5, text: "Travail impeccable sur notre toiture. Timothée est ponctuel, professionnel et le résultat est parfait. Notre toit a retrouvé sa jeunesse ! Je recommande vivement.", service: "Démoussage et traitement hydrofuge" },
  { name: "Pierre D.", location: "Bonneville", rating: 5, text: "Intervention rapide suite à une fuite après les fortes pluies. Réparation efficace et durable. Un artisan de confiance qui connaît son métier.", service: "Réparation toiture" },
  { name: "Sophie M.", location: "Annemasse", rating: 5, text: "Excellent rapport qualité-prix pour le nettoyage complet de notre toiture. Le traitement hydrofuge garanti 10 ans nous rassure pour l'avenir.", service: "Nettoyage + hydrofuge" },
  { name: "Jean-Marc R.", location: "Chamonix", rating: 5, text: "En montagne, il faut un couvreur qui comprend les contraintes climatiques. Timothée a su adapter ses solutions à notre altitude. Résultat parfait.", service: "Couverture complète" },
  { name: "Isabelle C.", location: "Megève", rating: 5, text: "Rénovation complète de notre toiture de chalet. Un travail soigné, dans les délais et conforme au devis. Nous sommes ravis du résultat.", service: "Rénovation toiture chalet" },
  { name: "François B.", location: "Cluses", rating: 5, text: "Pose d'étanchéité EPDM sur notre toit terrasse. Intervention propre et professionnelle. Plus aucune infiltration depuis les travaux.", service: "Étanchéité EPDM" },
  { name: "Christine G.", location: "Sallanches", rating: 5, text: "La zinguerie a été entièrement refaite avec goût. Les gouttières et descentes sont parfaitement intégrées. Artisan très compétent.", service: "Zinguerie complète" },
  { name: "Alain P.", location: "Saint-Julien-en-Genevois", rating: 5, text: "Devis clair, travail rapide et résultat au-delà de nos attentes. Le traitement fongicide a totalement transformé l'aspect de notre toit.", service: "Traitement fongicide" },
];

export const BLOG_IDEAS = [
  { title: "Quel prix pour refaire une toiture en Haute-Savoie ?", slug: "prix-refaire-toiture-haute-savoie" },
  { title: "Comment détecter une fuite de toiture ?", slug: "detecter-fuite-toiture" },
  { title: "Quand nettoyer sa toiture en montagne ?", slug: "quand-nettoyer-toiture-montagne" },
  { title: "Quelle toiture résiste le mieux à la neige ?", slug: "toiture-resistante-neige" },
  { title: "Isolation toiture : aides disponibles en Haute-Savoie", slug: "aides-isolation-toiture-haute-savoie" },
  { title: "Combien coûte un démoussage de toiture en 2025 ?", slug: "cout-demoussage-toiture-2025" },
  { title: "Traitement hydrofuge : pourquoi c'est indispensable ?", slug: "traitement-hydrofuge-indispensable" },
  { title: "EPDM vs membrane bitumineuse : comparatif étanchéité", slug: "epdm-vs-membrane-bitumineuse" },
  { title: "Les 5 signes qu'il faut rénover votre toiture", slug: "signes-renover-toiture" },
  { title: "Comment choisir son couvreur en Haute-Savoie ?", slug: "choisir-couvreur-haute-savoie" },
  { title: "Toiture et grêle : comment protéger votre maison ?", slug: "toiture-grele-protection" },
  { title: "Entretien toiture en montagne : le guide complet", slug: "entretien-toiture-montagne-guide" },
  { title: "Gouttières bouchées : que faire ?", slug: "gouttieres-bouchees-solution" },
  { title: "Certification RGE : pourquoi c'est important ?", slug: "certification-rge-importance" },
  { title: "Quelle est la durée de vie d'une toiture en tuiles ?", slug: "duree-vie-toiture-tuiles" },
  { title: "Toiture plate ou en pente : avantages et inconvénients", slug: "toiture-plate-vs-pente" },
  { title: "Les mousses sur le toit sont-elles dangereuses ?", slug: "mousses-toit-dangereuses" },
  { title: "Rénovation énergétique : par où commencer ?", slug: "renovation-energetique-commencer" },
  { title: "Couverture en ardoise : prix et avantages", slug: "couverture-ardoise-prix-avantages" },
  { title: "Comment préparer sa toiture pour l'hiver en montagne ?", slug: "preparer-toiture-hiver-montagne" },
  { title: "Bardeau bitumé : bonne solution pour la Haute-Savoie ?", slug: "bardeau-bitume-haute-savoie" },
  { title: "Toiture végétalisée en montagne : est-ce possible ?", slug: "toiture-vegetalisee-montagne" },
  { title: "Condensation sous toiture : causes et solutions", slug: "condensation-sous-toiture" },
  { title: "Charpente traditionnelle vs fermette : comparatif", slug: "charpente-traditionnelle-vs-fermette" },
  { title: "Panneaux solaires sur toiture en Haute-Savoie", slug: "panneaux-solaires-toiture-haute-savoie" },
  { title: "Infiltration d'eau par le toit : urgence et solutions", slug: "infiltration-eau-toit-urgence" },
  { title: "Peinture toiture : quel produit choisir ?", slug: "peinture-toiture-produit-choisir" },
  { title: "Zinguerie : tout savoir sur les travaux de zinc", slug: "zinguerie-tout-savoir" },
  { title: "Isolation par l'extérieur de la toiture (sarking)", slug: "isolation-exterieur-toiture-sarking" },
  { title: "Démoussage toiture : méthode manuelle vs haute pression", slug: "demoussage-manuelle-vs-haute-pression" },
  { title: "Toiture et assurance : que couvre votre contrat ?", slug: "toiture-assurance-couverture" },
  { title: "Comment repérer un problème d'étanchéité ?", slug: "reperer-probleme-etancheite" },
  { title: "Amiante dans la toiture : que faire ?", slug: "amiante-toiture-que-faire" },
  { title: "Les meilleurs matériaux de couverture pour la montagne", slug: "meilleurs-materiaux-couverture-montagne" },
  { title: "Toiture en lauze : tradition savoyarde", slug: "toiture-lauze-tradition-savoyarde" },
  { title: "Chéneau ou gouttière : quelle différence ?", slug: "cheneau-vs-gouttiere-difference" },
  { title: "Réfection toiture copropriété : démarches et coûts", slug: "refection-toiture-copropriete" },
  { title: "Traitement anti-mousse professionnel : comment ça marche ?", slug: "traitement-anti-mousse-professionnel" },
  { title: "Toiture et permis de construire en Haute-Savoie", slug: "toiture-permis-construire-haute-savoie" },
  { title: "Ventilation de toiture : pourquoi c'est essentiel ?", slug: "ventilation-toiture-essentiel" },
  { title: "Réparation faîtage : prix et méthode", slug: "reparation-faitage-prix-methode" },
  { title: "Comment nettoyer des gouttières en zinc ?", slug: "nettoyer-gouttieres-zinc" },
  { title: "Toiture bac acier : avantages pour la montagne", slug: "toiture-bac-acier-montagne" },
  { title: "Réglementation thermique et toiture en 74", slug: "reglementation-thermique-toiture-74" },
  { title: "Toit terrasse accessible : réglementation et étanchéité", slug: "toit-terrasse-accessible-reglementation" },
  { title: "Le ravalement de façade est-il obligatoire en 74 ?", slug: "ravalement-facade-obligatoire-74" },
  { title: "Subventions MaPrimeRénov' pour la toiture", slug: "subventions-maprimenrenov-toiture" },
  { title: "Choisir la couleur de sa toiture en Haute-Savoie", slug: "couleur-toiture-haute-savoie" },
  { title: "Urgence toiture : que faire en cas de tempête ?", slug: "urgence-toiture-tempete" },
  { title: "Les erreurs à éviter lors d'une rénovation de toiture", slug: "erreurs-renovation-toiture" },
];

export const BLOG_THEMES = [
  {
    id: "entretien-nettoyage",
    label: "Entretien & Nettoyage",
    icon: "Droplets",
    color: "blue",
    description: "Conseils pour préserver et entretenir votre toiture au fil des saisons.",
    subthemes: [
      {
        label: "Démoussage & Traitement",
        articles: [
          { title: "Quand nettoyer sa toiture en montagne ?", slug: "quand-nettoyer-toiture-montagne" },
          { title: "Les mousses sur le toit sont-elles dangereuses ?", slug: "mousses-toit-dangereuses" },
          { title: "Démoussage toiture : méthode manuelle vs haute pression", slug: "demoussage-manuelle-vs-haute-pression" },
          { title: "Traitement anti-mousse professionnel : comment ça marche ?", slug: "traitement-anti-mousse-professionnel" },
          { title: "Traitement hydrofuge : pourquoi c'est indispensable ?", slug: "traitement-hydrofuge-indispensable" },
        ]
      },
      {
        label: "Zinguerie & Gouttières",
        articles: [
          { title: "Gouttières bouchées : que faire ?", slug: "gouttieres-bouchees-solution" },
          { title: "Chéneau ou gouttière : quelle différence ?", slug: "cheneau-vs-gouttiere-difference" },
          { title: "Comment nettoyer des gouttières en zinc ?", slug: "nettoyer-gouttieres-zinc" },
          { title: "Zinguerie : tout savoir sur les travaux de zinc", slug: "zinguerie-tout-savoir" },
        ]
      },
      {
        label: "Entretien saisonnier",
        articles: [
          { title: "Entretien toiture en montagne : le guide complet", slug: "entretien-toiture-montagne-guide" },
          { title: "Comment préparer sa toiture pour l'hiver en montagne ?", slug: "preparer-toiture-hiver-montagne" },
          { title: "Toiture et grêle : comment protéger votre maison ?", slug: "toiture-grele-protection" },
          { title: "Urgence toiture : que faire en cas de tempête ?", slug: "urgence-toiture-tempete" },
        ]
      }
    ]
  },
  {
    id: "renovation-reparation",
    label: "Rénovation & Réparation",
    icon: "Hammer",
    color: "orange",
    description: "Tout savoir sur la rénovation et la réparation de votre couverture.",
    subthemes: [
      {
        label: "Détecter & Diagnostiquer",
        articles: [
          { title: "Comment détecter une fuite de toiture ?", slug: "detecter-fuite-toiture" },
          { title: "Les 5 signes qu'il faut rénover votre toiture", slug: "signes-renover-toiture" },
          { title: "Condensation sous toiture : causes et solutions", slug: "condensation-sous-toiture" },
          { title: "Infiltration d'eau par le toit : urgence et solutions", slug: "infiltration-eau-toit-urgence" },
          { title: "Comment repérer un problème d'étanchéité ?", slug: "reperer-probleme-etancheite" },
        ]
      },
      {
        label: "Réparation & Travaux",
        articles: [
          { title: "Réparation faîtage : prix et méthode", slug: "reparation-faitage-prix-methode" },
          { title: "Peinture toiture : quel produit choisir ?", slug: "peinture-toiture-produit-choisir" },
          { title: "EPDM vs membrane bitumineuse : comparatif étanchéité", slug: "epdm-vs-membrane-bitumineuse" },
          { title: "Les erreurs à éviter lors d'une rénovation de toiture", slug: "erreurs-renovation-toiture" },
          { title: "Réfection toiture copropriété : démarches et coûts", slug: "refection-toiture-copropriete" },
        ]
      },
      {
        label: "Cas particuliers",
        articles: [
          { title: "Amiante dans la toiture : que faire ?", slug: "amiante-toiture-que-faire" },
          { title: "Toit terrasse accessible : réglementation et étanchéité", slug: "toit-terrasse-accessible-reglementation" },
          { title: "Toiture et assurance : que couvre votre contrat ?", slug: "toiture-assurance-couverture" },
        ]
      }
    ]
  },
  {
    id: "materiaux-types",
    label: "Matériaux & Types de Toiture",
    icon: "Layers",
    color: "slate",
    description: "Comparatifs et guides sur les différents matériaux et configurations.",
    subthemes: [
      {
        label: "Matériaux de couverture",
        articles: [
          { title: "Quelle toiture résiste le mieux à la neige ?", slug: "toiture-resistante-neige" },
          { title: "Quelle est la durée de vie d'une toiture en tuiles ?", slug: "duree-vie-toiture-tuiles" },
          { title: "Couverture en ardoise : prix et avantages", slug: "couverture-ardoise-prix-avantages" },
          { title: "Les meilleurs matériaux de couverture pour la montagne", slug: "meilleurs-materiaux-couverture-montagne" },
          { title: "Toiture en lauze : tradition savoyarde", slug: "toiture-lauze-tradition-savoyarde" },
          { title: "Bardeau bitumé : bonne solution pour la Haute-Savoie ?", slug: "bardeau-bitume-haute-savoie" },
          { title: "Toiture bac acier : avantages pour la montagne", slug: "toiture-bac-acier-montagne" },
        ]
      },
      {
        label: "Configurations & Structures",
        articles: [
          { title: "Toiture plate ou en pente : avantages et inconvénients", slug: "toiture-plate-vs-pente" },
          { title: "Charpente traditionnelle vs fermette : comparatif", slug: "charpente-traditionnelle-vs-fermette" },
          { title: "Ventilation de toiture : pourquoi c'est essentiel ?", slug: "ventilation-toiture-essentiel" },
          { title: "Choisir la couleur de sa toiture en Haute-Savoie", slug: "couleur-toiture-haute-savoie" },
          { title: "Toiture végétalisée en montagne : est-ce possible ?", slug: "toiture-vegetalisee-montagne" },
        ]
      }
    ]
  },
  {
    id: "isolation-energie",
    label: "Isolation & Énergie",
    icon: "Zap",
    color: "green",
    description: "Améliorer les performances énergétiques de votre habitat par la toiture.",
    subthemes: [
      {
        label: "Isolation toiture",
        articles: [
          { title: "Isolation toiture : aides disponibles en Haute-Savoie", slug: "aides-isolation-toiture-haute-savoie" },
          { title: "Isolation par l'extérieur de la toiture (sarking)", slug: "isolation-exterieur-toiture-sarking" },
          { title: "Rénovation énergétique : par où commencer ?", slug: "renovation-energetique-commencer" },
          { title: "Réglementation thermique et toiture en 74", slug: "reglementation-thermique-toiture-74" },
        ]
      },
      {
        label: "Aides & Financement",
        articles: [
          { title: "Subventions MaPrimeRénov' pour la toiture", slug: "subventions-maprimenrenov-toiture" },
          { title: "Panneaux solaires sur toiture en Haute-Savoie", slug: "panneaux-solaires-toiture-haute-savoie" },
          { title: "Certification RGE : pourquoi c'est important ?", slug: "certification-rge-importance" },
        ]
      }
    ]
  },
  {
    id: "conseils-pratiques",
    label: "Conseils Pratiques",
    icon: "Info",
    color: "purple",
    description: "Guides pratiques pour faire les bons choix et éviter les erreurs.",
    subthemes: [
      {
        label: "Choisir son artisan",
        articles: [
          { title: "Comment choisir son couvreur en Haute-Savoie ?", slug: "choisir-couvreur-haute-savoie" },
          { title: "Toiture et permis de construire en Haute-Savoie", slug: "toiture-permis-construire-haute-savoie" },
          { title: "Le ravalement de façade est-il obligatoire en 74 ?", slug: "ravalement-facade-obligatoire-74" },
        ]
      },
      {
        label: "Guides & Comparatifs",
        articles: [
          { title: "Quel prix pour refaire une toiture en Haute-Savoie ?", slug: "prix-refaire-toiture-haute-savoie" },
          { title: "Combien coûte un démoussage de toiture en 2025 ?", slug: "cout-demoussage-toiture-2025" },
        ]
      }
    ]
  },
];