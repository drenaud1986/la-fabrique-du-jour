// La Fabrique du Jour — contenu éditorial (créations et calendrier).
// Ce fichier ne contient que des données : il peut être modifié sans toucher à index.html.
// Après une modification, changer l'identifiant CACHE dans sw.js pour que les téléphones reçoivent la mise à jour.
//
// Ajouter une création : copier un bloc de « creations », lui donner un « id » unique (lettres minuscules, sans espace),
// une photo dans assets/ (WebP 1200 × 900 conseillé, à ajouter aussi dans sw.js), et remplir la partie « en » (anglais).
// Champs : duree et attente en minutes; difficulte = "Très facile", "Facile" ou "Moyen"; cout = 0 (gratuit) ou 1 (petit achat);
// type = "Accessoire", "Modelage", "Papier", "Bijoux" ou "Déco"; materiel et occasions = mots déjà utilisés dans l'application
// (un nouveau matériel ou type doit aussi être traduit dans index.html).
//
// Calendrier : "AAAA-MM-JJ": "id de la création du jour". Un jour absent du calendrier reçoit une création par rotation.
window.FABRIQUE_CONTENU = {
  "version": 1,
  "creations": [
    {
      "id": "pocket",
      "image": "assets/creation-feutrine.webp",
      "titre": "Mini pochette en feutrine",
      "type": "Accessoire",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "feutrine",
        "fil",
        "ciseaux",
        "colle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Une petite pochette à personnaliser pour ranger un mot ou offrir un petit trésor.",
      "etapes": [
        "Choisis deux morceaux de feutrine et découpe deux formes identiques.",
        "Colle ou couds les côtés en laissant le haut ouvert.",
        "Décore la pochette avec une initiale ou des formes découpées.",
        "Laisse sécher si tu as utilisé de la colle, puis glisse un petit mot dedans."
      ],
      "securite": "Demande de l’aide pour utiliser des ciseaux pointus. La couture est facultative : la colle convient aussi.",
      "en": {
        "titre": "Mini felt pouch",
        "description": "A little pouch to personalize and hold a note or tiny treasure.",
        "etapes": [
          "Choose two pieces of felt and cut out two matching shapes.",
          "Glue or sew the sides, leaving the top open.",
          "Decorate the pouch with an initial or cut-out shapes.",
          "If you used glue, let it dry, then tuck a little note inside."
        ],
        "securite": "Ask for help with sharp scissors. Sewing is optional; glue works too."
      }
    },
    {
      "id": "clay",
      "image": "assets/creation-argile.webp",
      "titre": "Porte-bague en argile",
      "type": "Modelage",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "argile autodurcissante",
        "eau",
        "papier cuisson"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Un petit support à bague, avec une forme que tu peux inventer.",
      "etapes": [
        "Prends un petit morceau d’argile et roule-le en boule.",
        "Aplatis doucement la base pour qu’elle tienne debout.",
        "Pince le sommet pour former une petite pointe, puis lisse avec un doigt humide.",
        "Laisse sécher selon les indications du paquet avant d’y poser une bague."
      ],
      "securite": "Ne pas manger l’argile. Protège la table et lave-toi les mains après. Demande à un adulte avant toute cuisson.",
      "en": {
        "titre": "Clay ring holder",
        "description": "A little ring holder in a shape you can invent.",
        "etapes": [
          "Take a small piece of clay and roll it into a ball.",
          "Gently flatten the base so it can stand.",
          "Pinch the top into a small point, then smooth it with a damp finger.",
          "Let it dry as directed on the package before placing a ring on it."
        ],
        "securite": "Do not eat the clay. Protect the table and wash your hands afterward. Ask an adult before baking anything."
      }
    },
    {
      "id": "bookmark",
      "image": "assets/creation-marque-page.webp",
      "titre": "Marque-page à messages",
      "type": "Papier",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "feutres",
        "ruban",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Un marque-page unique à offrir ou à garder dans ton livre préféré.",
      "etapes": [
        "Découpe une bande de papier de la taille de ton livre.",
        "Ajoute des couleurs, motifs ou un mini message.",
        "Fais un trou en haut et passe un ruban (demande de l’aide pour le trou).",
        "Laisse sécher les feutres si besoin, puis teste-le dans un livre."
      ],
      "securite": "Utilise des ciseaux adaptés et demande de l’aide pour percer le papier épais.",
      "en": {
        "titre": "Message bookmark",
        "description": "A one-of-a-kind bookmark to give or keep in your favorite book.",
        "etapes": [
          "Cut a strip of paper to fit your book.",
          "Add colors, patterns, or a tiny message.",
          "Make a hole at the top and thread a ribbon through (ask for help with the hole).",
          "Let the markers dry if needed, then try it in a book."
        ],
        "securite": "Use child-safe scissors and ask for help with thick paper."
      }
    },
    {
      "id": "bracelet",
      "image": "assets/creation-bracelet.webp",
      "titre": "Bracelet de perles et couleurs",
      "type": "Bijoux",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "perles",
        "fil élastique",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Joue avec les couleurs pour fabriquer un bracelet qui te ressemble.",
      "etapes": [
        "Mesure le fil autour de ton poignet en gardant un peu de marge.",
        "Choisis un motif de couleurs et enfile les perles.",
        "Fais un nœud solide et demande à quelqu’un de vérifier.",
        "Coupe le fil qui dépasse avec précaution."
      ],
      "securite": "Les petites perles ne conviennent pas aux enfants qui les portent à la bouche. Demande de l’aide pour le nœud et les ciseaux.",
      "en": {
        "titre": "Colorful bead bracelet",
        "description": "Play with colors to make a bracelet that feels like you.",
        "etapes": [
          "Measure the string around your wrist, leaving a little extra.",
          "Choose a color pattern and thread the beads.",
          "Tie a secure knot and ask someone to check it.",
          "Carefully trim the extra string."
        ],
        "securite": "Small beads are not suitable for children who may put them in their mouths. Ask for help with the knot and scissors."
      }
    },
    {
      "id": "flower",
      "image": "assets/creation-fleurs-papier.webp",
      "titre": "Fleurs en papier récupéré",
      "type": "Déco",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "crayon",
        "ciseaux",
        "ruban adhésif"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Transforme une vieille feuille en fleur décorative.",
      "etapes": [
        "Dessine une spirale sur une feuille de papier récupéré.",
        "Découpe la spirale en suivant le trait.",
        "Enroule-la depuis l’extérieur vers le centre sans trop serrer.",
        "Fixe la base avec du ruban adhésif et ajuste les pétales."
      ],
      "securite": "Demande de l’aide si le papier est épais à découper.",
      "en": {
        "titre": "Recycled paper flowers",
        "description": "Turn an old sheet of paper into a decorative flower.",
        "etapes": [
          "Draw a spiral on a sheet of scrap paper.",
          "Cut along the spiral line.",
          "Roll it from the outside toward the center, without tightening too much.",
          "Secure the base with tape and adjust the petals."
        ],
        "securite": "Ask for help if the paper is thick and hard to cut."
      }
    },
    {
      "id": "card",
      "image": "assets/creation-carte-pop-up.webp",
      "titre": "Carte pop-up surprise",
      "type": "Papier",
      "duree": 25,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "papier",
        "feutres",
        "ciseaux",
        "colle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Une carte qui cache une surprise en relief quand on l’ouvre.",
      "etapes": [
        "Plie une feuille en deux pour former la carte.",
        "Fais deux petites entailles parallèles sur le pli (avec un adulte si besoin).",
        "Pousse la languette vers l’intérieur et colle un dessin dessus.",
        "Décore la carte et écris ton message."
      ],
      "securite": "Les entailles se font avec des ciseaux adaptés et l’aide d’un adulte.",
      "en": {
        "titre": "Pop-up surprise card",
        "description": "A card with a pop-up surprise inside.",
        "etapes": [
          "Fold a sheet in half to make the card.",
          "Make two small parallel snips on the fold (ask an adult if needed).",
          "Push the tab inward and glue a drawing onto it.",
          "Decorate the card and write your message."
        ],
        "securite": "Make the cuts with child-safe scissors and an adult’s help."
      }
    },
    {
      "id": "box",
      "image": "assets/creation-boite-origami.webp",
      "titre": "Petite boîte origami",
      "type": "Papier",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Une petite boîte pliée pour ranger un mot ou offrir un petit trésor.",
      "etapes": [
        "Pose une feuille carrée devant toi, couleur vers la table.",
        "Plie-la en deux dans un sens, puis dans l’autre, et rouvre-la.",
        "Ramène les coins vers le centre, puis replie les bords pour former les côtés.",
        "Ouvre doucement la boîte et ajuste les plis."
      ],
      "securite": "Aucun outil n’est nécessaire. Choisis une feuille assez épaisse pour qu’elle tienne.",
      "en": {
        "titre": "Little origami box",
        "description": "A folded little box for a note or tiny gift.",
        "etapes": [
          "Place a square sheet in front of you, colored side down.",
          "Fold it in half one way, then the other, and unfold it.",
          "Bring the corners to the center, then fold the edges to form the sides.",
          "Gently open the box and adjust the folds."
        ],
        "securite": "No tools are needed. Choose paper thick enough to hold its shape."
      }
    },
    {
      "id": "pompon",
      "image": "assets/creation-pompon.webp",
      "titre": "Porte-clé pompon tout doux",
      "type": "Accessoire",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "laine",
        "anneau",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Un pompon coloré à accrocher à une trousse ou à offrir.",
      "etapes": [
        "Enroule la laine autour de deux doigts ou d’un petit carton plusieurs fois.",
        "Glisse un fil sous la boucle et noue-le bien au milieu.",
        "Coupe les boucles de chaque côté pour former le pompon.",
        "Accroche le fil du milieu à l’anneau et égalise les brins avec soin."
      ],
      "securite": "Demande de l’aide pour couper la laine et vérifie que l’anneau est bien fermé.",
      "en": {
        "titre": "Soft pom-pom keychain",
        "description": "A colorful pom-pom to clip onto a pencil case or give as a gift.",
        "etapes": [
          "Wrap the yarn around two fingers or a small piece of card several times.",
          "Slide a piece of yarn under the loop and tie it tightly in the middle.",
          "Cut the loops on both sides to make the pom-pom.",
          "Attach the center yarn to the ring and carefully trim the strands."
        ],
        "securite": "Ask for help cutting the yarn and check that the ring is fully closed."
      }
    }
  ],
  "calendrier": {
    "2026-11-24": "pompon",
    "2026-11-25": "pocket",
    "2026-11-26": "clay",
    "2026-11-27": "bookmark",
    "2026-11-28": "bracelet",
    "2026-11-29": "flower",
    "2026-11-30": "card",
    "2026-12-01": "box",
    "2026-12-02": "pompon",
    "2026-12-03": "pocket",
    "2026-12-04": "clay",
    "2026-12-05": "bookmark",
    "2026-12-06": "bracelet",
    "2026-12-07": "flower",
    "2026-12-08": "card",
    "2026-12-09": "box",
    "2026-12-10": "pompon",
    "2026-12-11": "pocket",
    "2026-12-12": "clay",
    "2026-12-13": "bookmark",
    "2026-12-14": "bracelet",
    "2026-12-15": "flower",
    "2026-12-16": "card",
    "2026-12-17": "box",
    "2026-12-18": "pompon",
    "2026-12-19": "pocket",
    "2026-12-20": "clay",
    "2026-12-21": "bookmark",
    "2026-12-22": "bracelet",
    "2026-12-23": "flower",
    "2026-12-24": "card",
    "2026-12-25": "box",
    "2026-12-26": "pompon",
    "2026-12-27": "pocket",
    "2026-12-28": "clay",
    "2026-12-29": "bookmark",
    "2026-12-30": "bracelet",
    "2026-12-31": "flower",
    "2027-01-01": "pocket",
    "2027-01-02": "clay",
    "2027-01-03": "bookmark",
    "2027-01-04": "bracelet",
    "2027-01-05": "flower",
    "2027-01-06": "card",
    "2027-01-07": "box",
    "2027-01-08": "pompon",
    "2027-01-09": "pocket",
    "2027-01-10": "clay",
    "2027-01-11": "bookmark",
    "2027-01-12": "bracelet",
    "2027-01-13": "flower",
    "2027-01-14": "card",
    "2027-01-15": "box",
    "2027-01-16": "pompon",
    "2027-01-17": "pocket",
    "2027-01-18": "clay",
    "2027-01-19": "bookmark",
    "2027-01-20": "bracelet",
    "2027-01-21": "flower",
    "2027-01-22": "card",
    "2027-01-23": "box",
    "2027-01-24": "pompon",
    "2027-01-25": "pocket",
    "2027-01-26": "clay",
    "2027-01-27": "bookmark",
    "2027-01-28": "bracelet",
    "2027-01-29": "flower",
    "2027-01-30": "card",
    "2027-01-31": "box",
    "2027-02-01": "pompon",
    "2027-02-02": "pocket",
    "2027-02-03": "clay",
    "2027-02-04": "bookmark",
    "2027-02-05": "bracelet",
    "2027-02-06": "flower",
    "2027-02-07": "card",
    "2027-02-08": "box",
    "2027-02-09": "pompon",
    "2027-02-10": "pocket",
    "2027-02-11": "clay",
    "2027-02-12": "bookmark",
    "2027-02-13": "bracelet",
    "2027-02-14": "flower",
    "2027-02-15": "card",
    "2027-02-16": "box",
    "2027-02-17": "pompon",
    "2027-02-18": "pocket",
    "2027-02-19": "clay",
    "2027-02-20": "bookmark",
    "2027-02-21": "bracelet",
    "2027-02-22": "flower",
    "2027-02-23": "card",
    "2027-02-24": "box",
    "2027-02-25": "pompon",
    "2027-02-26": "pocket",
    "2027-02-27": "clay",
    "2027-02-28": "bookmark"
  }
};
