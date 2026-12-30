// Pages "guides / hubs" : des pages thématiques qui regroupent plusieurs
// articles autour d'un besoin large (ex. « s'équiper pour le télétravail »).
// Elles ciblent des requêtes générales et renforcent le maillage interne.
//
// Pour ajouter un guide : ajoute une entrée ici avec ses paragraphes d'intro
// et la liste des slugs d'articles à mettre en avant. La page se génère seule.
//
// Page pilier (optionnel) : un corps éditorial en Markdown (`body`, fichier de
// src/guide-bodies/ importé en ?raw) rendu avec son sommaire, une FAQ (`faq`,
// aussi en FAQPage JSON-LD) et une balise <title> courte (`seoTitle`).

import ergonomieBureauBody from './guide-bodies/ergonomie-bureau.md?raw';
import teletravailBody from './guide-bodies/teletravail.md?raw';
import petitBureauRangementBody from './guide-bodies/petit-bureau-rangement.md?raw';

export interface Guide {
  slug: string;
  icon: string;
  title: string;
  description: string; // méta-description SEO
  intro: string[]; // paragraphes affichés en haut du guide
  articles: string[]; // slugs d'articles à regrouper (dans l'ordre souhaité)
  seoTitle?: string; // balise <title> (≤ 60 caractères) quand le H1 est plus long
  body?: string; // corps Markdown de la page pilier (## et ###), rendu après l'intro
  faq?: { question: string; answer: string }[];
}

export const guides: Guide[] = [
  {
    slug: 'teletravail',
    icon: '🏠',
    title: 'Bien s’équiper pour le télétravail',
    seoTitle: 'Télétravail : quel écran choisir, quel matériel',
    description:
      "Équiper un poste de télétravail : quel écran choisir, bureau, image et son en visio, connectique et éclairage.",
    intro: [
      "Travailler depuis chez soi demande un peu plus qu'un ordinateur portable posé sur la table de la cuisine. Un poste de télétravail bien pensé, c'est moins de fatigue en fin de journée, des visioconférences où l'on vous voit et vous entend clairement, et un espace qui se range en quelques secondes quand la journée est finie.",
      "Ce guide rassemble nos comparatifs les plus utiles pour bâtir un poste complet, étape par étape : l'écran (taille, distance, connectique), de quoi alterner assis et debout, une image et un son nets pour les réunions, la bonne connectique pour tout brancher d'un seul câble (<a href='/articles/hub-usb-c-station-accueil/'>hub USB-C ou station d'accueil</a>), et un éclairage qui ménage les yeux. Pas besoin de tout acheter d'un coup : commence par ce qui te gêne le plus au quotidien.",
    ],
    body: teletravailBody,
    faq: [
      {
        question: 'Quel écran choisir pour le télétravail ?',
        answer:
          "Un écran dont la distance et la hauteur se règlent correctement compte plus que la taille : l'INRS recommande 50 à 70 cm entre les yeux et l'écran, haut de l'écran au niveau des yeux ou juste en dessous. La diagonale se choisit ensuite selon l'activité (bureautique, montage, plusieurs fenêtres ouvertes). Pour un portable relié à un écran externe, une entrée USB-C compatible DisplayPort simplifie le branchement : image, données et jusqu'à 100 W d'alimentation sur un seul câble.",
      },
    ],
    articles: [
      'bureau-assis-debout-electrique',
      'support-ordinateur-portable-ergonomique',
      'bras-support-ecran-articule',
      'webcams-1080p-vs-4k',
      'casque-reduction-bruit-teletravail',
      'micro-usb-visioconference-podcast',
      'ring-light-eclairage-visio',
      'hub-usb-c-station-accueil',
      'lampe-bureau-led-anti-fatigue',
    ],
  },
  {
    slug: 'setup-gaming',
    icon: '🎮',
    title: 'Composer un setup gaming confortable',
    description:
      'Chaise, périphériques, écrans et rangement : le guide pour monter un setup gaming agréable sur les longues sessions, sans se ruiner.',
    intro: [
      "Un bon setup gaming, ce n'est pas qu'une question de puissance : c'est surtout du confort sur la durée. Les longues sessions révèlent vite les mauvais choix : une chaise qui fait mal au dos, des câbles qui s'emmêlent, un écran mal placé qui force la nuque.",
      "On a réuni ici les comparatifs qui comptent pour un poste où l'on passe des heures : de quoi bien s'asseoir, taper et viser, positionner ses écrans, et garder un bureau net. L'objectif : un espace où l'on se sent bien manette ou souris en main, pas seulement une vitrine.",
      'Ce guide couvre les périphériques autour du PC. Pour la tour elle-même (processeur, carte graphique, RAM et le reste), direction notre <a href="/guide-pc-gaming/">guide PC gaming pièce par pièce</a>, avec des configurations complètes selon le budget.',
    ],
    articles: [
      'quelle-config-pc-gaming-choisir',
      'cout-reel-setup-gaming-complet',
      'meilleures-chaises-gaming',
      'souris-gaming-pour-le-travail',
      'claviers-mecaniques-silencieux',
      'bras-support-ecran-articule',
      'rangement-cables-bureau',
      'tapis-souris-xxl-bureau',
      'black-friday-setup-bureau-gaming',
    ],
  },
  {
    slug: 'ergonomie-bureau',
    icon: '💪',
    title: "L'ergonomie au bureau : régler son poste pas à pas",
    seoTitle: "L'ergonomie au bureau : régler son poste sans douleur",
    description:
      "L'ergonomie au bureau en un guide : chaise, hauteur du bureau, écran, clavier, souris, lumière et pauses. Les bons réglages, puis le matériel utile.",
    intro: [
      "L'ergonomie au bureau, c'est l'art de régler ton poste pour qu'il s'adapte à toi, et pas l'inverse. Passer plusieurs heures par jour au même endroit finit par se sentir : bas du dos qui tire, poignets endoloris, nuque raide, yeux fatigués en fin d'après-midi. La plupart de ces gênes se préviennent avec de bons réglages, puis, seulement si besoin, avec un accessoire bien choisi.",
      "Ce guide fait le tour du sujet, élément par élément : la chaise, la hauteur du bureau, l'écran, le clavier et la souris, la lumière, les pauses. Chaque partie résume l'essentiel et renvoie vers l'article ou l'outil qui détaille le point, avec ses sources.",
    ],
    body: ergonomieBureauBody,
    faq: [
      {
        question: "Par quoi commencer pour améliorer l'ergonomie de mon bureau ?",
        answer:
          "Par les réglages gratuits, dans cet ordre : l'écran (haut au niveau des yeux, à une longueur de bras), le clavier et la souris (avant-bras horizontaux, coudes à environ 90°), puis la chaise (pieds à plat, 2 à 3 doigts entre l'arrière du genou et le bord du siège). Un accessoire ne vient qu'ensuite, pour combler un écart précis.",
      },
      {
        question: 'Quelle est la bonne hauteur de bureau ?',
        answer:
          "Celle qui met tes avant-bras à l'horizontale, coudes à environ 90°, épaules relâchées. Les bureaux du commerce mesurent presque tous 74 cm, une hauteur pensée pour une personne d'environ 1,78 m. Notre calculateur de hauteur de bureau donne ton repère à partir de ta taille, en position assise et debout.",
      },
      {
        question: "À quelle distance et à quelle hauteur placer l'écran ?",
        answer:
          "À environ une longueur de bras, soit 50 à 70 cm des yeux, bien en face de toi. Le haut de l'écran arrive à hauteur des yeux ou juste en dessous, jamais plus bas, et l'écran se place perpendiculaire aux fenêtres pour éviter les reflets.",
      },
      {
        question: 'Faut-il un bureau assis-debout pour être bien installé ?',
        answer:
          "Non. Un bureau fixe bien réglé corrige déjà l'essentiel des problèmes de posture. Le bureau assis-debout apporte un plus : il rend l'alternance facile. Le but n'est pas de rester debout, mais de changer de position souvent ; l'INRS conseille de se lever et de bouger quelques minutes, idéalement toutes les 30 minutes.",
      },
    ],
    articles: [
      'bien-regler-chaise-ecran-ergonomie-gratuite',
      'meilleures-chaises-gaming',
      'coussin-lombaire-chaise-bureau',
      'coussin-assise-ergonomique-coccyx',
      'chaise-bureau-sans-accoudoirs-petit-espace',
      'tabouret-assis-debout-siege-selle-bureau',
      'bureau-assis-debout-electrique',
      'repose-pieds-ergonomique-bureau',
      'bras-support-ecran-articule',
      'support-ordinateur-portable-ergonomique',
      'clavier-compact-tkl-sans-pave-numerique',
      'souris-ergonomique-verticale',
      'trackball-vs-souris-classique-poignet',
      'clavier-ergonomique-separe',
      'repose-poignet-clavier-souris',
      'lampe-bureau-led-anti-fatigue',
    ],
  },
  {
    slug: 'mal-de-dos',
    icon: '🦴',
    title: 'Mal de dos au bureau : soulager et prévenir',
    description:
      "Bas du dos douloureux en fin de journée ? Le guide des accessoires qui soulagent vraiment : soutien lombaire, assise, bureau assis-debout et bons réglages.",
    intro: [
      "Le mal de dos est la gêne numéro un des postes assis. Après quelques heures, le bas du dos tire, on s'avachit, et la douleur s'installe jour après jour. La cause est presque toujours la même : une assise qui ne soutient pas la courbe naturelle du dos et une position figée trop longtemps.",
      "Inutile de tout changer. Un bon soutien lombaire, une assise qui répartit la pression, la possibilité d'alterner assis et debout, et surtout de bons réglages de départ suffisent à faire une vraie différence. Ce guide réunit nos comparatifs classés du geste gratuit à l'équipement, à piocher selon ce qui te fait le plus mal.",
    ],
    articles: [
      'bien-regler-chaise-ecran-ergonomie-gratuite',
      'coussin-lombaire-chaise-bureau',
      'coussin-assise-ergonomique-coccyx',
      'bureau-assis-debout-electrique',
      'tabouret-assis-debout-siege-selle-bureau',
      'repose-pieds-ergonomique-bureau',
      'meilleures-chaises-gaming',
    ],
  },
  {
    slug: 'douleurs-poignet',
    icon: '🖐️',
    title: 'Douleurs au poignet et à la main : quoi changer',
    description:
      "Poignet qui chauffe, engourdissements, tendinite naissante : le guide des souris, claviers et repose-poignets qui soulagent les mains à l'ordinateur.",
    intro: [
      "Souris et clavier sont sous nos mains toute la journée, et ce sont eux qui déclenchent le plus de troubles musculo-squelettiques : poignet qui chauffe, picotements dans les doigts, avant-bras tendu. Le coupable habituel, c'est une main pliée ou tordue des heures durant dans une position que le corps n'aime pas.",
      "La solution passe rarement par un seul produit miracle, mais par un geste plus naturel : un poignet droit, une main moins crispée, moins de trajets inutiles. Ce guide compare les formats qui y aident vraiment (souris verticale, trackball, clavier séparé, repose-poignet) avec, pour chacun, à qui il s'adresse et ses limites.",
    ],
    articles: [
      'souris-ergonomique-verticale',
      'trackball-vs-souris-classique-poignet',
      'repose-poignet-clavier-souris',
      'clavier-ergonomique-separe',
      'clavier-compact-tkl-sans-pave-numerique',
    ],
  },
  {
    slug: 'petit-bureau-rangement',
    icon: '📦',
    title: 'Petit bureau : gagner de la place et ranger',
    description:
      "Bureau petit espace : quelle taille viser, comment libérer le plateau et travailler au calme. Format compact, rangement et gestion des câbles.",
    intro: [
      "Sur un petit bureau, chaque centimètre compte. Un plateau encombré, des câbles qui pendent et un clavier trop large finissent par gêner la souris, la concentration et l'envie de s'y installer. Le problème n'est pas la taille du bureau, mais la façon dont l'espace est occupé.",
      "L'idée : choisir du matériel qui prend moins de place, sortir le superflu du plateau et discipliner les câbles une bonne fois. Ce guide réunit nos comparatifs orientés gain de place (format compact, rangement sous le bureau, connectique tout-en-un) pour transformer un coin étroit en poste net et agréable.",
    ],
    body: petitBureauRangementBody,
    faq: [
      {
        question: 'Quelle taille de bureau choisir pour un petit espace ?',
        answer:
          "L'INRS recommande un plan de travail de 80 cm de profondeur et 160 cm de largeur minimum pour un poste sur écran, mais cette largeur se réduit rarement sans problème sur un petit espace : garde la profondeur (elle fixe la distance à l'écran) et compense le manque de largeur en sortant du plateau tout ce qui peut aller ailleurs (câbles, imprimante, dossiers).",
      },
    ],
    articles: [
      'chaise-bureau-sans-accoudoirs-petit-espace',
      'clavier-compact-tkl-sans-pave-numerique',
      'caisson-rangement-sous-bureau',
      'rangement-cables-bureau',
      'hub-usb-c-station-accueil',
      'support-ordinateur-portable-ergonomique',
      'tapis-souris-xxl-bureau',
    ],
  },
  {
    slug: 'clavier-souris-webcam-casque',
    icon: 'keyboard',
    title: 'Clavier, souris, webcam et casque',
    seoTitle: 'Clavier, souris, webcam, casque : choisir et dépanner',
    description:
      "Clavier silencieux ou compact, souris verticale, webcam, casque et micro pour la visio : nos comparatifs et nos fiches de dépannage pour les périphériques du bureau.",
    intro: [
      "Les périphériques sont ce que tu touches toute la journée : un clavier trop bruyant, une souris qui force le poignet ou un micro qui grésille en visio se remarquent tout de suite. Ce sont aussi les achats les plus simples à améliorer sans changer tout le poste.",
      "Ce guide regroupe nos comparatifs par périphérique et nos fiches de dépannage quand un clavier, une souris, une webcam ou un micro ne répond plus comme prévu.",
    ],
    articles: [
      'claviers-mecaniques-silencieux',
      'clavier-compact-tkl-sans-pave-numerique',
      'clavier-ergonomique-separe',
      'souris-ergonomique-verticale',
      'souris-sans-fil-silencieuse',
      'trackball-vs-souris-classique-poignet',
      'webcams-1080p-vs-4k',
      'casque-reduction-bruit-teletravail',
      'casque-filaire-vs-sans-fil-teletravail',
      'micro-usb-visioconference-podcast',
      'pave-numerique-ne-fonctionne-plus',
      'souris-qui-bouge-toute-seule',
      'clavier-pc-portable-ne-fonctionne-plus',
      'webcam-ne-fonctionne-pas-windows-11',
      'micro-trop-faible-windows-11',
    ],
  },
  {
    slug: 'ecrans-connectique',
    icon: 'pc-gaming',
    title: 'Écrans, HDMI et connectique USB',
    seoTitle: 'Écran non détecté, HDMI, USB-C : le guide connectique',
    description:
      "Écran qui ne s'allume pas, deuxième écran non détecté, station d'accueil, hub et port USB-C : diagnostiquer et brancher correctement écrans et périphériques.",
    intro: [
      "Entre l'ordinateur et l'écran, il y a souvent un câble, un adaptateur ou une station d'accueil, et chaque maillon peut faire échouer la connexion. Avant d'accuser l'écran, il vaut presque toujours la peine de vérifier la chaîne de bout en bout.",
      "Ce guide réunit nos diagnostics d'écran et nos fiches sur la connectique : HDMI, station d'accueil, hubs USB-A et USB-C, et le choix d'un bras d'écran pour bien placer le tout.",
    ],
    articles: [
      'deuxieme-ecran-non-detecte-hdmi',
      'station-accueil-ne-detecte-pas-ecran',
      'ecran-pc-ne-s-allume-pas-demarrage',
      'ecran-pc-noir-par-intermittence',
      'port-usb-c-ne-fonctionne-plus',
      'hub-usb-c-station-accueil',
      'hub-usb-a-multiport-vieux-peripheriques',
      'bras-support-ecran-articule',
    ],
  },
];
