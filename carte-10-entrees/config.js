/* =========================================================
   CONFIG · Carte 10 entrées Noël (offres.harmony.ch/carte-10-entrees)
   Tout le contenu de la page vient d'ici : textes, dates, produit, visuels, thème.
   Dupliquée depuis /blackfriday. Une seule « formule » : la carte 10 entrées.

   Sources : procédure MAW du 30.11.2026 (Gwen), mail process d'Axelle du 03.12.2026,
   visuels Meta (« VALEUR : 325.- »), PDF cadeau « Carte cadeau 10 entrées ».

   Rappels de rédaction (cahier des charges) :
   vouvoiement, boutons à la 1re personne, prix au format "CHF 199.–",
   "club" (jamais "salle"), "Canton de Genève / de Vaud", pas de tiret cadratin.
   Un texte qui contient "[À " est surligné sur la page (contenu en attente).
   ========================================================= */
window.OFFRE = {
  slug: 'carte-10-entrees',                  // = nom du dossier et de l'URL
  nom: 'Carte 10 entrées Noël',
  theme: 'noel',

  utmCampaign: 'offre_carte_10_noel',
  gtmEvent: 'offre_cta_click',

  /* Dates · heure de Zurich (+01:00). Vente jusqu'au 31.12.2026 (procédure MAW). */
  dates: {
    ouverturePublique: '2026-12-03T00:00:00+01:00', // bandeau + compte à rebours
    fin:               '2026-12-31T23:59:59+01:00'  // après : CTA masqués
  },

  checkoutUrl: 'https://souscription.harmony.ch/paiement/?add-to-cart=',

  visuels: {
    hero: 'images/hero-carte.jpg',          // même photo que la page « aucune offre en cours » (/)
    heroAlt: 'Membres Harmony dans un club',
    final: 'images/final-carte.jpg',
    finalAlt: 'Cours collectif dans un club Harmony'
  },

  liens: {
    conditions:      'https://souscription.harmony.ch/termes-et-conditions/',
    mentionsLegales: 'https://www.harmony.ch/mentions-legales',
    confidentialite: 'https://www.harmony.ch/politique-de-confidentialite',
    contactEmail:    'info@harmony.ch'
  },

  bandeau: { titre: 'Offre de Noël', texte: 'Fin de l\'offre dans' },

  hero: {
    titre: 'Carte 10 entrées, pour vous ou pour offrir',
    prix: 'CHF 199.–',
    sousTitre: '10 entrées dans les 9 clubs Harmony des cantons de Genève et de Vaud, à utiliser en 3 mois. Une valeur de CHF 325.–',
    cta: 'Je commande la carte'
  },

  topbarCta: 'Je commande',

  /* Visuel de la carte (hero + bloc d'achat), repris du PDF cadeau */
  carteCadeau: {
    surtitre: 'Carte cadeau Harmony',
    unite: 'entrées',
    sousTitre: 'Tous clubs · Fitness & wellness',
    offertA: 'Offert à'
  },

  pourQui: {
    items: [
      { titre: 'Pour vous',
        texte: 'Venez quand vous voulez, sans abonnement. 10 séances à votre rythme, dans le club qui vous arrange ce jour-là.',
        image: 'images/pourvous.jpg',
        alt: 'Cours collectif dans un club Harmony',
        cta: 'Je la prends pour moi', pour: 'moi' },
      { titre: 'Pour offrir',
        texte: 'Un cadeau bien-être à glisser sous le sapin. Indiquez que c\'est un cadeau au moment de la commande, et vous recevez par e-mail un PDF à imprimer, sur lequel vous inscrivez le nom de la personne.',
        note: 'PDF à imprimer envoyé par e-mail',
        cta: 'J\'offre la carte', pour: 'cadeau' }
    ]
  },

  etapes: {
    titre: 'Comment ça marche',
    items: [
      { quand: 'Aujourd\'hui',
        titre: 'Vous commandez en ligne',
        texte: 'Choisissez le club de retrait et payez en une fois, par carte ou TWINT.' },
      { quand: 'Tout de suite',
        titre: 'Vous recevez la confirmation',
        texte: 'Par e-mail. Pour un cadeau, elle contient le PDF à imprimer et à glisser sous le sapin.' },
      { quand: 'Jusqu\'au 15 janvier 2027',
        titre: 'La carte s\'active en club',
        texte: 'Présentez l\'e-mail ou le PDF à l\'accueil du club choisi.' },
      { quand: 'Pendant 3 mois',
        titre: '10 entrées, dans les 9 clubs',
        texte: 'Plateau, wellness et cours collectifs, au rythme de chacun.' }
    ]
  },

  offreSection: {
    titre: 'La carte 10 entrées',
    inclus: [
      '10 entrées, valables 3 mois après activation',
      'Les 9 clubs Harmony, à Genève et dans le canton de Vaud',
      'Plateau fitness, espaces wellness et cours collectifs',
      'Espaces aquatiques dans les clubs Premium',
      'À activer au plus tard le 15 janvier 2027'
    ],
    valeur: 'Valeur CHF 325.–'
  },

  reassurance: 'Paiement sécurisé en une fois, par carte ou TWINT.',
  tagDiff: 'Premium',

  /* Clubs du PDF cadeau (9 clubs Essential et Premium). Pâquis (Gym) n'y figure pas. */
  clubs: [
    { nom: 'Eaux-Vives',          categorie: 'essential', canton: 'Genève', lat: 46.2021, lon: 6.1606 },
    { nom: 'Blandonnet',          categorie: 'essential', canton: 'Genève', lat: 46.2213, lon: 6.0972 },
    { nom: 'Meyrin',              categorie: 'essential', canton: 'Genève', lat: 46.2219, lon: 6.0665 },
    { nom: 'Versoix',             categorie: 'essential', canton: 'Genève', lat: 46.2750, lon: 6.1673 },
    { nom: 'La Praille',          categorie: 'premium',   canton: 'Genève', lat: 46.1796, lon: 6.1272 },
    { nom: 'Veyrier',             categorie: 'premium',   canton: 'Genève', lat: 46.1668, lon: 6.1808 },
    { nom: 'Signy',               categorie: 'essential', canton: 'Vaud',   lat: 46.3973, lon: 6.2060 },
    { nom: 'Gland',               categorie: 'essential', canton: 'Vaud',   lat: 46.4159, lon: 6.2792 },
    { nom: 'Denges',              categorie: 'premium',   canton: 'Vaud',   lat: 46.5272, lon: 6.5429 }
  ],
  /* Catégories affichées « Essential » dans la liste des clubs (les autres portent l'étiquette Premium) */
  baseCategories: ['gym', 'essential'],

  carte: {
    image: 'images/carte-leman.svg',
    lon0: 6.02, lon1: 6.60, lat0: 46.145, lat1: 46.555,
    libelles: [
      { texte: 'Canton de Genève', lat: 46.151, lon: 6.030 },
      { texte: 'Canton de Vaud',   lat: 46.470, lon: 6.150 },
      { texte: 'Léman',            lat: 46.400, lon: 6.400 }
    ]
  },

  formules: [
    {
      id: 'carte',
      produitId: '64248',                    // Carnet 10 entrées Noël - Fitness (WooCommerce)
      titre: 'Carte 10 entrées',
      badge: 'Pour vous ou pour offrir',
      categories: ['gym', 'essential', 'premium'],
      accroche: '10 séances à votre rythme, dans le club qui vous arrange.',
      resume: '10 entrées, 9 clubs',
      prix: 'CHF 199.–',
      duree: '3 mois',
      pourPrix: 'les 10 entrées',
      sousPrix: 'Valeur CHF 325.–. Paiement en une fois.',
      inclus: {
        entrees: '10', fitness: true, wellness: true, cours: true, aqua: true,
        activation: '15.01.2027'
      },
      cta: 'Je commande la carte'
    }
  ],

  dansLesClubs: {
    titre: 'Dans les clubs',
    photos: [
      { image: 'images/gallery-fitness.jpg', titre: 'Plateau fitness',
        texte: 'Cardio, renforcement musculaire et accompagnement par nos coachs.',
        alt: 'Coach accompagnant un membre sur le plateau fitness Harmony' },
      { image: 'images/gallery-aquatiques.jpg', titre: 'Espaces aquatiques', premium: true,
        texte: 'Bassins, aquagym et aquabike.',
        alt: 'Coach animant un cours d\'aquagym dans la piscine Harmony' },
      { image: 'images/gallery-wellness.jpg', titre: 'Espaces wellness',
        texte: 'Sauna et hammam pour récupérer après l\'effort.',
        alt: 'Espace wellness sauna Harmony Fitness' }
    ],
    notePremium: 'Dans les clubs Premium'
  },

  coursSection: {
    titre: 'Cours collectifs : un aperçu',
    sousTitre: 'Quelques-uns des cours accessibles avec votre carte, parmi bien d\'autres. Le planning varie d\'un club à l\'autre.',
    plusLabel: 'et d\'autres',
    legendePremium: 'Uniquement dans les clubs Premium',
    groupes: [
      { objectif: 'Se renforcer et sculpter', cours: [
        { nom: 'Les Mills Body Pump' }, { nom: 'Pilates' }, { nom: 'Les Mills Shapes' }, { nom: 'Cardio Sculpt' } ] },
      { objectif: 'Se dépenser', cours: [
        { nom: 'HIIT' }, { nom: 'Boxe' }, { nom: 'Indoor Cycling' }, { nom: 'Aqua Bike', premium: true }, { nom: 'Aqua Gym', premium: true } ] },
      { objectif: 'Se dépasser', cours: [
        { nom: 'Hybrid Training by Harmony' }, { nom: 'Les Mills Grit', premium: true } ] },
      { objectif: 'Danser', cours: [
        { nom: 'Zumba' }, { nom: 'All Styles Dance' }, { nom: 'Aqua Zumba', premium: true } ] },
      { objectif: 'Bouger mieux et soulager son dos', cours: [
        { nom: 'Mobilité Stretching' }, { nom: 'Gym Douce Dos' }, { nom: 'Move & Mind' } ] },
      { objectif: 'Se détendre', cours: [
        { nom: 'Yoga' }, { nom: 'Cours Zen' }, { nom: 'Sophrologie Stretching' }, { nom: 'Air Yoga', premium: true } ] }
    ],
    note: 'Ce n\'est qu\'un aperçu : tous les cours et leurs horaires sont dans le planning de chaque club.'
  },

  clubsSection: {
    titre: 'Les clubs Harmony',
    legendeEssential: 'Inclus avec votre carte',
    legendePremium: 'Inclus aussi, avec les espaces aquatiques'
  },

  faqTitre: 'Questions fréquentes',
  faq: [
    { q: 'Jusqu\'à quand puis-je acheter la carte ?',
      r: 'Jusqu\'au jeudi 31 décembre 2026 à 23h59, en ligne ou à l\'accueil de nos clubs.' },
    { q: 'Comment offrir la carte ?',
      r: 'Au moment de la commande, indiquez que c\'est un cadeau et renseignez le prénom, le nom et le téléphone de la personne. Vous recevez par e-mail un PDF à imprimer : il ne reste qu\'à y inscrire son nom et à l\'offrir.' },
    { q: 'Comment récupérer la carte ?',
      r: 'Vous choisissez un club de retrait lors de la commande. La personne qui utilise la carte s\'y présente avec l\'e-mail de confirmation ou le PDF pour l\'activer et recevoir sa carte de membre.' },
    { q: 'Quand activer la carte, et combien de temps est-elle valable ?',
      r: 'La carte est à activer au plus tard le 15 janvier 2027. Elle est ensuite valable 3 mois pour utiliser les 10 entrées.' },
    { q: 'Dans quels clubs puis-je l\'utiliser ?',
      r: 'Dans les 9 clubs Harmony des cantons de Genève et de Vaud, y compris les clubs Premium et leurs espaces aquatiques.' },
    { q: 'Puis-je payer en plusieurs fois ?',
      r: 'Non, la carte se paie en une fois, par carte bancaire ou TWINT.' },
    { q: 'Je suis déjà membre, je peux en profiter ?',
      r: 'Oui, la carte est ouverte à tout le monde, membres compris.' }
  ],

  final: {
    titre: 'Le cadeau de Noël qui fait du bien',
    texteAvantPublic: 'La carte 10 entrées à CHF 199.– est en vente jusqu\'au 31 décembre.',
    textePublic: 'La carte 10 entrées à CHF 199.– est en vente jusqu\'au 31 décembre.',
    cta: 'J\'offre la carte'
  },

  termine: {
    titre: 'L\'offre carte 10 entrées est terminée',
    texte: 'Merci pour votre intérêt. Retrouvez toutes nos formules sur harmony.ch.',
    lien: 'https://www.harmony.ch/'
  },

  compteRebours: 'Fin de l\'offre dans',

  mentions: 'Carte 10 entrées en vente jusqu\'au 31 décembre 2026 sur offres.harmony.ch et dans les clubs Harmony. À activer au plus tard le 15 janvier 2027, valable 3 mois. Paiement en une fois, sans renouvellement. Offre sous conditions, non cumulable.'
};
