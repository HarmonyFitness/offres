/* =========================================================
   CONFIG · Offre de rentrée janvier 2027 (offres.harmony.ch/resolution2027)
   Tout le contenu de la page vient d'ici : textes, dates, produits, visuels, thème.
   Dupliquée depuis /blackfriday. Ce n'est pas une formule spéciale : c'est une remise
   de CHF 250.– sur les abonnements annuels Essential et Premium (tarif adulte standard).
   Thème 'rentree' : univers Harmony, pastille en bandeau bleu pétrole incliné (visuels d'Axelle).

   Rappels de rédaction (cahier des charges) :
   vouvoiement, boutons à la 1re personne, prix au format "CHF 949.–",
   "club" (jamais "salle"), "Canton de Genève / de Vaud", pas de tiret cadratin.
   Eliptik Harmony toujours en capitales (charte). Pas de flèche dans les boutons.
   Mensualités sans décimale (79.–, 112.–). Ne jamais parler du parrainage.
   Un texte qui contient "[À " est surligné sur la page (contenu en attente).
   ========================================================= */
window.OFFRE = {
  slug: 'resolution2027',                    // = nom du dossier et de l'URL (offres.harmony.ch/resolution2027)
  nom: 'Offre Résolutions 2027',
  theme: 'rentree',                           // 'halloween' | 'blackfriday' | 'rentree'

  utmCampaign: 'offre_resolution2027',
  gtmEvent: 'offre_cta_click',              // dataLayer · clic sur un bouton d'achat

  /* Dates · heure de Zurich (+01:00). Lancement le lundi 21 décembre 2026 à 10h,
     fin le lundi 1er février 2027 à 23h59. Début d'abonnement au plus tard le 28 février 2027. */
  dates: {
    ouverturePublique: '2026-12-21T10:00:00+01:00', // bandeau + compte à rebours
    fin:               '2027-02-01T23:59:59+01:00'  // après : CTA masqués
  },

  /* Lien d'achat : /paiement/ (checkout direct, cf. offres 222 et 888 précédentes) */
  checkoutUrl: 'https://souscription.harmony.ch/paiement/?add-to-cart=',

  visuels: {
    hero: 'images/hero-resolution.jpg',    // photo de l'affiche en club (@lanshoophotographer-10), fondu sombre à gauche ; mobile : hero-resolution-mobile.jpg
    heroAlt: 'Membre Harmony souriante sur un rameur dans un club',
    final: 'images/final-resolution.jpg', // fond du bloc final, sous un voile
    finalAlt: 'Cours collectif dans un club Harmony'
  },

  liens: {
    conditions:      'https://souscription.harmony.ch/termes-et-conditions/#offre-resolutions-2027',   // CGV, partie 3 de l'offre (nouvel onglet)
    mentionsLegales: 'https://www.harmony.ch/mentions-legales',
    confidentialite: 'https://www.harmony.ch/politique-de-confidentialite',
    contactEmail:    'info@harmony.ch'
  },

  /* Temps forts de fin d'offre · les textes changent tout seuls à la date indiquée (heure de Zurich).
     Calés sur le brief : visuels « Derniers jours » dès le lundi 25 janvier, dernier jour le 1er février. */
  moments: [
    { debut: '2027-01-25T00:00:00+01:00', badge: 'Derniers jours', bandeau: 'Derniers jours',
      finalTitre: 'Derniers jours : l\'offre se termine le 1er février' },
    { debut: '2027-02-01T00:00:00+01:00', badge: 'Dernier jour', bandeau: 'Dernier jour, fin ce soir à 23h59',
      finalTitre: 'Dernier jour : l\'offre se termine ce soir à 23h59' }
  ],

  /* Bandeau fixé en haut, avec le décompte jusqu'à la fin de l'offre */
  bandeau: { titre: 'Offre Résolutions 2027', texte: 'Fin de l\'offre dans' },

  hero: {
    badgeSaison: 'Offre Résolutions 2027',           // bandeau bleu pétrole incliné (hero et bloc final)
    surtitre: '',
    prix: '-250 CHF',
    titre: 'sur votre abonnement fitness annuel',
    prixLigne: 'Dès CHF 949.– l\'année|ou 12x CHF 79.– sans\u00a0frais\u00a0avec\u00a0HeyLight',
    sousTitre: 'C\'est ça, l\'effet Harmony.',
    reassurance: '7 ou 10 clubs à Genève et dans le canton de Vaud',   // sous le bouton
    cta: 'Je choisis ma formule',
    recapTitre: 'Deux formules, -250 CHF'   // encart à droite du hero (desktop), mène aux cartes
  },

  topbarCta: 'Je choisis ma formule',

  formulesSection: {
    titre: 'Choisissez votre formule',
    sousTitre: 'Tout ce qui est compris, ligne par ligne.'
  },

  reassurance: 'Paiement sécurisé.',   // sous chaque bouton d'achat
  tagDiff: 'Premium',                                               // étiquette des lignes réservées au Premium

  /* Clubs · catégorie : 'gym' | 'essential' | 'premium'
     Essential couvre gym + essential, Premium couvre tout. */
  clubs: [
    { nom: 'Pâquis',              categorie: 'gym',       canton: 'Genève', lat: 46.2148, lon: 6.1472 },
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

  /* Carte des clubs · fond SVG généré depuis OpenStreetMap (Léman + canton de Genève).
     L'emprise doit rester celle utilisée pour générer images/carte-leman.svg. */
  carte: {
    image: 'images/carte-leman.svg',
    lon0: 6.02, lon1: 6.60, lat0: 46.145, lat1: 46.555,
    libelles: [
      { texte: 'Canton de Genève', lat: 46.151, lon: 6.030 },
      { texte: 'Canton de Vaud',   lat: 46.470, lon: 6.150 },
      { texte: 'Léman',            lat: 46.400, lon: 6.400 }
    ]
  },

  /* Lignes d'inclusion · même ordre sur les deux cartes et dans le tableau */
  lignes: [
    { cle: 'fitness',   label: 'Plateau fitness' },
    { cle: 'wellness',  label: 'Espaces wellness' },
    { cle: 'cours',     label: 'Cours collectifs' },
    { cle: 'aqua',      label: 'Espaces et cours aquatiques' },
    { cle: 'linge',     label: 'Linge d\'entraînement' },
    { cle: 'coaching',  label: 'Coaching' }
  ],

  formules: [
    {
      id: 'essential',
      produitId: '55860',                    // OFFRE RÉSOLUTIONS 2027 ESSENTIAL (WooCommerce, ex-produit rentrée 250 CHF)
      titre: 'Essential',
      badge: '',
      categories: ['gym', 'essential'],
      accroche: 'Toute l\'année pour vous entraîner, près de chez vous.',
      resume: 'CHF 949.–, 7 clubs',            // encart du hero
      prix: 'CHF 949.–',
      prixBarre: 'CHF 1\'199.–',
      duree: '12 mois',                     // affichée une seule fois, dans l'encadré « Durée »
      sousPrix: 'ou en 12x CHF 79.– sans frais avec HeyLight',
      inclus: {
        fitness: true, wellness: true, cours: true, aqua: false, linge: false,
        coaching: '4 séances (valeur CHF 400.–)'
      },
      cta: 'Je m\'abonne à l\'Essential'
    },
    {
      id: 'premium',
      produitId: '55858',                    // OFFRE RÉSOLUTIONS 2027 PREMIUM (WooCommerce, ex-produit rentrée 250 CHF)
      titre: 'Premium',
      badge: 'Accès complet',
      categories: ['gym', 'essential', 'premium'],
      accroche: 'Tous les clubs, les piscines et le linge fourni.',
      resume: 'CHF 1\'349.–, 10 clubs',
      prix: 'CHF 1\'349.–',
      prixBarre: 'CHF 1\'599.–',
      duree: '12 mois',                     // affichée une seule fois, dans l'encadré « Durée »
      sousPrix: 'ou en 12x CHF 112.– sans frais avec HeyLight',
      inclus: {
        fitness: true, wellness: true, cours: true, aqua: true, linge: true,
        coaching: '6 séances (valeur CHF 600.–)'
      },
      cta: 'Je m\'abonne au Premium'
    }
  ],

  /* Dans les clubs : 3 photos (images optimisées dans images/), puis l'aperçu des cours */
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
    notePremium: 'Avec le Premium uniquement'
  },

  /* Cours collectifs · sélection tirée de cours-harmony.xlsx (onglet Cours), classée par objectif principal.
     premium: true = cours donné uniquement dans les clubs Premium (La Praille, Veyrier, Denges).
     Les Small Group Training sont payants en plus (Extra) : jamais présentés comme inclus.
     Pas de cours Hyrox pour le moment (Les Mills Ceremony Hyrox, Ceremony Hyrox Max retirés). */
  coursSection: {
    titre: 'Cours collectifs : un aperçu',
    sousTitre: 'Quelques-uns des cours inclus dans votre formule, parmi bien d\'autres. Le planning varie d\'un club à l\'autre.',
    plusLabel: 'et d\'autres',                  // dernière étiquette de chaque objectif
    legendePremium: 'Uniquement avec le Premium',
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
    note: 'Ce n\'est qu\'un aperçu : tous les cours et leurs horaires sont dans le planning de votre club.',
    sgt: {
      titre: 'Small Group Training',
      badge: 'En supplément, non inclus',
      texte: 'En petit groupe avec un coach, sur réservation. Ces séances se paient en plus de votre abonnement.',
      cours: [ 'Cross Training', 'HIIT Boxing', 'TRX Pilates', 'Flow' ]
    }
  },

  /* Clubs listés à titre d'information (pas de lien : la landing ne mène qu'au checkout) */
  clubsSection: {
    titre: 'Les clubs Harmony',
    legendeEssential: 'Inclus dans les deux formules',
    legendePremium: 'Uniquement avec le Premium, espaces aquatiques inclus',
    tagGym: 'Gym',
    legendeGym: 'Accès inclus dans les deux formules, mais pas comme club de référence'
  },

  faqTitre: 'Questions fréquentes',
  faq: [
    { q: 'Jusqu\'à quand puis-je profiter de l\'offre Résolutions 2027 ?',
      r: 'Jusqu\'au lundi 1er février 2027 à 23h59.' },
    { q: 'Quelle différence entre Essential et Premium ?',
      r: 'Essential : 12 mois dans 7 clubs, avec le fitness, les cours collectifs et les espaces wellness. Premium : 12 mois dans les 10 clubs, avec en plus les espaces aquatiques et le linge.' },
    { q: 'Puis-je prendre le Premium si mon club n\'est pas un club Premium ?',
      r: 'Oui, bien sûr. Le Premium vous ouvre les 10 clubs Harmony, votre club actuel compris. L\'occasion de découvrir d\'autres clubs, leurs espaces aquatiques et encore plus de cours collectifs.' },
    { q: 'Puis-je choisir le Gym des Pâquis comme club de référence ?',
      r: 'Non. Le Gym by Harmony des Pâquis est inclus dans les deux formules, vous pouvez vous y entraîner quand vous voulez. Mais au moment de l\'achat, votre club de référence se choisit parmi les clubs Essential ou Premium.' },
    { q: 'Quand démarre mon abonnement ?',
      r: 'Quand vous le souhaitez : vous choisissez votre date de début, entre le jour de votre achat et le 28 février 2027.' },
    { q: 'Comment fonctionne HeyLight ?',
      r: 'Vous payez en 12 fois sans frais : CHF 79.– par mois pour l\'Essential, CHF 112.– par mois pour le Premium. La demande se fait au moment du paiement.' },
    { q: 'L\'offre vaut-elle pour les tarifs Young et Senior ?',
      r: 'Non. La remise de CHF 250.– s\'applique aux abonnements annuels Essential et Premium au tarif adulte standard. Les tarifs Young et Senior restent inchangés.' },
    { q: 'Je suis déjà membre, je peux en profiter ?',
      r: 'Oui. Si votre abonnement actuel est sans engagement, c\'est l\'occasion de passer à l\'abonnement annuel avec CHF 250.– de moins. Si vous êtes déjà engagé, l\'offre ne met pas fin à votre abonnement en cours : vous pouvez faire démarrer le nouveau plus tard, jusqu\'au 28 février 2027.' }
  ],

  final: {
    titre: 'L\'offre Résolutions 2027 se termine le 1er février',
    texteAvantPublic: 'Vous avez jusqu\'au 1er février pour choisir votre formule.',
    textePublic: 'Choisissez votre formule avant le 1er février à 23h59.',
    cta: 'Je choisis ma formule'
  },

  termine: {
    titre: 'L\'offre Résolutions 2027 est terminée',
    texte: 'Merci pour votre intérêt. Retrouvez toutes nos formules sur harmony.ch.',
    lien: 'https://www.harmony.ch/'
  },

  compteRebours: 'Fin de l\'offre dans',

  mentions: 'Offre Résolutions 2027 valable du 21 décembre 2026 au 1er février 2027 sur offres.harmony.ch et dans les clubs Harmony, sur les abonnements annuels Essential et Premium au tarif adulte standard. Début d\'abonnement au plus tard le 28 février 2027. Offre sous conditions, non cumulable.'
};
