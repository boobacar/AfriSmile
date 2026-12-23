// Catalogue réel AfriSmile — construit à partir des visuels et libellés fournis par le fournisseur
// (photos du 20/11/2026). Aucune caractéristique n'est inventée : les specs listées sont soit
// visibles sur les photos, soit lues sur les planches techniques (capacités et cotes des autoclaves).
// Les prix ne sont jamais affichés : devis uniquement (B2B).

export const CATEGORIES = [
  {
    slug: 'unites-dentaires',
    nom: 'Unités dentaires',
    accroche: 'Fauteuils complets, du poste d’entrée de gamme à la configuration implantologie.',
    description:
      'Six modèles d’unités dentaires complètes : fauteuil, scialytique LED, console d’instruments, unité d’assistance et pédale. Les finitions et les montages diffèrent — piètement au sol ou bras montés en hauteur — pour s’adapter à la surface et à l’organisation du cabinet.',
  },
  {
    slug: 'sterilisation',
    nom: 'Stérilisation',
    accroche: 'Autoclaves de table MONA-LCD, de 8 à 23 litres.',
    description:
      'Autoclaves de paillasse à écran LCD et chambre cylindrique inox, disponibles en quatre capacités selon le volume d’instruments à traiter par cycle. Livrés avec paniers et plateaux.',
  },
  {
    slug: 'mobilier-cabinet',
    nom: 'Mobilier de cabinet',
    accroche: 'Ensembles complets et chariots de rangement.',
    description:
      'Meubles bas et suspendus avec plan de travail continu, et chariots mobiles à tiroirs pour garder les consommables à portée de main pendant les soins.',
  },
  {
    slug: 'consommables',
    nom: 'Consommables',
    accroche: 'Collage, endodontie, prévention : les produits consommés au quotidien.',
    description:
      'L’essentiel du plateau technique : gels de mordançage et barrières gingivales, résines provisoires, ciments et pâtes canalaires, solvants de désobturation, révélateurs de carie, fluorure d’argent diamine, pâtes de dévitalisation et canules d’aspiration. Tous de la marque Longly, dans les conditionnements du fournisseur.',
  },
  {
    slug: 'imagerie',
    nom: 'Imagerie',
    accroche: 'Scanners intra-oraux et capteurs radiologiques numériques.',
    description:
      'L’empreinte numérique et la radiologie intra-orale : deux scanners intra-oraux Appledental (version 5.0 et AI Eco-Scanner 02) et un capteur à rayons X taille 2. Le scanner remplace l’empreinte physique pour les couronnes, bridges, facettes, inlays et implants ; le capteur produit l’image radiographique directement sur l’ordinateur du cabinet.',
  },
]

const img = (name, alt) => ({ src: `/assets/produits/${name}.jpg`, alt })

export const PRODUCTS = [
  {
    slug: 'm8-pro',
    categorie: 'unites-dentaires',
    nom: 'Unité dentaire M8+ PRO',
    modele: 'M8+ PRO',
    accroche: 'L’unité complète de référence : cinq finitions, un poste prêt à équiper un cabinet neuf.',
    description: [
      'Le M8+ PRO est une unité dentaire complète livrée assemblée autour du fauteuil : scialytique LED sur bras articulé, console d’instruments, unité d’assistance avec crachoir et pédale multifonction. Le praticien travaille sans se lever et garde tout à portée de main.',
      'C’est le modèle que nous présentons en cinq finitions — noir, noir avec tabouret opérateur, brun en situation, beige doré et bleu — parce que le choix du coloris compte autant que la configuration quand on équipe une salle de soins.',
    ],
    points: [
      'Unité complète : fauteuil, éclairage, console, assistance, pédale',
      'Scialytique LED sur bras articulé',
      'Console latérale avec porte-instruments et tuyaux',
      'Unité d’assistance avec crachoir et rinçage',
      'Cinq finitions photographiées : noir, brun, beige doré, bleu',
    ],
    specs: [
      { label: 'Type', value: 'Unité dentaire complète' },
      { label: 'Éclairage', value: 'Scialytique LED sur bras articulé' },
      { label: 'Fauteuil', value: 'Assise rembourrée, appui-tête, accoudoirs' },
      { label: 'Instrumentation', value: 'Console latérale, porte-instruments, tuyaux' },
      { label: 'Unité d’assistance', value: 'Crachoir, rinçage, supports' },
      { label: 'Commandes', value: 'Pédale multifonction au sol' },
      { label: 'Finitions', value: 'Noir, brun, beige doré, bleu' },
    ],
    images: [
      img('m8-pro-noir-1', 'Unité dentaire M8+ PRO en finition noire, vue trois quarts'),
      img('m8-pro-noir-tabouret', 'Unité dentaire M8+ PRO noire avec tabouret opérateur'),
      img('m8-pro-brun-situation', 'Unité dentaire M8+ PRO finition brune installée dans une salle de soins'),
      img('m8-pro-beige-dore', 'Unité dentaire M8+ PRO en finition beige doré'),
      img('m8-pro-bleu', 'Unité dentaire M8+ PRO en finition bleue'),
    ],
    seo: {
      title: 'Unité dentaire M8+ PRO : fauteuil complet | AfriSmile',
      description:
        'Unité dentaire complète M8+ PRO : fauteuil, scialytique LED, console d’instruments, crachoir et pédale. Cinq finitions. Devis pour cabinets dentaires.',
    },
    equipementPath: '/equipements/fauteuil-dentaire-senegal',
  },
  {
    slug: 'm9-plus',
    categorie: 'unites-dentaires',
    nom: 'Unité dentaire M9+ (Black / Gold)',
    modele: 'M9+',
    accroche: 'Le haut de gamme de la gamme M, en deux finitions : Black et Gold.',
    description: [
      'Le M9+ se distingue par ses finitions travaillées — Black et Gold — et par une présentation soignée : fauteuil, éclairage opératoire articulé, console instrumentée avec écran, unité d’assistance et pédale.',
      'C’est le modèle à regarder quand l’image du cabinet compte autant que la fiabilité : il est destiné aux salles de soins où l’équipement est visible du patient dès l’entrée.',
    ],
    points: [
      'Deux finitions : Black et Gold',
      'Unité complète avec console instrumentée',
      'Écran de commande sur la console',
      'Éclairage opératoire sur bras articulé',
      'Unité d’assistance et pédale',
    ],
    specs: [
      { label: 'Type', value: 'Unité dentaire complète' },
      { label: 'Finitions', value: 'Black, Gold' },
      { label: 'Éclairage', value: 'Scialytique sur bras articulé' },
      { label: 'Instrumentation', value: 'Console avec écran et porte-instruments' },
      { label: 'Unité d’assistance', value: 'Crachoir et rinçage' },
      { label: 'Commandes', value: 'Pédale au sol' },
    ],
    images: [
      img('m9-plus-noir', 'Unité dentaire M9+ finition Black dans une salle de soins'),
      img('m9-plus-or', 'Unité dentaire M9+ finition Gold en situation'),
    ],
    seo: {
      title: 'Unité dentaire M9+ Black & Gold | AfriSmile',
      description:
        'Unité dentaire M9+ en finitions Black et Gold : fauteuil, console instrumentée avec écran, éclairage opératoire et crachoir. Devis matériel dentaire.',
    },
    equipementPath: '/equipements/fauteuil-dentaire-cote-divoire',
  },
  {
    slug: 'm2-plus',
    categorie: 'unites-dentaires',
    nom: 'Unité dentaire M2+',
    modele: 'M2+',
    accroche: 'Le milieu de gamme le plus complet : console large, écran, trois finitions.',
    description: [
      'Le M2+ reprend l’architecture d’une unité complète — fauteuil, scialytique LED, console, assistance, pédale — avec une console plus large et un écran de commande. C’est le modèle le plus polyvalent de la gamme.',
      'Nous le proposons en trois finitions photographiées : bleu foncé, bleu clair et beige. Utile quand plusieurs salles doivent rester cohérentes sans être identiques.',
    ],
    points: [
      'Console large avec écran de commande',
      'Unité complète : éclairage, assistance, pédale',
      'Trois finitions disponibles',
      'Bon compromis équipement / budget',
    ],
    specs: [
      { label: 'Type', value: 'Unité dentaire complète' },
      { label: 'Éclairage', value: 'Scialytique LED articulé' },
      { label: 'Instrumentation', value: 'Console large avec écran et porte-instruments' },
      { label: 'Unité d’assistance', value: 'Crachoir et rinçage' },
      { label: 'Finitions', value: 'Bleu foncé, bleu, beige' },
    ],
    images: [
      img('m2-plus-bleu-fonce', 'Unité dentaire M2+ bleu foncé, vue trois quarts'),
      img('m2-plus-bleu', 'Unité dentaire M2+ bleue sur fond blanc'),
      img('m2-plus-beige', 'Unité dentaire M2+ beige, vue trois quarts'),
    ],
    seo: {
      title: 'Unité dentaire M2+ : fauteuil complet | AfriSmile',
      description:
        'Unité dentaire M2+ : console large avec écran, scialytique LED, crachoir, pédale. Trois finitions. Devis pour cabinets dentaires en Afrique de l’Ouest et du Centre.',
    },
    equipementPath: '/equipements/fauteuil-dentaire-mali',
  },
  {
    slug: 'm1',
    categorie: 'unites-dentaires',
    nom: 'Unité dentaire M1',
    modele: 'M1',
    accroche: 'L’essentiel d’une unité complète, pour démarrer sans sacrifier l’équipement.',
    description: [
      'Le M1 garde tout ce qui fait une unité dentaire complète — fauteuil, éclairage, console d’instruments, crachoir, pédale — avec une configuration plus simple. C’est le poste qui permet d’ouvrir une salle supplémentaire sans gonfler le budget.',
      'Disponible en plusieurs coloris, dont orange et rouge sur nos visuels.',
    ],
    points: [
      'Unité complète, configuration simplifiée',
      'Scialytique LED sur bras articulé',
      'Console latérale d’instruments',
      'Crachoir et pédale',
      'Coloris variés',
    ],
    specs: [
      { label: 'Type', value: 'Unité dentaire complète' },
      { label: 'Éclairage', value: 'Scialytique LED articulé' },
      { label: 'Instrumentation', value: 'Console latérale, porte-instruments' },
      { label: 'Unité d’assistance', value: 'Crachoir et rinçage' },
      { label: 'Finitions', value: 'Orange, rouge, autres coloris sur demande' },
    ],
    images: [
      img('m1-orange', 'Unité dentaire M1 en finition orange'),
      img('m1-rouge', 'Unité dentaire M1 en finition rouge'),
    ],
    seo: {
      title: 'Unité dentaire M1 : fauteuil complet | AfriSmile',
      description:
        'Unité dentaire M1 : fauteuil, scialytique LED, console d’instruments, crachoir et pédale. Configuration simple pour ouvrir une salle de soins.',
    },
    equipementPath: '/equipements/fauteuil-dentaire-burkina-faso',
  },
  {
    slug: 'm1-top-mounted',
    categorie: 'unites-dentaires',
    nom: 'Unité dentaire M1 Top Mounted',
    modele: 'M1 Top Mounted',
    accroche: 'Bras et console montés en hauteur : le sol reste libre.',
    description: [
      'Version « top mounted » du M1 : l’éclairage et les bras d’instruments sont supportés en hauteur plutôt que posés au sol. Le praticien et l’assistante gardent les pieds libres, et le nettoyage de la salle devient plus simple.',
      'C’est la configuration à privilégier quand la surface au sol est comptée ou quand plusieurs personnes tournent autour du fauteuil.',
    ],
    points: [
      'Bras et console montés en hauteur',
      'Sol dégagé autour du fauteuil',
      'Nettoyage de la salle facilité',
      'Unité complète : fauteuil, éclairage, console, assistance',
    ],
    specs: [
      { label: 'Type', value: 'Unité dentaire complète, montage en hauteur' },
      { label: 'Montage', value: 'Bras et console supportés en hauteur (top mounted)' },
      { label: 'Éclairage', value: 'Scialytique LED articulé' },
      { label: 'Unité d’assistance', value: 'Crachoir et rinçage' },
      { label: 'Finition', value: 'Bleue sur nos visuels' },
    ],
    images: [img('m1-top-mounted-bleu', 'Unité dentaire M1 Top Mounted bleue, bras montés en hauteur')],
    seo: {
      title: 'Unité dentaire M1 Top Mounted | AfriSmile',
      description:
        'Unité dentaire M1 Top Mounted : bras et console montés en hauteur, sol dégagé, nettoyage facilité. Devis matériel dentaire pour cabinets en Afrique de l’Ouest.',
    },
    equipementPath: '/equipements/fauteuil-dentaire-togo',
  },
  {
    slug: 'c1',
    categorie: 'unites-dentaires',
    nom: 'Unité dentaire C1',
    modele: 'C1',
    accroche: 'Ligne compacte et design, pour les salles de soins à surface limitée.',
    description: [
      'Le C1 est la série la plus compacte de notre catalogue : une unité complète, mais dessinée pour occuper moins de place et rester lisible dans une petite salle.',
      'Son piètement et ses bras sont pensés pour dégager le passage autour du fauteuil, ce qui compte quand la salle sert aussi de circulation.',
    ],
    points: [
      'Format compact',
      'Unité complète : fauteuil, éclairage, console, assistance',
      'Piètement au sol, bras articulés',
      'Finitions colorées',
    ],
    specs: [
      { label: 'Type', value: 'Unité dentaire complète compacte' },
      { label: 'Éclairage', value: 'Scialytique sur bras articulé' },
      { label: 'Instrumentation', value: 'Console latérale instrumentée' },
      { label: 'Unité d’assistance', value: 'Crachoir et rinçage' },
      { label: 'Finition', value: 'Bleue sur nos visuels' },
    ],
    images: [img('c1-bleu', 'Unité dentaire C1 bleue dans une salle de soins')],
    seo: {
      title: 'Unité dentaire C1 compacte | AfriSmile',
      description:
        'Unité dentaire C1 compacte : fauteuil complet, éclairage, console instrumentée et crachoir, pour les salles de soins à surface limitée. Devis matériel dentaire.',
    },
    equipementPath: '/equipements/fauteuil-dentaire-cameroun',
  },
  {
    slug: 'autoclave-mona-lcd',
    categorie: 'sterilisation',
    nom: 'Autoclave de table MONA-LCD',
    modele: 'MONA-LCD 8 / 12 / 18 / 23 L',
    accroche: 'Stérilisation de paillasse : écran LCD, chambre inox, quatre capacités.',
    description: [
      'Autoclave de table de la série MONA-LCD, à écran LCD et commandes en façade. La chambre est cylindrique, en inox, avec paniers et plateaux pour organiser les instruments par cycle.',
      'Quatre capacités sont disponibles — 8, 12, 18 et 23 litres — avec des encombrements différents : c’est le volume d’instruments à traiter entre deux patients qui décide, pas la taille du cabinet. Un poste qui enchaîne les soins a intérêt à monter en capacité plutôt qu’à multiplier les cycles.',
    ],
    points: [
      'Écran LCD et commandes en façade',
      'Chambre cylindrique inox avec paniers',
      'Porte à ouverture frontale',
      'Quatre capacités : 8, 12, 18 et 23 litres',
      'Dimensions et diamètre de chambre connus pour chaque capacité',
    ],
    specs: [
      { label: 'Type', value: 'Autoclave de table (paillasse)' },
      { label: 'Série', value: 'MONA-LCD' },
      { label: 'Commande', value: 'Écran LCD, boutons en façade' },
      { label: 'Chambre', value: 'Cylindrique, inox, avec paniers et plateaux' },
      { label: '8 L', value: 'H 36 × L 44 × P 58 cm — chambre Ø 24 cm' },
      { label: '12 L', value: 'H 43 × L 50 × P 64 cm — chambre Ø 20 cm' },
      { label: '18 L', value: 'H 43 × L 50 × P 67 cm — chambre Ø 25 cm' },
      { label: '23 L', value: 'H 43 × L 50 × P 70 cm — chambre Ø 25 cm' },
    ],
    images: [
      img('mona-lcd-1', 'Autoclave MONA-LCD 23 litres : face, profil et chambre ouverte avec cotes'),
      img('mona-lcd-2', 'Autoclave MONA-LCD 18 litres : vues techniques et cotes'),
      img('mona-lcd-3', 'Autoclave MONA-LCD 12 litres : vues techniques et cotes'),
      img('mona-lcd-4', 'Autoclave MONA-LCD 8 litres : vues techniques et cotes'),
      img('mona-lcd-detail-1', 'Chambre inox de l’autoclave MONA-LCD, porte ouverte'),
      img('mona-lcd-detail-2', 'Paniers et plateaux inox de l’autoclave MONA-LCD'),
      img('mona-lcd-detail-3', 'Détail de la chambre cylindrique de l’autoclave'),
      img('mona-lcd-detail-4', 'Face avant et écran LCD de l’autoclave MONA-LCD'),
      img('mona-lcd-detail-5', 'Intérieur de l’autoclave avec panier métallique'),
      img('mona-lcd-detail-6', 'Vue de la chambre et des supports de paniers'),
    ],
    seo: {
      title: 'Autoclave de table MONA-LCD 8 à 23 L | AfriSmile',
      description:
        'Autoclave de table MONA-LCD : écran LCD, chambre inox, paniers, capacités 8, 12, 18 et 23 litres avec dimensions. Devis stérilisation pour cabinets dentaires.',
    },
    equipementPath: '/equipements/autoclave-dentaire-senegal',
  },
  {
    slug: 'ensemble-cabinet-complet',
    categorie: 'mobilier-cabinet',
    nom: 'Ensemble de cabinet dentaire complet',
    modele: 'Full Set Cabinet',
    accroche: 'Meubles bas et suspendus, plan de travail continu, coloris bleu pétrole.',
    description: [
      'Ensemble de mobilier de cabinet livré complet : caissons bas, meubles suspendus et plan de travail continu. L’implantation laisse une zone centrale ouverte pour le praticien et l’assistante.',
      'Le coloris bleu pétrole et le plan blanc s’accordent avec les unités de la gamme M : c’est l’ensemble que nous montrons en situation, avec fauteuil et éclairage en place.',
    ],
    points: [
      'Caissons bas et meubles suspendus',
      'Plan de travail continu',
      'Zone de travail centrale dégagée',
      'Coloris bleu pétrole, plan blanc',
      'Compatible avec les unités de la gamme M',
    ],
    specs: [
      { label: 'Type', value: 'Ensemble de mobilier de cabinet' },
      { label: 'Composition', value: 'Caissons bas, meubles suspendus, plan de travail' },
      { label: 'Coloris', value: 'Bleu pétrole et blanc' },
      { label: 'Installation', value: 'Sur mesure selon la salle' },
    ],
    images: [
      img('cabinet-complet-1', 'Ensemble de meubles de cabinet dentaire bleu pétrole avec plan de travail blanc'),
      img('cabinet-complet-2', 'Ensemble de cabinet installé dans une salle de soins dentaires'),
    ],
    seo: {
      title: 'Mobilier de cabinet dentaire complet | AfriSmile',
      description:
        'Ensemble de mobilier de cabinet dentaire : caissons bas, meubles suspendus et plan de travail continu. Coloris bleu pétrole. Devis mobilier.',
    },
    equipementPath: '/equipements/mobilier-dentaire-senegal',
  },
  {
    slug: 'chariot-mobile',
    categorie: 'mobilier-cabinet',
    nom: 'Chariot mobile de cabinet',
    modele: 'Mobile Cart',
    accroche: 'Cinq tiroirs, plateau à rebord, roulettes : le rangement qui suit le praticien.',
    description: [
      'Chariot à tiroirs sur roulettes, avec plateau supérieur à rebord et poignée latérale. Il garde les consommables et le petit matériel à portée de main, puis se range contre le mur en fin de journée.',
      'Les cinq tiroirs à poignées incurvées sont accessibles debout comme assis. Le plateau à rebord retient les flacons et les boîtes pendant le déplacement.',
    ],
    points: [
      'Cinq tiroirs sur glissières',
      'Plateau supérieur à rebord',
      'Poignée latérale de poussée',
      'Roulettes pour déplacement dans la salle',
      'Coloris bleu et blanc',
    ],
    specs: [
      { label: 'Type', value: 'Chariot mobile de rangement' },
      { label: 'Tiroirs', value: '5 tiroirs à poignées incurvées' },
      { label: 'Plateau', value: 'Plateau supérieur à rebord avec poignée' },
      { label: 'Mobilité', value: 'Roulettes' },
      { label: 'Coloris', value: 'Bleu et blanc' },
    ],
    images: [
      img('chariot-mobile-1', 'Chariot mobile bleu et blanc à cinq tiroirs sur roulettes'),
      img('chariot-mobile-2', 'Détail du plateau et des poignées du chariot mobile'),
      img('chariot-mobile-3', 'Détail de la façade et des tiroirs du chariot mobile'),
    ],
    seo: {
      title: 'Chariot mobile de cabinet dentaire | AfriSmile',
      description:
        'Chariot mobile de cabinet dentaire : cinq tiroirs, plateau à rebord, roulettes. Range les consommables à portée de main pendant les soins. Devis matériel dentaire.',
    },
    equipementPath: '/equipements/consommables-dentaires-senegal',
  },  {
    slug: 'gel-mordancant',
    categorie: 'consommables',
    nom: 'Gel mordançant à l’acide phosphorique',
    modele: 'LL-Etch 35 Gel',
    accroche: 'Le gel qui prépare l’émail avant chaque collage.',
    description: [
      'Le mordançage à l’acide phosphorique crée les micro-porosités qui font tenir un collage composite. Le gel s’applique sur l’émail — et sur la dentine selon la technique retenue — puis se rince avant l’application de l’adhésif.',
      'Nous livrons la référence LL-Etch 35 Gel en seringue de 5 mL, prête à l’emploi. Elle se conserve à température ambiante, à l’abri de la lumière.',
    ],
    points: [
      'Référence LL-Etch 35 Gel',
      'Seringue de 5 mL',
      'Gel prêt à l’emploi',
      'Rinçage à l’eau avant collage',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Référence', value: 'LL-Etch 35 Gel' },
      { label: 'Conditionnement', value: '5 mL par seringue' },
      { label: 'Famille', value: 'Collage' },
    ],
    images: [
      img('cons-gel-mordancant-1', 'Seringue de gel mordançant phosphorique Longly LL-Etch 35, 5 mL'),
    ],
    seo: {
      title: 'Gel mordançant phosphorique LL-Etch 35 | AfriSmile',
      description:
        'Gel mordançant à l’acide phosphorique LL-Etch 35, seringue de 5 mL, pour préparer l’émail avant collage. Fourniture pour cabinets dentaires, sur devis.',
    },
  },
  {
    slug: 'barriere-gingivale',
    categorie: 'consommables',
    nom: 'Barrière gingivale photopolymérisable',
    modele: 'LC Gingival Barrier',
    accroche: 'Isole la gencive du produit de blanchiment ou du composite.',
    description: [
      'La barrière gingivale est un gel que l’on applique sur la gencive avant un blanchiment au fauteuil ou un collage étendu, puis que l’on photopolymérise. Elle se retire ensuite d’un seul bloc.',
      'Elle empêche le produit actif d’atteindre le tissu gingival. La mise en place prend quelques secondes, à la seringue.',
    ],
    points: [
      'Application à la seringue',
      'Photopolymérisation rapide',
      'Retrait d’un seul bloc',
      'Blanchiment et collages étendus',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Gel barrière photopolymérisable' },
      { label: 'Famille', value: 'Collage et blanchiment' },
      { label: 'Conditionnement', value: 'Communiqué sur devis' },
    ],
    images: [
      img('cons-barriere-gingivale-1', 'Seringue de barrière gingivale photopolymérisable Longly'),
    ],
    seo: {
      title: 'Barrière gingivale photopolymérisable LC | AfriSmile',
      description:
        'Barrière gingivale photopolymérisable en seringue : protège la gencive pendant le blanchiment et les collages étendus. Pour cabinets dentaires, sur devis.',
    },
  },
  {
    slug: 'provisoires',
    categorie: 'consommables',
    nom: 'Résines de restauration provisoire',
    modele: 'Temporary LC / CL',
    accroche: 'Des provisoires esthétiques en quelques minutes, sans laboratoire.',
    description: [
      'Résines de restauration provisoire en version photopolymérisable (LC) et en version CL, pour réaliser au fauteuil couronnes, bridges et inlays provisoires.',
      'Le matériau se sculpte, se photopolymérise puis se polit comme un composite. Le patient repart avec un provisoire fonctionnel le jour même, en attendant la pièce définitive.',
    ],
    points: [
      'Couronnes, bridges et inlays provisoires',
      'Versions LC et CL',
      'Sculpture et polissage au fauteuil',
      'Teintes communiquées sur devis',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Produits', value: 'Temporary LC Resin, Temporary CL Resin, Temporary Filling Material' },
      { label: 'Usage', value: 'Prothèses provisoires au fauteuil' },
      { label: 'Famille', value: 'Restauration' },
    ],
    images: [
      img('cons-provisoires-1', 'Seringue de résine provisoire photopolymérisable Temporary LC Resin'),
      img('cons-provisoires-2', 'Seringue de résine provisoire Temporary CL Resin Longly'),
      img('cons-provisoires-3', 'Matériau de restauration provisoire en seringue et embouts'),
    ],
    seo: {
      title: 'Résine de restauration provisoire dentaire | AfriSmile',
      description:
        'Résines de restauration provisoire LC et CL pour couronnes, bridges et inlays réalisés au fauteuil. Matériel pour cabinets dentaires, sur devis.',
    },
  },
  {
    slug: 'i-mta-sp',
    categorie: 'consommables',
    nom: 'Ciment canalaire biocéramique i-MTA SP',
    modele: 'i-MTA SP',
    accroche: 'Scellement canalaire biocéramique, seringue prête à l’emploi.',
    description: [
      'i-MTA SP est un ciment d’obturation canalaire biocéramique présenté en seringue prête à l’emploi, avec aiguilles. Il sert au scellement des canaux pendant le traitement endodontique.',
      'La seringue évite la préparation au fauteuil : le ciment se dépose directement dans le canal, puis les cônes sont mis en place.',
    ],
    points: [
      'Ciment biocéramique prêt à l’emploi',
      'Seringue et aiguilles fournies',
      'Conditionnement 2 g par tube',
      'Scellement canalaire',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Ciment d’obturation canalaire biocéramique' },
      { label: 'Conditionnement', value: '2 g/tube + aiguilles' },
      { label: 'Famille', value: 'Endodontie' },
    ],
    images: [
      img('cons-i-mta-sp-1', 'Boîte et seringue du ciment canalaire biocéramique i-MTA SP'),
      img('cons-i-mta-sp-2', 'Ciment i-MTA SP en seringue prête à l’emploi'),
      img('cons-i-mta-sp-3', 'Conditionnements i-MTA SP en 1 g et 2 g'),
      img('cons-i-mta-sp-4', 'Coffret i-MTA SP avec seringue et aiguilles'),
    ],
    seo: {
      title: 'Ciment canalaire biocéramique i-MTA SP | AfriSmile',
      description:
        'Ciment d’obturation canalaire biocéramique i-MTA SP en seringue prête à l’emploi avec aiguilles, 2 g par tube. Pour cabinets dentaires, sur devis.',
    },
  },
  {
    slug: 'i-mta-bp',
    categorie: 'consommables',
    nom: 'Ciment i-MTA Bp',
    modele: 'i-MTA Bp',
    accroche: 'Le MTA en poudre, pour les cas qui demandent un matériau de choix.',
    description: [
      'i-MTA Bp est un ciment à base de MTA conditionné pour la préparation au fauteuil. Il s’utilise là où un matériau biocompatible est recherché pour l’obturation canalaire et les réparations.',
      'La pâte se prépare au moment du soin, avec la spatule et le support habituels, puis se met en place dans le canal ou sur la zone à traiter.',
    ],
    points: [
      'Ciment à base de MTA',
      'Préparation au fauteuil',
      'Obturation et réparations',
      'Marque Longly',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Ciment MTA' },
      { label: 'Famille', value: 'Endodontie' },
      { label: 'Conditionnement', value: 'Communiqué sur devis' },
    ],
    images: [
      img('cons-i-mta-bp-1', 'Flacon de ciment i-MTA Bp Longly pour obturation canalaire'),
    ],
    seo: {
      title: 'Ciment MTA i-MTA Bp pour endodontie | AfriSmile',
      description:
        'Ciment i-MTA Bp à base de MTA, préparé au fauteuil pour l’obturation canalaire et les réparations. Matériel dentaire professionnel, devis sur demande.',
    },
  },
  {
    slug: 'obturation-permanente',
    categorie: 'consommables',
    nom: 'Pâte d’obturation canalaire permanente',
    modele: 'Permanent Root Canal Filling',
    accroche: 'Obturation définitive du canal : poudre 15 g et liquide 10 mL.',
    description: [
      'Cette pâte d’obturation canalaire permanente se présente en pot de 15 g avec un flacon de liquide de 10 mL. Le mélange se prépare au moment du soin, puis s’introduit dans le canal avec le matériel habituel.',
      'Sa consistance laisse le temps de placer les cônes et de contrôler la longueur de travail avant la prise.',
    ],
    points: [
      'Obturation canalaire permanente',
      'Pot de 15 g et liquide de 10 mL',
      'Préparation au moment du soin',
      'Marque Longly',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Pâte d’obturation canalaire' },
      { label: 'Conditionnement', value: '15 g + 10 mL' },
      { label: 'Famille', value: 'Endodontie' },
    ],
    images: [
      img('cons-obturation-permanente-1', 'Pot de 15 g et flacon de 10 mL de pâte d’obturation canalaire permanente'),
    ],
    seo: {
      title: 'Pâte d’obturation canalaire permanente 15 g | AfriSmile',
      description:
        'Pâte d’obturation canalaire permanente en pot de 15 g avec liquide de 10 mL, à préparer au moment du soin. Fourniture pour cabinets dentaires.',
    },
  },
  {
    slug: 'hydroxyde-calcium',
    categorie: 'consommables',
    nom: 'Hydroxyde de calcium canalaire',
    modele: 'Calcium Hydroxide',
    accroche: 'Le pansement intracanalaire entre deux séances.',
    description: [
      'L’hydroxyde de calcium s’utilise comme pansement intracanalaire temporaire entre deux séances : il est déposé dans le canal nettoyé, puis retiré avant l’obturation définitive.',
      'Nous fournissons aussi la version prémélangée avec de l’iodoforme, pour les cas qui demandent cette association.',
    ],
    points: [
      'Pansement intracanalaire',
      'Version prémélangée avec iodoforme',
      'Retrait avant obturation',
      'Marque Longly',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Produits', value: 'Calcium Hydroxide Root Canal Disinfectant, pâte hydroxyde de calcium + iodoforme' },
      { label: 'Usage', value: 'Pansement canalaire temporaire' },
      { label: 'Famille', value: 'Endodontie' },
    ],
    images: [
      img('cons-hydroxyde-calcium-1', 'Seringue d’hydroxyde de calcium canalaire Longly'),
      img('cons-hydroxyde-calcium-2', 'Pâte d’hydroxyde de calcium prémélangée avec iodoforme'),
    ],
    seo: {
      title: 'Hydroxyde de calcium canalaire en seringue | AfriSmile',
      description:
        'Hydroxyde de calcium canalaire pour pansement temporaire, aussi disponible prémélangé avec iodoforme. Matériel d’endodontie pour cabinets, sur devis.',
    },
  },
  {
    slug: 'chlorhexidine',
    categorie: 'consommables',
    nom: 'Gel de chlorhexidine canalaire',
    modele: 'Chlorhexidine Gluconate Gel',
    accroche: 'Désinfection du canal entre deux étapes du soin.',
    description: [
      'Gel de digluconate de chlorhexidine utilisé pour la désinfection canalaire pendant le traitement endodontique. Il s’applique dans le canal à la seringue ou sur la lime, puis se rince.',
      'Il complète l’irrigation habituelle, notamment dans les cas où le protocole prévoit un antiseptique supplémentaire.',
    ],
    points: [
      'Désinfection canalaire',
      'Application à la seringue',
      'Rinçage après application',
      'Marque Longly',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Gel de digluconate de chlorhexidine' },
      { label: 'Famille', value: 'Endodontie' },
      { label: 'Conditionnement', value: 'Communiqué sur devis' },
    ],
    images: [
      img('cons-chlorhexidine-1', 'Seringue de gel de chlorhexidine canalaire Longly'),
    ],
    seo: {
      title: 'Gel de chlorhexidine canalaire Longly | AfriSmile',
      description:
        'Gel de chlorhexidine canalaire en seringue pour la désinfection du canal pendant le traitement endodontique. Fourniture pour cabinets dentaires.',
    },
  },
  {
    slug: 'edta',
    categorie: 'consommables',
    nom: 'Gel EDTA de lubrification canalaire',
    modele: 'EDTA Gel',
    accroche: 'Élimine la boue dentinaire et facilite le passage des limes.',
    description: [
      'Le gel EDTA chélate les ions minéraux : il élimine la boue dentinaire laissée par l’instrumentation et lubrifie le canal. Il s’applique après une séquence de limes, puis se rince.',
      'Nous fournissons le gel EDTA et sa version lubrifiante, dédiée au passage des instruments.',
    ],
    points: [
      'Élimination de la boue dentinaire',
      'Lubrification du canal',
      'Rinçage après application',
      'Marque Longly',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Produits', value: 'EDTA Gel, EDTA Root Canal Lubricating Gel' },
      { label: 'Usage', value: 'Nettoyage et lubrification canalaire' },
      { label: 'Famille', value: 'Endodontie' },
    ],
    images: [
      img('cons-edta-1', 'Seringue de gel EDTA pour le nettoyage canalaire'),
      img('cons-edta-2', 'Gel EDTA de lubrification canalaire en seringue'),
    ],
    seo: {
      title: 'Gel EDTA canalaire : nettoyage et lubrification | AfriSmile',
      description:
        'Gel EDTA canalaire pour éliminer la boue dentinaire et lubrifier le canal, aussi disponible en version lubrifiante. Pour cabinets dentaires, sur devis.',
    },
  },
  {
    slug: 'revelateur-carie',
    categorie: 'consommables',
    nom: 'Révélateur de carie',
    modele: 'Caries Indicator',
    accroche: 'Colore la dentine infectée pour ne retirer que le nécessaire.',
    description: [
      'Le révélateur de carie teinte la dentine infectée : le praticien voit où s’arrêter pendant l’éviction et préserve la dentine saine.',
      'Il s’applique sur la lésion avec un applicateur, puis la zone colorée est retirée à la fraise ou à la curette.',
    ],
    points: [
      'Repérage de la dentine infectée',
      'Éviction sélective',
      'Application au fauteuil',
      'Marque Longly',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Révélateur de carie' },
      { label: 'Usage', value: 'Éviction sélective' },
      { label: 'Famille', value: 'Diagnostic' },
    ],
    images: [
      img('cons-revelateur-carie-1', 'Flacon de révélateur de carie Longly avec applicateur'),
    ],
    seo: {
      title: 'Révélateur de carie dentaire Longly | AfriSmile',
      description:
        'Révélateur de carie qui colore la dentine infectée pour guider l’éviction sélective au fauteuil. Fourniture pour cabinets dentaires, devis sur demande.',
    },
  },
  {
    slug: 'eviction-carie',
    categorie: 'consommables',
    nom: 'Gel d’éviction de la carie',
    modele: 'Caries Remover',
    accroche: 'Ramollit la dentine carieuse avant l’éviction.',
    description: [
      'Gel chimio-mécanique appliqué sur la lésion : il ramollit la dentine carieuse, que le praticien retire ensuite à la curette. La technique limite le recours à la fraise et préserve davantage de tissu sain.',
      'Le conditionnement est de type injection, pour un dépôt localisé sur la lésion.',
    ],
    points: [
      'Éviction chimio-mécanique',
      'Conditionnement injection',
      'Application localisée',
      'Marque Longly',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Gel d’éviction de la carie' },
      { label: 'Conditionnement', value: 'Type injection' },
      { label: 'Famille', value: 'Restauration' },
    ],
    images: [
      img('cons-eviction-carie-1', 'Seringue de gel d’éviction de la carie Caries Remover'),
    ],
    seo: {
      title: 'Gel d’éviction de la carie Caries Remover | AfriSmile',
      description:
        'Gel chimio-mécanique d’éviction de la carie, en conditionnement injection, pour retirer la dentine ramollie à la curette. Pour cabinets dentaires.',
    },
  },
  {
    slug: 'sdf',
    categorie: 'consommables',
    nom: 'Fluorure d’argent diamine 38 % (SDF)',
    modele: 'Longly SDF 38 %',
    accroche: 'Arrête la carie là où le traitement conventionnel n’est pas possible.',
    description: [
      'Solution de fluorure d’argent diamine à 38 %, appliquée localement sur une lésion carieuse. Elle arrête la progression de la carie et réduit l’hypersensibilité dentinaire.',
      'Elle est utilisée quand le soin conventionnel n’est pas réalisable : dents temporaires, patients peu coopérants, zones difficiles d’accès. La solution colore la lésion — un point à expliquer au patient avant l’application.',
    ],
    points: [
      '38 % de fluorure d’argent diamine',
      'Arrêt de la progression carieuse',
      'Réduction de l’hypersensibilité',
      'Étui de 100 applicateurs',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Concentration', value: '38 % de fluorure d’argent diamine' },
      { label: 'Applicateurs', value: '100 par étui' },
      { label: 'Famille', value: 'Prévention' },
    ],
    images: [
      img('cons-sdf-1', 'Coffret de fluorure d’argent diamine 38 % avec applicateurs'),
    ],
    seo: {
      title: 'Fluorure d’argent diamine 38 % (SDF) Longly | AfriSmile',
      description:
        'Solution de fluorure d’argent diamine à 38 % avec applicateurs, pour arrêter la carie et réduire l’hypersensibilité. Pour cabinets dentaires, sur devis.',
    },
  },
  {
    slug: 'antipulp',
    categorie: 'consommables',
    nom: 'Pâte de dévitalisation Antipulp',
    modele: 'Antipulp / Quick-effect',
    accroche: 'Dévitalisation sans arsenic, en dose unitaire.',
    description: [
      'Antipulp est une pâte de dévitalisation sans arsenic, conditionnée en dose unitaire. Elle s’utilise chez l’enfant comme chez l’adulte, lorsqu’un traitement canalaire ne peut pas être réalisé immédiatement.',
      'La version Quick-effect est présentée pour une dévitalisation plus rapide. La pâte est colorée pour être repérée facilement au moment du retrait.',
    ],
    points: [
      'Sans arsenic',
      'Dose unitaire à usage unique',
      'Enfant et adulte',
      'Version Quick-effect disponible',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Pâte de dévitalisation' },
      { label: 'Arsenic', value: 'Sans arsenic' },
      { label: 'Conditionnement', value: 'Dose unitaire' },
    ],
    images: [
      img('cons-antipulp-1', 'Boîte de pâte de dévitalisation Antipulp en doses unitaires'),
      img('cons-antipulp-2', 'Pâte de dévitalisation Antipulp version Quick-effect'),
    ],
    seo: {
      title: 'Pâte de dévitalisation Antipulp sans arsenic | AfriSmile',
      description:
        'Pâte de dévitalisation Antipulp sans arsenic, en dose unitaire, pour enfant et adulte. Version Quick-effect disponible. Devis pour cabinets dentaires.',
    },
  },
  {
    slug: 'desocclusol',
    categorie: 'consommables',
    nom: 'Solvant de désobturation Desocclusol',
    modele: 'Desocclusol',
    accroche: 'Ramollit le ciment et la gutta-percha pour reprendre un traitement.',
    description: [
      'Desocclusol est un solvant des ciments d’obturation canalaire à l’eugénol. Il ramollit le matériau en place — y compris les cônes de gutta-percha et la gutta chaude — pour permettre la reprise de traitement.',
      'Quelques gouttes dans le canal, le temps que le ciment ramollisse, puis le matériau se retire avec les instruments habituels.',
    ],
    points: [
      'Reprise de traitement canalaire',
      'Ciments à l’eugénol',
      'Gutta-percha et gutta chaude',
      'Flacon compte-gouttes',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Solvant de ciment canalaire' },
      { label: 'Usage', value: 'Désobturation' },
      { label: 'Famille', value: 'Endodontie' },
    ],
    images: [
      img('cons-desocclusol-1', 'Flacon de solvant de désobturation Desocclusol'),
    ],
    seo: {
      title: 'Desocclusol : solvant de désobturation canalaire | AfriSmile',
      description:
        'Desocclusol, solvant des ciments canalaires à l’eugénol et de la gutta-percha, pour la reprise de traitement. Fourniture pour cabinets, sur devis.',
    },
  },
  {
    slug: 'onguent-parodontal',
    categorie: 'consommables',
    nom: 'Onguent parodontal',
    modele: 'Periodontal Ointment',
    accroche: 'Soin local des symptômes parodontaux, en seringue.',
    description: [
      'Onguent destiné au soin local des symptômes parodontaux : il s’applique dans le sillon gingival avec la seringue fournie, en complément du traitement parodontal.',
      'Le fournisseur le présente comme un produit qui aide à contrôler et prévenir les symptômes parodontaux. La composition exacte figure sur la fiche technique, communiquée avec le devis.',
    ],
    points: [
      'Application dans le sillon gingival',
      'Seringues prêtes à l’emploi',
      'En complément du traitement parodontal',
      'Marque Longly',
    ],
    specs: [
      { label: 'Marque', value: 'Longly' },
      { label: 'Type', value: 'Onguent parodontal' },
      { label: 'Conditionnement', value: 'Seringues' },
      { label: 'Famille', value: 'Parodontie' },
    ],
    images: [
      img('cons-onguent-parodontal-1', 'Seringues d’onguent parodontal Longly et leur boîte'),
    ],
    seo: {
      title: 'Onguent parodontal en seringue Longly | AfriSmile',
      description:
        'Onguent parodontal en seringue pour le soin local des symptômes gingivaux, en complément du traitement parodontal. Pour cabinets dentaires, sur devis.',
    },
  },
  {
    slug: 'canule-aspiration',
    categorie: 'consommables',
    nom: 'Canule d’aspiration jetable',
    modele: 'Saliva Ejector',
    accroche: 'L’aspiration souple qui reste en place pendant le soin.',
    description: [
      'Canule d’aspiration souple à embout recourbé, utilisée pour évacuer la salive et l’eau de refroidissement pendant les soins. Elle se cale au coin de la bouche et tient sans être maintenue.',
      'Conditionnée en sachets, à usage unique.',
    ],
    points: [
      'Embout souple recourbé',
      'Maintien sans intervention',
      'Usage unique',
      'Conditionnement en sachets',
    ],
    specs: [
      { label: 'Type', value: 'Canule d’aspiration' },
      { label: 'Usage', value: 'Évacuation de la salive pendant les soins' },
      { label: 'Conditionnement', value: 'Sachets, usage unique' },
    ],
    images: [
      img('cons-canule-aspiration-1', 'Canules d’aspiration jetables à embout recourbé'),
      img('cons-canule-aspiration-2', 'Canule d’aspiration jetable présentée sur fond blanc'),
      img('cons-canule-aspiration-3', 'Lot de canules d’aspiration jetables conditionnées en sachet'),
    ],
    seo: {
      title: 'Canule d’aspiration jetable (saliva ejector) | AfriSmile',
      description:
        'Canule d’aspiration jetable à embout recourbé pour évacuer salive et eau de refroidissement pendant les soins. Consommable pour cabinets dentaires.',
    },
  },
  {
    slug: 'scanner-intra-oral-v5',
    categorie: 'imagerie',
    nom: 'Scanner intra-oral Version 5.0',
    modele: 'Appledental — Version 5.0',
    accroche: 'Empreinte complète de l’arcade, rendu 3D en temps réel.',
    description: [
      'Le scanner intra-oral Version 5.0 est présenté par le fournisseur comme sa dernière génération d’empreinte numérique : numérisation continue de l’arcade sans interruption, assemblage automatique des images et rendu 3D en temps réel.',
      'La tête de numérisation est conçue pour un accès plus profond et limite la buée dans les zones humides. Les couleurs et les détails de texture sont restitués pour les cas de restauration, d’orthodontie et d’implantologie. Le kit est livré avec sa valise, ses embouts et son câble.',
    ],
    points: [
      'Numérisation de 5e génération',
      'Rendu 3D en temps réel, assemblage automatique',
      'Tête anti-buée, accès profond',
      'Export rapide, compatible CAO/FAO',
      'Valise, embouts et câble fournis',
    ],
    specs: [
      { label: 'Marque', value: 'Appledental' },
      { label: 'Modèle', value: 'Scanner intra-oral Version 5.0' },
      { label: 'Technologie', value: 'Numérisation 5e génération' },
      { label: 'Rendu', value: '3D en temps réel, assemblage automatique' },
      { label: 'Compatibilité', value: 'Flux numériques CAO/FAO' },
      { label: 'Applications', value: 'Couronnes, bridges, facettes, inlays et onlays, implants, orthodontie' },
    ],
    images: [
      img('img-scanner-intra-oral-v5-1', 'Scanner intra-oral Appledental version 5.0, vue de trois quarts'),
      img('img-scanner-intra-oral-v5-2', 'Kit du scanner intra-oral version 5.0 : valise, embouts et câble'),
      img('img-scanner-intra-oral-v5-3', 'Scanner intra-oral version 5.0 et son support'),
    ],
    seo: {
      title: 'Scanner intra-oral Version 5.0 Appledental | AfriSmile',
      description:
        'Scanner intra-oral Appledental Version 5.0 : empreinte complète de l’arcade, rendu 3D en temps réel, compatible CAO/FAO. Devis pour cabinets dentaires.',
    },
  },
  {
    slug: 'eco-scanner-02',
    categorie: 'imagerie',
    nom: 'Scanner intra-oral AI Eco-Scanner 02',
    modele: 'APPLEDENTAL — Eco-Scanner 02',
    accroche: '20 µm de précision, numérisation en 40 s, filtrage IA des tissus mous.',
    description: [
      'L’AI Eco-Scanner 02 numérise une arcade en 40 secondes avec une précision de 20 µm et une profondeur de scan de 23 mm. Un filtrage par intelligence artificielle retire les interférences des lèvres, de la langue et des tissus mous pendant le scan.',
      'Le calibrage est automatique et le contrôle de mouvement est intégré. La tête se branche en USB 3.0 ou Type-C, sans préchauffage, et l’embout de 20 × 17 mm est détachable pour l’entretien. Le scanner pèse 229 g.',
    ],
    points: [
      'Précision 20 µm, profondeur de scan 23 mm',
      'Numérisation en 40 s',
      'Filtrage IA des lèvres, de la langue et des tissus mous',
      'Calibrage automatique, contrôle de mouvement',
      'USB 3.0 et Type-C, câble détachable',
    ],
    specs: [
      { label: 'Marque', value: 'APPLEDENTAL' },
      { label: 'Modèle', value: 'Eco-Scanner 02' },
      { label: 'Précision', value: '20 µm' },
      { label: 'Profondeur de scan', value: '23 mm' },
      { label: 'Vitesse', value: '40 s' },
      { label: 'Dimensions', value: '264 × 37 × 46 mm' },
      { label: 'Embout', value: '20 × 17 mm' },
      { label: 'Poids', value: '229 g' },
      { label: 'Interface', value: 'USB 3.0 + Type-C' },
      { label: 'Alimentation', value: 'DC 12 V 2 A' },
    ],
    images: [
      img('img-eco-scanner-02-1', 'Scanner intra-oral Appledental AI Eco-Scanner 02 sur son socle'),
      img('img-eco-scanner-02-2', 'Scanner AI Eco-Scanner 02, vue de profil'),
    ],
    seo: {
      title: 'Scanner intra-oral AI Eco-Scanner 02 | AfriSmile',
      description:
        'Scanner intra-oral APPLEDENTAL AI Eco-Scanner 02 : précision 20 µm, scan en 40 s, filtrage IA et calibrage automatique. Devis pour cabinets dentaires.',
    },
  },
  {
    slug: 'capteur-rx-size-2',
    categorie: 'imagerie',
    nom: 'Capteur à rayons X taille 2',
    modele: 'Appledental — Size 2',
    accroche: 'La radiographie intra-orale transmise directement à l’ordinateur.',
    description: [
      'Capteur radiographique intra-oral au format taille 2, relié par câble USB à l’ordinateur du cabinet. L’image apparaît directement sur l’écran, sans développement ni numérisation de plaque.',
      'Le fournisseur le présente comme un capteur à comptage de photons, en conversion directe et sans scintillateur : résistant à l’humidité et aux chocs, pour une durée de vie allongée.',
    ],
    points: [
      'Format taille 2',
      'Comptage de photons, conversion directe',
      'Sans scintillateur',
      'Résistant à l’humidité et aux chocs',
      'Connexion USB',
    ],
    specs: [
      { label: 'Type', value: 'Capteur radiographique intra-oral' },
      { label: 'Taille', value: '2' },
      { label: 'Technologie', value: 'Comptage de photons, conversion directe, sans scintillateur' },
      { label: 'Connectique', value: 'USB' },
    ],
    images: [
      img('img-capteur-rx-size-2-1', 'Capteur à rayons X intra-oral taille 2 avec boîtier USB'),
      img('img-capteur-rx-size-2-2', 'Capteur radiologique intra-oral taille 2 et son câble'),
    ],
    seo: {
      title: 'Capteur à rayons X intra-oral taille 2 | AfriSmile',
      description:
        'Capteur radiographique intra-oral taille 2 à comptage de photons, connexion USB, image directe sur l’ordinateur du cabinet. Devis matériel dentaire.',
    },
  },

]

// --- helpers de routage / SEO ---

export const cataloguePath = '/produits'
export const categoriePathFor = (slug) => `/produits/${slug}`
export const produitPathFor = (p) => `/produits/${p.categorie}/${p.slug}`

export const categorieBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug)
export const produitBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug)
export const produitsDeCategorie = (slug) => PRODUCTS.filter((p) => p.categorie === slug)
export const produitsVedettes = () => PRODUCTS.slice(0, 6)

export function getCataloguePage(pathname) {
  if (pathname === cataloguePath) {
    return {
      path: cataloguePath,
      family: 'catalogue',
      breadcrumbName: 'Catalogue',
      titre: 'Catalogue matériel dentaire',
      sousTitre:
        'Unités dentaires, autoclaves et mobilier de cabinet — les équipements que nous livrons et installons en Afrique de l’Ouest et du Centre.',
    }
  }
  const parts = pathname.split('/').filter(Boolean) // ['produits', ...]
  if (parts[0] !== 'produits') return null

  if (parts.length === 2) {
    const categorie = categorieBySlug(parts[1])
    if (!categorie) return null
    return { path: pathname, family: 'categorie', categorie, breadcrumbName: categorie.nom }
  }

  if (parts.length === 3) {
    const categorie = categorieBySlug(parts[1])
    const produit = produitBySlug(parts[2])
    if (!categorie || !produit || produit.categorie !== categorie.slug) return null
    return { path: pathname, family: 'produit', produit, categorie, breadcrumbName: produit.nom }
  }

  return null
}

export function getAllCataloguePages() {
  return [
    { path: cataloguePath, family: 'catalogue' },
    ...CATEGORIES.map((c) => ({ path: categoriePathFor(c.slug), family: 'categorie', slug: c.slug })),
    ...PRODUCTS.map((p) => ({ path: produitPathFor(p), family: 'produit', slug: p.slug })),
  ]
}

export function catalogSeoForPath(pathname) {
  const page = getCataloguePage(pathname)
  if (!page) return null

  if (page.family === 'catalogue') {
    return {
      title: 'Catalogue matériel dentaire : unités, autoclaves | AfriSmile',
      description:
        'Catalogue AfriSmile : unités dentaires complètes, autoclaves MONA-LCD et mobilier de cabinet. Photos réelles, fiches détaillées et devis pour cabinets.',
      canonicalPath: cataloguePath,
      canonicalUrl: `https://www.afrismile.net${cataloguePath}`,
      socialImageUrl: 'https://www.afrismile.net/assets/produits/m8-pro-noir-1.jpg',
      robots: 'index,follow',
      type: 'website',
    }
  }

  if (page.family === 'categorie') {
    const c = page.categorie
    return {
      title: `${c.nom} : matériel dentaire | AfriSmile`.slice(0, 65),
      description: `${c.accroche} ${c.description}`.slice(0, 158),
      canonicalPath: page.path,
      canonicalUrl: `https://www.afrismile.net${page.path}`,
      socialImageUrl: `https://www.afrismile.net${produitsDeCategorie(c.slug)[0]?.images[0]?.src ?? '/assets/page-home.jpg'}`,
      robots: 'index,follow',
      type: 'website',
    }
  }

  const p = page.produit
  return {
    title: p.seo.title,
    description: p.seo.description,
    canonicalPath: page.path,
    canonicalUrl: `https://www.afrismile.net${page.path}`,
    socialImageUrl: `https://www.afrismile.net${p.images[0].src}`,
    robots: 'index,follow',
    type: 'product',
  }
}

export function productJsonLd(produit) {
  const url = `https://www.afrismile.net${produitPathFor(produit)}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: produit.nom,
    sku: produit.modele,
    description: produit.seo.description,
    image: produit.images.map((i) => `https://www.afrismile.net${i.src}`),
    brand: { '@type': 'Brand', name: 'AfriSmile' },
    category: categorieBySlug(produit.categorie)?.nom ?? 'Matériel dentaire',
    url,
    additionalProperty: produit.specs.map((s) => ({
      '@type': 'PropertyValue',
      name: s.label,
      value: s.value,
    })),
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'XOF',
      priceSpecification: {
        '@type': 'PriceSpecification',
        valueAddedTaxIncluded: false,
        description: 'Prix sur devis — matériel professionnel destiné aux cabinets dentaires.',
      },
      seller: { '@id': 'https://www.afrismile.net#organization' },
      url,
    },
  }
}
