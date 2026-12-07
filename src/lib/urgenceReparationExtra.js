// Compléments par commune des silos urgence et réparation : saison, secteur, points contrôlés, FAQ supplémentaire.
// Mêmes règles que urgenceData.js et reparationData.js.
export const URGENCE_EXTRA = {
  'bons-en-chablais': {
    saison: "À Bons-en-Chablais, les appels d'urgence se concentrent sur deux périodes. En automne et en hiver, les coups de bise et les tempêtes d'ouest arrachent tuiles de rive et faîtières, et la neige suivie de pluie surcharge les gouttières. En été, les orages qui se forment sur les reliefs du Chablais apportent rafales et parfois grêle. Après un gros épisode, faites le tour de la maison : une tuile au sol ou une faîtière décalée se repère souvent depuis le jardin.",
    secteur: "Nous intervenons dans tout Bons-en-Chablais, centre et hameaux du plateau, ainsi que dans les communes voisines du Bas-Chablais comme Douvaine, Sciez et Loisin. Nos pages couvreur et réparation de toiture à Bons-en-Chablais détaillent nos autres services dans la commune.",
    faq: { q: "Que faire si une tuile est tombée mais qu'il n'y a pas de fuite ?", a: "Appelez-nous quand même. Le manque laisse le support à nu : la prochaine pluie passera directement sur les liteaux. Une tuile se remplace vite, alors qu'un liteau mouillé finit par pourrir." },
  },
  'douvaine': {
    saison: "À Douvaine, les longues pluies d'automne révèlent les solins fatigués et les tuiles poreuses : la fuite apparaît souvent après plusieurs jours de pluie, pas au premier orage. En été, les orages de grêle sont la première cause d'urgence. En hiver, le lac limite le gel, mais les épisodes de neige lourde restent possibles et chargent les gouttières des maisons basses.",
    secteur: "Nous intervenons dans tout Douvaine et dans les communes voisines du Bas-Chablais : Sciez, Chens-sur-Léman, Veigy-Foncenex et Bons-en-Chablais. Pour une réparation planifiée ou un entretien, consultez aussi nos pages couvreur et réparation de toiture à Douvaine.",
    faq: { q: "Une fuite qui apparaît seulement après plusieurs jours de pluie est-elle urgente ?", a: "Oui. C'est souvent le signe d'un solin ou d'une tuile poreuse qui laisse passer l'eau lentement. L'isolant se gorge d'eau sans que l'on s'en rende compte. Mieux vaut intervenir avant que le plafond ne s'abîme." },
  },
  'sciez': {
    saison: "À Sciez, les tempêtes d'automne et d'hiver soufflent fort sur le lac et frappent d'abord les maisons du rivage. Les orages d'été, souvent rapides, apportent des pluies très intenses que les gouttières n'arrivent pas toujours à évacuer, surtout quand elles sont encombrées de mousses. Après chaque tempête, un coup d'œil aux rives et au faîtage depuis le jardin permet de repérer les dégâts tôt.",
    secteur: "Nous intervenons dans tout Sciez, des rives du Léman aux hameaux sur les hauteurs, et dans les communes voisines : Douvaine, Chens-sur-Léman, Excenevex et Yvoire. Nos pages couvreur et réparation de toiture à Sciez présentent nos autres prestations.",
    faq: { q: "Faut-il prévenir son assurance avant votre intervention ?", a: "Prévenez-la dès que possible, mais n'attendez pas son accord pour protéger la maison : le bâchage est une mesure conservatoire. Gardez les photos et nos documents pour la déclaration." },
  },
  'annemasse': {
    saison: "À Annemasse, les orages d'été sont la première cause d'urgence : en quelques minutes, ils saturent les évacuations et font déborder les chéneaux. À l'automne, les feuilles bouchent gouttières et naissances de terrasse, et les pluies longues révèlent les étanchéités fatiguées. En hiver, la neige reste rare en ville, mais le gel fragilise les membranes anciennes.",
    secteur: "Nous intervenons dans tous les quartiers d'Annemasse et dans l'agglomération : Vétraz-Monthoux, Ambilly, Gaillard, Bonne et Saint-Cergues. Pour une réfection de terrasse ou une réparation planifiée, consultez nos pages couvreur et réparation de toiture à Annemasse.",
    faq: { q: "Une cloque sur l'étanchéité de ma terrasse est-elle une urgence ?", a: "Une cloque intacte ne l'est pas encore, mais elle peut se percer. Si l'eau passe déjà au plafond, appelez-nous : nous réalisons une réparation provisoire et vous proposons une reprise durable." },
  },
  'poisy': {
    saison: "À Poisy, les urgences arrivent surtout en hiver, quand la neige pèse sur les toits et que les redoux provoquent des remontées d'eau sous les tuiles. Au printemps et en été, les orages qui se forment sur les massifs autour d'Annecy apportent rafales et grêle. En automne, les coups de vent arrachent les tuiles les plus fragiles des vieilles toitures.",
    secteur: "Depuis notre base de Poisy, nous intervenons dans toute la commune et dans les communes voisines : Épagny-Metz-Tessy, Annecy, Pringy et l'ensemble du bassin annécien. Nos pages couvreur et réparation de toiture à Poisy présentent nos autres services.",
    faq: { q: "Intervenez-vous aussi à Annecy et Épagny-Metz-Tessy ?", a: "Oui. Ces communes sont toutes proches de notre base de Poisy, et nous y intervenons dans les mêmes délais." },
  },
  'saint-julien-en-genevois': {
    saison: "À Saint-Julien-en-Genevois, la saison des orages, du printemps à la fin de l'été, concentre la plupart des urgences : grêle, rafales et pluies intenses. En automne, les tempêtes d'ouest arrachent faîtières et éléments de zinguerie. En hiver, les épisodes de neige suivis de pluie chargent les gouttières et révèlent les ardoises fatiguées.",
    secteur: "Nous intervenons dans tout Saint-Julien-en-Genevois et dans les communes voisines du Genevois : Collonges-sous-Salève, Bossey, Neydens et Viry. Nos pages couvreur et réparation de toiture à Saint-Julien détaillent nos prestations dans la commune.",
    faq: { q: "Après un orage, beaucoup de voisins appellent en même temps : comment êtes-vous organisés ?", a: "Nous traitons les demandes par ordre d'urgence : fuite active et risque de chute d'éléments en premier. Au téléphone, nous vous indiquons un créneau réaliste et les gestes à faire en attendant." },
  },
  'veigy-foncenex': {
    saison: "À Veigy-Foncenex, les orages qui remontent du bassin genevois, de mai à septembre, sont la principale cause d'urgence. En automne, la bise et les tempêtes déplacent tuiles canal et ardoises, et les feuilles des grands jardins bouchent noues et gouttières. Un nettoyage des noues avant l'hiver évite beaucoup de fuites.",
    secteur: "Nous intervenons dans tout Veigy-Foncenex et dans les communes voisines du Bas-Chablais : Douvaine, Chens-sur-Léman et Bons-en-Chablais. Pour une réparation d'ardoise ou de zinguerie planifiée, consultez nos pages couvreur et réparation de toiture à Veigy-Foncenex.",
    faq: { q: "Une ardoise est tombée, puis-je attendre le printemps ?", a: "Mieux vaut ne pas attendre. Le vide laissé par l'ardoise expose le support à la pluie, et les ardoises voisines peuvent glisser à leur tour. Nous posons une protection provisoire ou remplaçons l'ardoise rapidement." },
  },
  'la-roche-sur-foron': {
    saison: "À La Roche-sur-Foron, l'hiver concentre les urgences : neige lourde, gel et dégel, glace en bas de pente. Les orages d'été, souvent accompagnés de rafales, déplacent tuiles et faîtières. À l'automne, les feuilles bouchent chéneaux et gouttières, et les pluies longues révèlent les solins de cheminée fatigués.",
    secteur: "Nous intervenons dans toute La Roche-sur-Foron, du centre historique aux hameaux, et dans les communes voisines : Amancy, Saint-Pierre-en-Faucigny, Cornier et Reignier-Ésery. Nos pages couvreur et réparation de toiture à La Roche-sur-Foron présentent nos autres services.",
    faq: { q: "Pouvez-vous intervenir quand le toit est encore enneigé ?", a: "Nous sécurisons ce qui peut l'être et posons une protection si l'accès est sûr. Les réparations sur tuiles se font ensuite, dès que la neige a fondu sur la zone concernée." },
  },
  'cluses': {
    saison: "À Cluses, l'hiver est la saison critique : neige qui reste longtemps sur les toits, glace en bas de pente, gouttières qui se déforment. Au printemps, les redoux font apparaître les fuites cachées par la neige. En été, les orages qui s'engouffrent dans la vallée peuvent être violents et saturer les évacuations des toits plats.",
    secteur: "Nous intervenons dans tout Cluses et dans les communes voisines de la vallée de l'Arve : Scionzier, Thyez, Marnaz et Bonneville. Pour une réparation planifiée ou une réfection d'étanchéité, consultez nos pages couvreur et réparation de toiture à Cluses.",
    faq: { q: "Faut-il déneiger son toit pour éviter les fuites ?", a: "Pas systématiquement. Le déneigement n'est utile que si la charge devient excessive ou si la glace bloque l'écoulement. Ne montez jamais vous-même sur un toit enneigé : appelez un professionnel." },
  },
  'bonneville': {
    saison: "À Bonneville, les urgences se répartissent sur l'année. En hiver, les brouillards et le gel fragilisent les tuiles poreuses, qui cassent sous la neige. En été, les orages qui remontent la vallée de l'Arve saturent les chéneaux des immeubles anciens. À l'automne, les feuilles bouchent les descentes et provoquent des débordements en façade.",
    secteur: "Nous intervenons dans tout Bonneville et dans les communes voisines : Ayze, Vougy, Marignier, Cluses et La Roche-sur-Foron. Nos pages couvreur et réparation de toiture à Bonneville détaillent nos autres prestations.",
    faq: { q: "L'eau ruisselle sur la façade de mon immeuble, est-ce lié à la toiture ?", a: "Souvent oui : un chéneau percé ou une descente bouchée renvoie l'eau sur la façade. Nous localisons l'origine et réalisons une réparation provisoire avant la reprise définitive." },
  },
}

export const REPARATION_EXTRA = {
  'bons-en-chablais': {
    diagnostic: "Lors du diagnostic à Bons-en-Chablais, nous contrôlons la fixation des tuiles de rive et du faîtage, l'état des tuiles sur les versants les plus exposés au vent, les liteaux visibles depuis les combles et les raccords autour des cheminées. Sur les fermes rénovées, nous vérifions aussi la jonction entre parties anciennes et récentes de la toiture, souvent mal traitée lors des rénovations. Vous recevez un compte rendu avec photos et un devis poste par poste.",
    materiaux: "Sur le plateau, nous privilégions des fixations renforcées en rive et des faîtages posés à sec, plus résistants au vent que le scellement au mortier. Pour remplacer des tuiles, nous choisissons des modèles en terre cuite résistants au gel, de teinte proche de l'existant pour respecter l'aspect des fermes et du paysage.",
    secteur: "Nous réparons les toitures dans tout Bons-en-Chablais et dans le Bas-Chablais voisin, à Douvaine, Sciez et Loisin. En cas de fuite déclarée, consultez notre page urgence toiture à Bons-en-Chablais.",
    faq: { q: "Peut-on réparer une toiture sans la refaire entièrement ?", a: "Oui, dans la plupart des cas. Si la charpente et la majorité des tuiles sont saines, nous remplaçons seulement les éléments abîmés et renforçons les points faibles." },
  },
  'douvaine': {
    diagnostic: "Lors du diagnostic à Douvaine, nous vérifions en priorité les solins de cheminée, les abergements de fenêtres de toit, le faîtage et l'état des tuiles canal ou mécaniques. Depuis les combles, nous recherchons les traces d'humidité anciennes sur les liteaux et l'isolant, qui trahissent une infiltration lente. Nous vous remettons un compte rendu avec photos et un devis détaillé.",
    materiaux: "Pour les toitures en tuiles canal, nous utilisons des tuiles en terre cuite compatibles avec l'existant et des crochets qui empêchent le glissement. Pour les solins, nous privilégions le zinc, plus durable que le mortier face à l'humidité du Chablais. Les faîtages sont repris à sec dès que la toiture le permet.",
    secteur: "Nous réparons les toitures dans tout Douvaine et dans les communes voisines : Sciez, Chens-sur-Léman, Veigy-Foncenex et Bons-en-Chablais. Pour une fuite en cours, consultez notre page urgence toiture à Douvaine.",
    faq: { q: "Combien de temps dure une réparation de faîtage ?", a: "Pour une maison individuelle, la reprise d'un faîtage se fait en général en une à deux journées, selon la longueur et l'accès. Nous vous donnons la durée prévue dans le devis." },
  },
  'sciez': {
    diagnostic: "À Sciez, notre diagnostic porte d'abord sur les zones exposées au vent du lac : rives, faîtage, closoirs. Nous contrôlons ensuite les abergements des fenêtres de toit et des équipements posés sur la toiture, puis l'état des gouttières, souvent encombrées de mousses. Pour une maison récente, nous notons précisément les défauts de pose, utiles en cas de recours à la garantie décennale.",
    materiaux: "Au bord du lac, nous recommandons des fixations de rive mécaniques, des faîtages ventilés à sec et des tuiles en terre cuite à surface résistante à l'humidité. Pour la zinguerie, le zinc est plus durable que le PVC face aux variations de température et au vent.",
    secteur: "Nous réparons les toitures dans tout Sciez et dans les communes voisines : Douvaine, Chens-sur-Léman, Excenevex et Yvoire. Pour une fuite en cours, consultez notre page urgence toiture à Sciez.",
    faq: { q: "Faut-il nettoyer la toiture avant une réparation ?", a: "Pas toujours. Mais si les mousses sont abondantes, un démoussage permet de mieux voir l'état des tuiles et prolonge la durée de la réparation. Nous vous le proposons si c'est utile." },
  },
  'annemasse': {
    diagnostic: "Lors du diagnostic à Annemasse, nous inspectons l'étanchéité des terrasses, les relevés en périphérie, les évacuations et trop-pleins, les tuiles des pavillons et les raccords avec les extensions. Sur un immeuble, nous établissons un état des lieux avec photos, utile au syndic et aux copropriétaires pour décider des travaux.",
    materiaux: "Pour les toitures-terrasses, nous recommandons la membrane EPDM, souple, résistante aux UV et au gel, qui se pose sans flamme. Pour les toitures en tuiles, nous privilégions la terre cuite, qui vieillit mieux que le béton en milieu urbain. Les chéneaux et descentes sont repris en zinc.",
    secteur: "Nous réparons les toitures dans tous les quartiers d'Annemasse et dans l'agglomération : Vétraz-Monthoux, Ambilly, Gaillard, Bonne et Saint-Cergues. Pour une fuite en cours, consultez notre page urgence toiture à Annemasse.",
    faq: { q: "Combien de temps dure une étanchéité en EPDM ?", a: "Une membrane EPDM bien posée dure plusieurs décennies. Elle demande peu d'entretien : un contrôle des évacuations chaque année suffit le plus souvent." },
  },
  'poisy': {
    diagnostic: "Lors du diagnostic à Poisy, nous examinons l'état des tuiles sur chaque versant, en particulier au nord où les mousses et le gel abîment le plus. Nous contrôlons le faîtage, les solins de cheminée, les gouttières et, depuis les combles, les liteaux et l'écran sous toiture. Vous recevez des photos et un devis clair, avec ce qui est urgent et ce qui peut attendre.",
    materiaux: "Pour remplacer des tuiles mécaniques anciennes, nous recherchons des modèles en terre cuite compatibles, en teinte et en emboîtement. Les faîtages sont repris à sec avec closoir ventilé, et la zinguerie est refaite en zinc. Sur les versants exposés à la neige, des arrêts de neige protègent les gouttières.",
    secteur: "Depuis Poisy, nous réparons les toitures de la commune et des alentours : Épagny-Metz-Tessy, Annecy, Pringy et le bassin annécien. Pour une fuite en cours, consultez notre page urgence toiture à Poisy.",
    faq: { q: "Pouvez-vous passer faire un diagnostic rapidement à Poisy ?", a: "Oui. Comme nous sommes installés dans la commune, nous pouvons programmer une visite de diagnostic dans des délais courts." },
  },
  'saint-julien-en-genevois': {
    diagnostic: "Lors du diagnostic à Saint-Julien-en-Genevois, nous contrôlons les ardoises et leurs crochets, les noues, les chéneaux et les lucarnes sur le bâti ancien. Sur les maisons récentes, nous recherchons les tuiles fêlées par la grêle, les faîtières déplacées et les gouttières déformées. Nous vous remettons un compte rendu avec photos, utile aussi pour votre assurance.",
    materiaux: "Pour l'ardoise, nous utilisons des ardoises naturelles compatibles avec l'existant et des crochets inox, qui ne rouillent pas. La zinguerie est reprise en zinc. Pour les tuiles, nous choisissons des modèles en terre cuite résistants au gel et à la grêle.",
    secteur: "Nous réparons les toitures dans tout Saint-Julien-en-Genevois et dans les communes voisines du Genevois : Collonges-sous-Salève, Bossey, Neydens et Viry. Pour une fuite en cours, consultez notre page urgence toiture à Saint-Julien-en-Genevois.",
    faq: { q: "Combien coûte le remplacement de quelques ardoises ?", a: "Le prix dépend du nombre d'ardoises, de la hauteur et de l'accès. Nous établissons un devis gratuit après visite." },
  },
  'veigy-foncenex': {
    diagnostic: "Lors du diagnostic à Veigy-Foncenex, nous examinons chaque raccord de la toiture : noues, abergements de lucarnes et de cheminées, faîtage et rives. Sur l'ardoise, nous contrôlons les crochets et les ardoises fendues. Sur les tuiles canal, nous repérons les zones qui ont glissé. Vous recevez un compte rendu avec photos et un devis détaillé.",
    materiaux: "Nous travaillons avec des ardoises naturelles assorties à l'existant, des crochets inox et du zinc pour les noues et abergements. Pour les tuiles canal, nous utilisons des crochets qui empêchent le glissement et remplaçons les tuiles cassées par des modèles en terre cuite compatibles.",
    secteur: "Nous réparons les toitures dans tout Veigy-Foncenex et dans les communes voisines du Bas-Chablais : Douvaine, Chens-sur-Léman et Bons-en-Chablais. Pour une fuite en cours, consultez notre page urgence toiture à Veigy-Foncenex.",
    faq: { q: "Les crochets inox sont-ils vraiment utiles ?", a: "Oui. Les crochets galvanisés finissent par rouiller et casser, ce qui fait glisser les ardoises. L'inox dure beaucoup plus longtemps et évite les reprises répétées." },
  },
  'la-roche-sur-foron': {
    diagnostic: "Lors du diagnostic à La Roche-sur-Foron, nous adaptons le contrôle au bâtiment. Sur une maison ancienne, nous examinons les tuiles plates ou ardoises, les solins de cheminée, les chéneaux et, depuis les combles, l'état de la charpente. Sur une maison récente, nous vérifions les tuiles fendues par le gel, le faîtage et la fixation des gouttières. Vous recevez des photos et un devis détaillé.",
    materiaux: "Sur le bâti ancien, nous utilisons des tuiles plates ou ardoises compatibles et du zinc pour les solins et chéneaux. Dans les quartiers récents, nous privilégions des tuiles en terre cuite résistantes au gel, des faîtages à sec et des arrêts de neige pour protéger les gouttières.",
    secteur: "Nous réparons les toitures dans toute La Roche-sur-Foron et dans les communes voisines : Amancy, Saint-Pierre-en-Faucigny, Cornier et Reignier-Ésery. Pour une fuite en cours, consultez notre page urgence toiture à La Roche-sur-Foron.",
    faq: { q: "Vérifiez-vous la charpente lors d'une réparation ?", a: "Oui, quand l'eau est passée. Nous contrôlons les bois visibles depuis les combles et vous signalons toute pièce à traiter ou à remplacer." },
  },
  'cluses': {
    diagnostic: "Lors du diagnostic à Cluses, nous contrôlons l'étanchéité des toits plats, les relevés et les évacuations, puis sur les toitures en pente l'état des tuiles, du faîtage et des gouttières. Nous recherchons les signes d'usure liés au gel : tuiles fendues, mortier fissuré, crochets de gouttière tordus. Vous recevez des photos et un devis clair.",
    materiaux: "Pour les toits plats, nous recommandons la membrane EPDM, qui supporte bien le gel et ne craint pas les UV. Pour les toitures en pente, nous privilégions la tuile en terre cuite résistante au gel, des crochets de gouttière renforcés et des arrêts de neige.",
    secteur: "Nous réparons les toitures dans tout Cluses et dans les communes voisines de la vallée de l'Arve : Scionzier, Thyez, Marnaz et Bonneville. Pour une fuite en cours, consultez notre page urgence toiture à Cluses.",
    faq: { q: "Quand faire réparer sa toiture à Cluses ?", a: "Idéalement entre le printemps et l'automne, quand la météo permet de travailler sereinement. Mieux vaut faire réparer avant l'hiver que découvrir une fuite sous la neige." },
  },
  'bonneville': {
    diagnostic: "Lors du diagnostic à Bonneville, nous examinons en priorité les points sensibles des toitures anciennes : chéneaux et leurs soudures, pieds de mansarde, abergements de lucarnes. Sur les maisons, nous contrôlons les tuiles poreuses ou fendues, le faîtage et les gouttières. Nous vous remettons un compte rendu avec photos et un devis poste par poste.",
    materiaux: "Pour les chéneaux et la zinguerie, nous travaillons le zinc, durable et adapté aux toitures anciennes. Pour les tuiles, nous choisissons la terre cuite résistante au gel, mieux adaptée à l'humidité de la vallée de l'Arve. Les faîtages sont repris à sec quand c'est possible.",
    secteur: "Nous réparons les toitures dans tout Bonneville et dans les communes voisines : Ayze, Vougy, Marignier, Cluses et La Roche-sur-Foron. Pour une fuite en cours, consultez notre page urgence toiture à Bonneville.",
    faq: { q: "Intervenez-vous pour les syndics de copropriété à Bonneville ?", a: "Oui. Nous établissons un état des lieux et un devis détaillé pour le syndic, puis réalisons les travaux en coordination avec lui." },
  },
}
