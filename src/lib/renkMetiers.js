// Textes propres à chaque métier, par commune, écrits par Renk (proposés par le CRM, publiés après validation).
// Chaque champ remplace celui de COMMUNE_DATA pour ce métier seulement ; un champ absent garde le texte commun.
// Champs possibles : geo, climat, bati, expertise, expertiseZingueur, materiaux, processus, realisation, faqLocal.
export const RENK_METIERS = {
  "annemasse": {
    "couvreur": {
      "geo": "Deuxième ville de Haute-Savoie avec 35 000 habitants, Annemasse forme avec Genève une agglomération de plus de 200 000 personnes. Pour un couvreur, cela veut dire un parc dense où se côtoient toitures-terrasses d'immeubles et couvertures en tuiles des pavillons.",
      "climat": "À Annemasse, la cuvette lémanique entretient une forte humidité de novembre à mars, avec des hivers brumeux et des pluies abondantes toute l'année. La neige reste rare. En revanche, les cycles gel-dégel, même modérés en ville, usent peu à peu les matériaux de couverture poreux, à commencer par les tuiles.",
      "bati": "Le bâti d'Annemasse alterne deux familles. Au centre-ville, les immeubles collectifs sont souvent coiffés de toitures-terrasses des années 60–70. À Romagny, Livron ou Château-Rouge, les pavillons sont couverts de tuiles. S'y ajoutent des résidences récentes liées à l'essor frontalier.",
      "expertise": "Sur Annemasse, nos chantiers de couverture concernent toutes les typologies de la ville. Sur les immeubles collectifs du centre-ville comme de Romagny, nous reprenons des toitures-terrasses dont l'étanchéité bicouche est dégradée. Selon l'état du support, nous refaisons entièrement la membrane ou posons un EPDM Retridex collé à froid. Sur les pavillons, le désordre le plus fréquent touche les tuiles mécaniques en béton : leur surface granulée s'use sous l'effet de l'humidité et des polluants liés à la densité urbaine, et la tuile perd peu à peu sa protection. Nous évaluons alors s'il suffit de remplacer des éléments ponctuels ou s'il faut envisager une réfection. Travailler en ville impose aussi une organisation rigoureuse : balisage de la voirie, accès par nacelle ou échafaudage, échanges avec les syndics de copropriété. Chaque devis établi à Annemasse comprend un plan d'accès au chantier et un planning précis, afin de limiter la gêne pour le voisinage. Enfin, notre qualification RGE vous permet de bénéficier des aides de l'État pour un projet d'isolation ou de rénovation thermique de toiture.",
      "materiaux": "À Annemasse, nous posons de l'étanchéité EPDM ou bitumineuse sur les toitures-terrasses, des tuiles béton ou terre cuite sur les pavillons et du bac acier galvanisé pour les garages et extensions. En rénovation, nous conseillons la terre cuite naturelle, qui vieillit mieux en milieu urbain pollué.",
      "processus": "Chaque chantier de couverture à Annemasse commence par une inspection depuis le sol, complétée si besoin par une montée en toiture sous harnais. Le rapport de diagnostic localise précisément les zones à reprendre. Les copropriétés reçoivent un dossier complet pour l'AG : devis, planning et attestations d'assurance.",
      "realisation": "Derniers chantiers de couverture à Annemasse : réfection complète en EPDM de l'étanchéité d'un immeuble de 6 logements à Livron, intervention en urgence sur une fuite après orage dans une résidence de Romagny, et reprise de solins sur une maison de ville du centre-bourg.",
      "faqLocal": [
        {
          "q": "Mes tuiles béton s'usent en surface : faut-il refaire toute la toiture de mon pavillon à Annemasse ?",
          "a": "Pas forcément. L'érosion de la surface granulée des tuiles mécaniques béton est fréquente sur les pavillons d'Annemasse, sous l'effet de l'humidité et de la pollution urbaine. Notre diagnostic indique si un remplacement partiel suffit ou si une réfection est plus raisonnable. En cas de rénovation, nous recommandons la tuile en terre cuite naturelle."
        },
        {
          "q": "Pouvez-vous refaire la toiture-terrasse de notre copropriété à Annemasse ?",
          "a": "Oui. Nous intervenons sur les toitures-terrasses des immeubles collectifs, soit par réfection complète de la membrane, soit par une reprise en EPDM Retridex collé à froid. Le syndic reçoit un dossier prêt pour l'assemblée générale : devis, planning et attestations d'assurance décennale."
        },
        {
          "q": "Facturez-vous le déplacement pour une fuite de toiture à Annemasse ?",
          "a": "Non, aucun frais de déplacement n'est appliqué sur Annemasse, du centre-ville à Perrier, Romagny, Livron, Les Voirons ou Château-Rouge. Nous intervenons en semaine et le samedi matin, y compris pour une fuite survenue après un orage."
        }
      ]
    },
    "zingueur": {
      "geo": "Avec 35 000 habitants, Annemasse est la deuxième ville de Haute-Savoie et le pôle économique du Genevois français. Ses immeubles et pavillons, dont une partie borde des voiries passantes, totalisent de longs linéaires de gouttières, chéneaux et descentes à entretenir.",
      "climat": "À Annemasse, la zinguerie est sollicitée toute l'année. Les pluies sont abondantes en toute saison et l'hygrométrie reste élevée de novembre à mars dans la cuvette lémanique. Les étés chauds et secs font travailler les métaux. La neige étant rare, l'évacuation des eaux pluviales devient l'enjeu principal.",
      "bati": "À Annemasse, les immeubles collectifs des années 60–70 associent toitures-terrasses, noues de collecte et gouttières de grande longueur. Les maisons de ville du centre-bourg et les pavillons de Romagny, Livron ou Château-Rouge demandent surtout des solins et des descentes bien exécutés.",
      "expertiseZingueur": "À Annemasse, la pollution atmosphérique liée à la densité urbaine accélère la corrosion des métaux. En bordure de voies passantes, les dépôts acides attaquent la surface des gouttières en zinc ou en aluminium. Nous posons donc uniquement du zinc titane (alliage Ti-Zn selon EN 988), plus résistant à la corrosion que le zinc standard dans ce contexte. Sur les bâtiments collectifs, dont les gouttières atteignent souvent 40 à 80 mètres linéaires, nous prévoyons des profils à joint debout et une dilatation tous les 8 mètres pour éviter les déformations thermiques. Sur toiture-terrasse, nous contrôlons et reprenons systématiquement les noues de collecte des eaux pluviales, un point critique trop souvent négligé.",
      "processus": "Pour la zinguerie à Annemasse, nous examinons d'abord gouttières, descentes et solins depuis le sol, puis en toiture sous harnais si nécessaire. Le diagnostic précise les éléments à reprendre ou à remplacer. En copropriété, nous fournissons pour l'assemblée générale le devis, le planning et les attestations d'assurance.",
      "realisation": "Zinguerie récente à Annemasse : remplacement des gouttières en zinc et reprise des solins sur une maison de ville du centre-bourg, puis vérification et reprise des noues de collecte lors de la réfection d'étanchéité d'un immeuble de 6 logements à Livron. Le zinc posé est du zinc titane, comme sur tous nos chantiers de la commune."
    },
    "demoussage": {
      "geo": "Annemasse, deuxième ville de Haute-Savoie avec 35 000 habitants, appartient à une agglomération franco-genevoise de plus de 200 000 personnes. Sa densité expose les toits aux polluants urbains. Ceux-ci s'ajoutent à l'humidité ambiante et favorisent mousses, lichens et salissures.",
      "climat": "De novembre à mars, la cuvette lémanique maintient autour d'Annemasse une hygrométrie élevée et des brumes fréquentes. Les toitures sèchent mal, ce qui profite aux mousses et aux lichens. Les pluies abondantes toute l'année entretiennent cette humidité, et le gel-dégel aggrave les dégâts sur les tuiles poreuses.",
      "bati": "À Annemasse, le démoussage concerne d'abord les pavillons de Romagny, Livron ou Château-Rouge, couverts de tuiles béton à surface granulée ou de terre cuite. Les toitures-terrasses des immeubles des années 60–70 peuvent, elles aussi, accumuler dépôts et mousses.",
      "expertise": "À Annemasse, les toitures que nous nettoyons présentent souvent le même profil : des tuiles mécaniques béton dont la surface granulée, déjà usée par l'humidité et les polluants urbains, offre une bonne accroche aux mousses et aux lichens. Ces végétaux retiennent l'eau contre la tuile et accélèrent son érosion, surtout pendant les mois humides de la cuvette lémanique. Notre démoussage commence par un retrait adapté à l'état de la couverture, suivi d'un traitement fongicide qui agit sur les spores. Sur une tuile béton fragilisée, nous évitons toute méthode trop agressive qui arracherait le granulat restant. Si le diagnostic révèle des tuiles cassées ou poreuses, nous vous le signalons avant d'intervenir. Après le nettoyage, un traitement hydrofuge, garanti 10 ans, peut compléter la protection. En milieu urbain dense, nous organisons aussi l'accès : balisage de voirie, nacelle ou échafaudage selon la configuration, coordination avec le syndic pour les copropriétés. Le devis précise le plan d'accès et le planning, afin de limiter les nuisances pour les riverains.",
      "processus": "Avant tout démoussage à Annemasse, nous observons la toiture depuis le sol, puis de près sous harnais si besoin, pour juger de l'état des tuiles sous les mousses. Le rapport indique les zones à traiter et les éventuelles réparations. Les copropriétés reçoivent le devis, le planning et les attestations d'assurance.",
      "realisation": "À Annemasse, un traitement hydrofuge s'applique toujours sur une couverture propre : c'était le cas du pavillon des années 90 que nous avons traité récemment à Château-Rouge. Nous intervenons aussi à Romagny, à Livron et au centre-ville, où les tuiles béton des pavillons accumulent mousses et lichens.",
      "faqLocal": [
        {
          "q": "Pourquoi ma toiture se couvre-t-elle si vite de mousse à Annemasse ?",
          "a": "L'hygrométrie reste élevée de novembre à mars dans la cuvette lémanique, et les pluies sont abondantes toute l'année : les toits sèchent lentement. De plus, les tuiles béton à surface granulée, fréquentes sur les pavillons d'Annemasse, offrent une bonne accroche aux mousses et aux lichens."
        },
        {
          "q": "Le démoussage risque-t-il d'abîmer les tuiles béton anciennes de ma maison à Annemasse ?",
          "a": "Une méthode inadaptée peut arracher le granulat d'une tuile déjà usée. Nous adaptons donc le nettoyage à l'état réel de la couverture, constaté lors du diagnostic, puis appliquons un traitement fongicide. Si certaines tuiles sont trop dégradées, nous vous le signalons avant les travaux."
        },
        {
          "q": "Faut-il compléter le démoussage par un traitement hydrofuge à Annemasse ?",
          "a": "Ce n'est pas obligatoire, mais c'est souvent pertinent sur des tuiles poreuses exposées à l'humidité de l'agglomération. Appliqué sur une toiture propre, notre traitement hydrofuge est garanti 10 ans. Aucun frais de déplacement n'est facturé sur Annemasse."
        }
      ]
    },
    "hydrofuge": {
      "geo": "Annemasse compte 35 000 habitants et forme avec Genève une agglomération transfrontalière de plus de 200 000 personnes. Dans ce secteur dense du Genevois français, de nombreux pavillons conservent des tuiles poreuses, qu'un hydrofuge protège de l'absorption d'eau.",
      "climat": "À Annemasse, une tuile poreuse reste chargée d'eau une bonne partie de l'hiver. L'hygrométrie de la cuvette lémanique demeure élevée de novembre à mars, et les pluies tombent toute l'année. Lors des cycles gel-dégel, même modérés, l'eau absorbée fragilise le matériau de l'intérieur.",
      "bati": "Sur les pavillons d'Annemasse, à Romagny, Livron ou Château-Rouge, les tuiles mécaniques béton voient leur surface granulée s'éroder et absorber davantage d'eau. L'hydrofuge imperméabilise ce type de couverture, comme la terre cuite, avec une garantie de 10 ans."
    }
  }
}
