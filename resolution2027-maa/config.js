/* =========================================================
   CONFIG · Offre Résolutions 2027 MAA (offres.harmony.ch/resolution2027-maa)
   Tout le contenu de la page vient d'ici : textes, dates, produits, visuels, thème.
   Dupliquée depuis /blackfriday-maa (contenu, charte MAA), avec la mise en page de la landing
   Fitness /resolution2027 (thème 'rentree' : hero, header logo seul, chronos sans secondes, temps forts).
   C'est une remise de CHF 250.– sur les abonnements annuels MAA adultes, pas une formule spéciale.

   Après chaque modification de ce fichier : incrémenter ?v=N sur config.js dans index.html.

   Rappels de rédaction (brief) :
   vouvoiement, boutons à la 1re personne, prix au format "CHF 749.–",
   pas de tiret cadratin, prix barré dans les cartes, comme la landing Fitness (demande de Hugo, déc. 2026).
   Mensualités HeyLight : toujours "12x CHF 62.–", jamais "CHF 62.– par mois".
   Kobe (titres) toujours en capitales. Pas de flèche dans les boutons.
   "Gym by Harmony" (aux Pâquis), jamais "Gym-Pâquis". Ne jamais parler du parrainage.
   Un texte qui contient "[À " est surligné sur la page (contenu en attente).
   ========================================================= */
window.OFFRE = {
  slug: 'resolution2027-maa',               // = nom du dossier et de l'URL (offres.harmony.ch/resolution2027-maa)
  nom: 'Offre Résolutions 2027 MAA',
  theme: 'rentree',

  utmCampaign: 'offre_resolution2027_maa',
  gtmEvent: 'offre_cta_click',               // dataLayer · clic sur un bouton d'achat (formule : one_maa / full_maa / full_harmony_maa)

  /* Dates · heure de Zurich (+01:00). Lancement le lundi 21 décembre 2026 à 10h,
     fin le lundi 1er février 2027 à 23h59. Début d'abonnement au plus tard le 28 février 2027. */
  dates: {
    ouverturePublique: '2026-12-21T10:00:00+01:00',
    fin:               '2027-02-01T23:59:59+01:00'  // après : CTA masqués
  },

  /* Temps forts de fin d'offre · les textes changent tout seuls à la date indiquée (heure de Zurich). */
  moments: [
    { debut: '2027-01-25T00:00:00+01:00', badge: 'Derniers jours', bandeau: 'Derniers jours',
      finalTitre: 'Derniers jours : l\'offre se termine le 1er février' },
    { debut: '2027-02-01T00:00:00+01:00', badge: 'Dernier jour', bandeau: 'Dernier jour, fin ce soir à 23h59',
      finalTitre: 'Dernier jour : l\'offre se termine ce soir à 23h59' }
  ],

  /* Lien d'achat : /paiement/ (checkout direct, comme la landing Fitness) */
  checkoutUrl: 'https://souscription.harmony.ch/paiement/?add-to-cart=',

  visuels: {
    hero: 'images/hero-resolution-maa.jpg',   // affiche MAA rentrée : coach et combattant en garde sur les tapis bleus · mobile : hero-resolution-mobile.jpg
    heroPosition: '50% 30%',
    heroAlt: 'Coach de la Martial Arts Academy face à un combattant en garde, gants et protège-tibias, sur les tapis bleus de l\'Academy',
    final: 'images/final-resolution-maa.jpg', // fond du bloc final, sous un voile noir · vide = dégradé noir
    finalAlt: 'Entraînement de sports de combat sur les tapis de la Martial Arts Academy'
  },

  liens: {
    conditions:      'https://souscription.harmony.ch/maa-termes-et-conditions/',   // CGV MAA (nouvel onglet) · [ancre de la partie Résolutions 2027 à ajouter]
    mentionsLegales: 'https://www.maa-academy.ch/mention-legal',
    confidentialite: 'https://www.harmony.ch/politique-de-confidentialite'
  },

  contact: {
    nom: 'Martial Arts Academy Geneva',
    sousTitre: 'Cours collectifs MAA',
    adresse: 'Rue Jean-Charles-Amat 12a',
    ville: '1202 Genève',
    horaires: [
      { jours: 'Lundi au vendredi', heures: '11h00 à 21h00' },
      { jours: 'Samedi',            heures: '9h00 à 14h00' }
    ]
  },

  /* Bandeau fixé en haut, avec le décompte jusqu'à la fin de l'offre */
  bandeau: { titre: 'Offre Résolutions 2027', texte: 'Fin de l\'offre dans' },

  hero: {
    badgeSaison: 'Offre Résolutions 2027',     // pastille bleu nuit (hero et bloc final)
    surtitre: '',
    prix: '-250 CHF',
    titre: 'sur votre abonnement annuel aux sports de combat',
    prixLigne: 'Dès CHF 749.– l\'année|ou 12x CHF 62.– sans\u00a0frais\u00a0avec\u00a0HeyLight',
    sousTitre: 'Martial Arts Academy, 7 disciplines, tous niveaux. Gym by Harmony inclus.',
    reassurance: 'Aux Pâquis, rue Jean-Charles-Amat 12a, Genève',   // sous le bouton
    cta: 'Je choisis ma formule',
    recapTitre: 'Trois formules, -250 CHF'      // encart masqué dans ce thème
  },

  topbarCta: 'Je choisis ma formule',

  formulesSection: {
    titre: 'Choisissez votre formule',
    sousTitre: 'Trois formules annuelles, avec l\'accès au club de fitness Gym by Harmony dans les trois.'
  },

  reassurance: 'Paiement sécurisé.',   // sous chaque bouton d'achat (12x HeyLight déjà indiqué sous le prix)

  formules: [
    {
      id: 'one_maa',
      produitId: '55869',                   // ONE MAA rentrée (WooCommerce · 749, 12 mois) · à renommer OFFRE RÉSOLUTIONS 2027 ONE MAA
      titre: 'ONE MAA',
      badge: '',
      accroche: 'Pour progresser dans la discipline de votre choix.',
      resume: 'CHF 749.–, 1 discipline',
      prix: 'CHF 749.–',
      prixBarre: 'CHF 999.–',
      duree: '',                            // durée affichée une seule fois, dans l'encadré « Durée »
      faits: [
        { label: 'Durée', valeur: '12', unite: 'mois' },
        { label: 'Disciplines', valeur: '1', unite: 'au choix', pastilles: 1 }
      ],
      sousPrix: 'ou 12x CHF 62.– sans frais avec HeyLight',
      puces: [
        { texte: 'Tous les cours collectifs de votre discipline, parmi les 7', diff: true },
        'Le club de fitness Gym by Harmony, dans la même rue : musculation, cardio, poids libres et street workout'
      ],
      cta: 'Je m\'abonne'
    },
    {
      id: 'full_maa',
      produitId: '55870',                   // Full MAA rentrée (WooCommerce · 1249, 12 mois) · à renommer OFFRE RÉSOLUTIONS 2027 FULL MAA
      titre: 'FULL MAA',
      badge: '',
      accroche: 'Toutes les disciplines de l\'Academy, pour varier vos entraînements.',
      resume: 'CHF 1\'249.–, 7 disciplines',
      prix: 'CHF 1\'249.–',
      prixBarre: 'CHF 1\'499.–',
      duree: '',                            // durée affichée une seule fois, dans l'encadré « Durée »
      faits: [
        { label: 'Durée', valeur: '12', unite: 'mois' },
        { label: 'Disciplines', valeur: '7', unite: 'sur 7', pastilles: 7 }
      ],
      sousPrix: 'ou 12x CHF 104.– sans frais avec HeyLight',
      puces: [
        { texte: 'Tous les cours collectifs des 7 disciplines', diff: true },
        'Le club de fitness Gym by Harmony, dans la même rue : musculation, cardio, poids libres et street workout'
      ],
      cta: 'Je m\'abonne'
    },
    {
      id: 'full_harmony_maa',
      produitId: '55866',                   // Full HARMONY MAA rentrée (WooCommerce · 1349, 12 mois) · à renommer OFFRE RÉSOLUTIONS 2027 FULL HARMONY MAA
      titre: 'FULL HARMONY MAA',
      badge: 'MAA + Harmony Fitness',
      accroche: 'Toute la MAA, et tous les clubs Harmony Fitness en plus.',
      resume: 'CHF 1\'349.–, MAA + clubs Fitness',
      prix: 'CHF 1\'349.–',
      prixBarre: 'CHF 1\'599.–',
      duree: '',                            // durée affichée une seule fois, dans l'encadré « Durée »
      faits: [
        { label: 'Durée', valeur: '12', unite: 'mois' },
        { label: 'Disciplines', valeur: '7', unite: 'sur 7', pastilles: 7 }
      ],
      sousPrix: 'ou 12x CHF 112.– sans frais avec HeyLight',
      puces: [
        { texte: 'Tous les cours collectifs des 7 disciplines', diff: true },
        { texte: 'Tous les clubs Harmony Fitness à Genève et Vaud, cours collectifs compris', diff: true },
        { texte: '6 séances de coaching sur l\'année', diff: true },
        'Le club de fitness Gym by Harmony, dans la même rue : musculation, cardio, poids libres et street workout'
      ],
      cta: 'Je m\'abonne'
    }
  ],

  /* Disciplines adultes · menu actuel de maa-academy.ch (sans lien : la landing ne mène qu'au checkout) */
  disciplinesSection: {
    titre: 'Les disciplines de l\'Academy',
    sousTitre: 'Sept disciplines pour adultes, tous niveaux.',
    // Dernière case de la grille : ce que chaque formule donne (même ordre que "formules")
    notes: [
      'ONE MAA : une discipline, que vous choisissez au centre.',
      'FULL MAA et FULL HARMONY MAA : tous les cours collectifs de la MAA, toutes disciplines.'
    ]
  },
  disciplines: [   // descriptions reprises des pages disciplines de maa-academy.ch
    { nom: 'MMA',            texte: 'Le sport de combat complet : debout, au corps à corps et au sol.' },
    { nom: '100% Féminin',   texte: 'Les sports de combat entre femmes, tous niveaux, dans un cadre bienveillant.' },
    { nom: 'Boxe Anglaise',  texte: 'Le combat aux poings : technique, cardio et sens de la mesure.' },
    { nom: 'Boxe Thaï',      texte: 'L\'art des huit membres : poings, pieds, genoux et coudes, avec saisies et corps à corps.' },
    { nom: 'Lutte',          texte: 'Contrôle, projections et immobilisations, sans frappe.' },
    { nom: 'Grappling',      texte: 'La lutte au sol, sans frappe, jusqu\'à la soumission.' },
    { nom: 'Cardio Boxing',  texte: 'Les techniques de la boxe et le cardio-training, accessibles à tous.' }
  ],

  gym: {
    surtitre: 'Club de fitness aux Pâquis',
    titre: 'Le Gym by Harmony inclus',
    chiffre: '',                            // grand chiffre facultatif (vide = non affiché)
    chiffreLabel: '',                       // petit texte à côté du chiffre (facultatif)
    texte: 'Le Gym by Harmony est un club de fitness aux Pâquis, dédié à la musculation, avec zone cardio, zone poids libres et street workout. Il se trouve dans la même rue que l\'Academy, pour travailler votre condition physique entre deux entraînements.',
    zones: ['Zone cardio', 'Zone poids libres', 'Street workout']
  },

  /* Carte du quartier · fond SVG généré depuis OpenStreetMap (rues, bâtiments, rue Jean-Charles-Amat en évidence).
     L'emprise et l'échelle doivent rester celles utilisées pour générer images/carte-paquis.svg. */
  carte: {
    image: 'images/carte-paquis.svg',
    lon0: 6.1444, lon1: 6.1512, lat0: 46.2128, lat1: 46.2164, echelle: 100000,
    rue: { texte: 'Rue Jean-Charles-Amat', angle: 32 },   // nom de la rue, posé le long de la rue (ordinateur)
    // cote : position de l'étiquette ('haut' | 'bas' | 'gauche' | 'droite'), sur mobile toujours au-dessus ou en dessous
    lieux: [
      { nom: 'Gym by Harmony', detail: 'Club de fitness, n° 17', logo: 'images/logo-harmony.png',
        lat: 46.2148056, lon: 6.1471820, cote: 'haut' },
      { nom: 'Martial Arts Academy', detail: 'N° 12a', logo: 'images/logo-maa.svg',
        lat: 46.2144176, lon: 6.1484321, cote: 'droite' }
    ],
    legende: 'Rue Jean-Charles-Amat : environ 100 m à pied.',
    credit: 'Fond de carte © OpenStreetMap.'
  },

  infosTitre: 'Infos pratiques',
  /* Deuxième colonne des infos pratiques (la première reprend "contact", la MAA) */
  gymInfos: {
    nom: 'Gym by Harmony',
    sousTitre: 'Club de fitness aux Pâquis',
    adresse: 'Rue Jean-Charles-Amat 17',
    ville: '1202 Genève',
    horaires: [
      { jours: 'Tous les jours', heures: '6h00 à 23h00' }
    ]
  },

  faqTitre: 'Questions fréquentes',
  faq: [
    { q: 'Jusqu\'à quand puis-je profiter de l\'offre Résolutions 2027 ?',
      r: 'Jusqu\'au lundi 1er février 2027 à 23h59.' },
    { q: 'Quelle différence entre les trois formules ?',
      r: 'ONE MAA : 12 mois dans la discipline de votre choix. FULL MAA : 12 mois dans toutes les disciplines. FULL HARMONY MAA : 12 mois dans toutes les disciplines, avec en plus l\'accès à tous les clubs Harmony Fitness et 6 séances de coaching. Le club de fitness Gym by Harmony est inclus dans les trois.' },
    { q: 'Quand choisir ma discipline avec la ONE MAA ?',
      r: 'Au centre, lors de votre première venue.' },
    { q: 'Quand démarre mon abonnement ?',
      r: 'Quand vous le souhaitez : vous choisissez votre date de début, entre le jour de votre achat et le 28 février 2027.' },
    { q: 'Comment fonctionne HeyLight ?',
      r: 'Vous payez en 12x sans frais : 12x CHF 62.– pour ONE MAA, 12x CHF 104.– pour FULL MAA, 12x CHF 112.– pour FULL HARMONY MAA. La demande se fait au moment du paiement.' },
    { q: 'L\'offre vaut-elle pour les tarifs Kids et Young ?',
      r: 'Non. La remise de CHF 250.– s\'applique aux abonnements annuels adultes. Les tarifs Kids et Young restent inchangés.' },
    { q: 'Je suis déjà membre, je peux en profiter ?',
      r: 'Oui. Si votre abonnement actuel est sans engagement, c\'est l\'occasion de passer à l\'abonnement annuel avec CHF 250.– de moins. Si vous êtes déjà engagé, l\'offre ne met pas fin à votre abonnement en cours : vous pouvez faire démarrer le nouveau plus tard, jusqu\'au 28 février 2027.' }
  ],

  final: {
    titre: 'L\'offre Résolutions 2027 se termine le 1er février',
    texteAvantPublic: 'Vous avez jusqu\'au 1er février pour monter sur le tatami.',
    textePublic: 'Choisissez votre formule avant le 1er février à 23h59.',
    cta: 'Je choisis ma formule'
  },

  termine: {
    titre: 'L\'offre Résolutions 2027 est terminée',
    texte: 'Merci pour votre intérêt. Retrouvez toutes nos formules sur maa-academy.ch.'
  },

  compteRebours: 'Fin de l\'offre dans',

  mentions: 'Offre Résolutions 2027 valable du 21 décembre 2026 au 1er février 2027 sur offres.harmony.ch et à la Martial Arts Academy, sur les abonnements annuels adultes ONE MAA, FULL MAA et FULL HARMONY MAA. Début d\'abonnement au plus tard le 28 février 2027. Offre sous conditions, non cumulable.',
  copyright: 'Martial Arts Academy by Harmony'
};
