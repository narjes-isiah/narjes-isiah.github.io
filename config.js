// =====================================================
//  TOUTES LES INFOS DU SITE SE MODIFIENT ICI
//  (les codes Firebase sont dans firebase-config.js)
// =====================================================
window.MARIAGE = {
  maries: { a: "Narjes", b: "Isiah" },

  // Format AAAA-MM-JJ
  date: "2027-06-26",
  dateLimiteReponse: "2027-03-01",
  ville: "Toulouse",

  // Photos du carrousel polaroid (page d'accueil) — légende facultative
  polaroids: [
    { src: "polaroid-1.jpg", legende: "Indonésie" },
    { src: "polaroid-3.jpg", legende: "New York" },
    { src: "polaroid-4.jpg", legende: "Égypte" },
    { src: "polaroid-5.jpg", legende: "Paris" },
    { src: "polaroid-6.jpg", legende: "Canada" },
    { src: "polaroid-7.jpg", legende: "Tchéquie" },
    { src: "polaroid-8.jpg", legende: "Thaïlande" },
    { src: "polaroid-9.jpg", legende: "Turquie" },
    { src: "polaroid-10.jpg", legende: "" },
    { src: "polaroid-11.jpg", legende: "Angleterre" },
    { src: "polaroid-12.jpg", legende: "Norvège" }
  ],

  // Section « Un mot de notre part » (chaque ligne = un paragraphe)
  motDesMaries: [
    "We are getting married!",
    "Pour cette journée, on a envie d'une chose : nos personnes préférées, de la joie, de bonnes choses à table, beaucoup de musique, quelques larmes probablement, et une piste de danse qu'on espère bien remplie.",
    "Vous trouverez ici tout ce qu'il faut savoir pour profiter pleinement de la journée.",
    "On a hâte de vous retrouver !"
  ],
  signature: "Narjes & Isiah",

  programme: [
    { heure: "16h30", titre: "Cérémonie laïque", lieu: "La Bélonie, Marzens", icone: "heart" },
    { heure: "18h45", titre: "Vin d'honneur", lieu: "La Bélonie, Marzens", icone: "glass" },
    { heure: "20h00", titre: "Dîner", lieu: "La Bélonie, Marzens", icone: "diner" },
    { heure: "23h00", titre: "Let's party", lieu: "La Bélonie, Marzens", icone: "party" }
  ],

  lieux: [
    {
      badge: "Cérémonie & réception",
      titre: "La Bélonie",
      sousTitre: "Cérémonie laïque, vin d'honneur, dîner & soirée",
      adresse: "La Bélonie, 81500 Marzens",
      acces: [
        "Environ 45 min de route depuis Toulouse",
        "Parking sur place",
        "Accès en voiture uniquement",
        "Pensez au covoiturage entre invités"
      ]
    }
  ],

  // FAQ : « r » = un texte, ou une liste de paragraphes.
  // Un paragraphe peut être { liste: [...] } pour une liste de lignes.
  // « liens » rend cliquables les noms indiqués (ouverts dans un nouvel onglet).
  // « moodboard » : images d'inspiration affichées sous la réponse (ex. "moodboard-1.jpg").
  faq: [
    {
      q: "Et côté tenue ?",
      r: [
        "On compte sur vous pour jouer le jeu et sortir vos plus belles tenues !",
        "Mesdames : de la couleur (sombre, flashy ou pastel, à vous de choisir) et de l'uni (on évite simplement les motifs et les tenues multicolores) !",
        "Messieurs : carte blanche pour les couleurs, costume recommandé.",
        "Venez on fleek, on s'occupe du reste ;)"
      ],
      moodboard: [
        // ajoutez ici les images du moodboard, par ex. "moodboard-1.jpg", "moodboard-2.jpg"
      ]
    },
    {
      q: "Les enfants sont-ils acceptés ?",
      r: "Le mariage de Narjes sans enfants ? Tu t'es vraiment posé la question ? Bien sûr qu'ils sont les bienvenus. Pensez simplement à nous prévenir en amont pour l'organisation."
    },
    {
      q: "Où dormir ?",
      r: [
        "L'hébergement n'étant pas prévu sur place, pensez à réserver votre logement suffisamment tôt. Voici quelques hôtels à proximité de la Bélonie :",
        { liste: [
          "Château de Fiac Hôtel & Spa, Fiac · env. 10-15 min",
          "Hôtel Restaurant Les Pasteliers, Lavaur · env. 15 min",
          "ibis Styles Toulouse Lavaur, Lavaur · env. 15 min",
          "Domaine d'En Fargou, Saint-Sulpice-la-Pointe · env. 25 min"
        ] },
        "Vous pouvez également regarder les Airbnb autour de Marzens, Fiac et Lavaur.",
        "Vous pouvez aussi choisir de rentrer dormir à Toulouse après la soirée, où vous trouverez beaucoup plus de choix d'hébergements. Comptez environ 45 min à 1 h de route depuis le domaine du mariage."
      ],
      liens: {
        "Château de Fiac Hôtel & Spa": "https://www.chateaudefiac.com/",
        "Hôtel Restaurant Les Pasteliers": "https://lespasteliers.com/",
        "ibis Styles Toulouse Lavaur": "https://all.accor.com/hotel/5230/index.fr.shtml",
        "Domaine d'En Fargou": "https://www.domaine-denfargou.com/"
      }
    },
    {
      q: "Vous prolongez le week-end ?",
      r: [
        "Voici quelques idées pour profiter de la région si vous restez quelques jours :",
        { liste: [
          "Cordes-sur-Ciel · l'un des villages emblématiques du Tarn.",
          "Les Jardins des Martels, à Giroussens · un jardin botanique de 3,5 hectares.",
          "Le lac de Saint-Ferréol · pour une journée plus nature, entre baignade, balade, paddle ou canoë.",
          "Le Golf des Étangs de Fiac · pour les amateurs de golf, tout près du domaine.",
          "Toulouse ou Albi · si vous avez envie de profiter de votre passage dans la région pour découvrir l'une des deux villes."
        ] },
        "Vous pouvez aussi simplement ralentir et profiter des marchés, des villages et des bonnes tables des environs.",
        "Une voiture reste le plus pratique pour découvrir la région et vous déplacer facilement."
      ]
    },
    {
      q: "Y aura-t-il une urne à disposition le jour du mariage ?",
      r: "Votre présence est déjà un cadeau, mais si vous le souhaitez, une urne physique et en ligne sera disponible le jour J."
    },
    {
      q: "Jusqu'à quand puis-je répondre ?",
      r: "Merci de répondre au formulaire avant le 1er mars 2027."
    }
  ],

  // Section « Nos petites demandes »
  infos: [
    {
      titre: "À l'approche du jour J",
      icone: "zen",
      texte: [
        "Après plus d'un an à préparer notre mariage, on a vraiment envie de se reposer et de profiter sereinement des derniers instants et du jour J.",
        "On aimerait qu'à J-7, toutes les questions de logistique soient envoyées aux témoins ou à la wedding planner.",
        "Bien sûr, tous les petits mots d'encouragement et d'amour sont les bienvenus 😉"
      ]
    },
    {
      titre: "Profitons du moment",
      icone: "photo",
      texte: [
        "Pendant les temps forts de la journée, on compte sur vous pour laisser les téléphones de côté. No worries, notre (superbe) photographe sera là pour immortaliser ces moments !"
      ]
    }
  ],

  contacts: [
    { groupe: "Wedding planner",  nom: "Manon",           tel: "06 17 31 48 73" },
    { groupe: "Témoins d'Isiah",  nom: "Axel",        tel: "06 87 42 96 06" },
    { groupe: "Témoins d'Isiah",  nom: "Yoan",      tel: "06 09 42 40 22" },
    { groupe: "Témoins de Narjes", nom: "Edouard", tel: "06 44 27 43 19" },
    { groupe: "Témoins de Narjes", nom: "Aliyah",  tel: "06 42 15 24 39" }
  ]
};
