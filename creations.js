// La Fabrique du Jour — contenu éditorial (créations et calendrier).
// Ce fichier ne contient que des données : il peut être modifié sans toucher à index.html.
// Après une modification, changer l'identifiant CACHE dans sw.js pour que les téléphones reçoivent la mise à jour.
//
// Ajouter une création : copier un bloc de « creations », lui donner un « id » unique (lettres minuscules, chiffres, tirets)
// et remplir la partie « en » (anglais) avec autant d'étapes qu'en français.
// Champs : duree et attente en minutes; difficulte = "Très facile", "Facile" ou "Moyen"; cout = 0 (gratuit) ou 1 (petit achat);
// type = "Accessoire", "Modelage", "Papier", "Bijoux" ou "Déco"; occasions = "cadeau" et/ou "à deux";
// materiel = mots courts en français (un nouveau matériel doit aussi être traduit dans index.html, dictionnaire projectEnglish).
//
// Images : « image » est la photo du résultat, « imagesEtapes » une image par étape (dans le même ordre).
// Elles sont remplies automatiquement par outils/importer-images.html à partir des images générées.
// « promptImage » et « promptsEtapes » décrivent chaque image à générer (en anglais); l'application ne les affiche pas.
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
      },
      "promptImage": "a small handmade felt pouch in dusty pink with a cut-out felt initial, a folded note peeking out",
      "promptsEtapes": [
        "hands cutting two identical shapes from pink felt",
        "hands gluing the sides of two felt pieces together",
        "hands decorating a felt pouch with a cut-out felt letter",
        "hands slipping a folded note into a finished felt pouch"
      ],
      "imagesEtapes": [
        "assets/creations/pocket/etape-1.webp",
        "assets/creations/pocket/etape-2.webp",
        "assets/creations/pocket/etape-3.webp",
        "assets/creations/pocket/etape-4.webp"
      ]
    },
    {
      "id": "clay",
      "image": "assets/creation-argile.webp",
      "titre": "Porte-bague en argile",
      "type": "Modelage",
      "duree": 20,
      "attente": 1440,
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
      },
      "promptImage": "a small white clay ring holder cone shape with a gold ring on top, on a bedside table",
      "promptsEtapes": [
        "hands rolling a small ball of white air-dry clay",
        "hands flattening the base of a clay ball so it stands",
        "hands pinching the top of the clay into a soft point and smoothing it",
        "a clay ring holder drying next to its clay packet"
      ],
      "imagesEtapes": []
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
      },
      "promptImage": "a hand-painted bookmark with coral flowers and a yellow ribbon tassel next to a blue linen book",
      "promptsEtapes": [
        "hands cutting a long strip of thick cream paper",
        "hands drawing a flower design with markers on the bookmark",
        "hands punching a hole at the top of the bookmark",
        "hands tying a yellow ribbon through the bookmark hole"
      ],
      "imagesEtapes": []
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
      },
      "promptImage": "a colorful bead bracelet on a wrist with small dishes of sorted beads nearby",
      "promptsEtapes": [
        "hands cutting a piece of elastic cord",
        "hands taping one end of the cord to the table",
        "hands threading colorful beads onto the elastic cord",
        "hands tying a double knot on a finished bead bracelet"
      ],
      "imagesEtapes": []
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
      },
      "promptImage": "three paper flowers made from recycled paper in a small glass vase",
      "promptsEtapes": [
        "hands cutting circles from an old sheet of printed paper",
        "hands cutting a spiral into a paper circle",
        "hands rolling a paper spiral into a rose shape",
        "hands gluing the base of a rolled paper flower"
      ],
      "imagesEtapes": []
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
      },
      "promptImage": "an open pop-up card with a colorful drawing standing out in the middle",
      "promptsEtapes": [
        "hands folding a sheet of paper in half to make a card",
        "hands cutting two small parallel slits on the fold",
        "hands pushing the tab inward and gluing a drawing onto it",
        "hands writing a message inside the decorated pop-up card"
      ],
      "imagesEtapes": []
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
      },
      "promptImage": "a little folded origami box made of patterned paper with a star inside",
      "promptsEtapes": [
        "a square sheet of patterned paper placed color side down",
        "hands folding the paper in half both ways and opening it",
        "hands folding the corners to the center and folding the edges up",
        "hands gently opening a finished origami box and adjusting the folds"
      ],
      "imagesEtapes": []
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
      },
      "promptImage": "a soft pastel yarn pom-pom keychain hanging from a pencil case zipper",
      "promptsEtapes": [
        "hands wrapping yarn around two fingers many times",
        "hands sliding a thread under the yarn loops and tying it tight",
        "hands cutting the yarn loops on each side",
        "hands attaching the pom-pom to a key ring and trimming it"
      ],
      "imagesEtapes": []
    },
    {
      "id": "etoile-papier",
      "titre": "Étoile de Noël en papier plié",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "ciseaux",
        "colle",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Une grande étoile en relief à suspendre à la fenêtre ou au sapin.",
      "etapes": [
        "Découpe deux carrés de papier de la même taille.",
        "Plie chaque carré en deux en diagonale dans les deux sens, puis bord à bord dans les deux sens, et rouvre-le.",
        "Coupe le long des quatre plis bord à bord, depuis le bord jusqu’au tiers du carré, sans aller jusqu’au centre.",
        "À chaque entaille, fais glisser un côté sur l’autre et colle-le : une pointe en relief apparaît. Fais-le quatre fois.",
        "Colle les deux étoiles dos à dos en les décalant, glisse un ruban entre elles et laisse sécher."
      ],
      "securite": "Utilise des ciseaux adaptés et demande de l’aide si le papier est épais.",
      "en": {
        "titre": "Folded paper Christmas star",
        "description": "A big 3D star to hang in the window or on the tree.",
        "etapes": [
          "Cut two paper squares of the same size.",
          "Fold each square in half diagonally both ways, then edge to edge both ways, and open it again.",
          "Cut along the four edge-to-edge folds, from the edge to one third of the way, without reaching the center.",
          "At each cut, slide one side over the other and glue it: a raised point appears. Do it four times.",
          "Glue the two stars back to back, offset, slip a ribbon between them and let them dry."
        ],
        "securite": "Use child-safe scissors and ask for help if the paper is thick."
      },
      "promptImage": "a finished 3D folded paper Christmas star in soft cream and blush pink paper, hanging by a thin ribbon in front of a window",
      "promptsEtapes": [
        "two square sheets of pastel paper and child-safe scissors on the table, hands cutting the second square",
        "hands folding a paper square diagonally, fold lines visible in a star pattern",
        "hands cutting short slits along the folds of a paper square from the edges",
        "hands overlapping and gluing the flaps of a paper square to form raised star points",
        "hands gluing two 3D paper stars back to back with a ribbon loop between them"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "flocons-papier",
      "titre": "Flocons de neige découpés",
      "type": "Papier",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "ciseaux",
        "crayon"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des flocons tous différents pour décorer les vitres en hiver.",
      "etapes": [
        "Découpe un cercle ou un carré dans une feuille blanche.",
        "Plie la feuille en deux, puis encore en trois pour obtenir un triangle.",
        "Dessine des petites formes sur les bords et découpe-les.",
        "Déplie doucement ton flocon et aplatis-le sous un livre."
      ],
      "securite": "Garde les doigts loin de la lame et découpe sur une surface stable.",
      "en": {
        "titre": "Cut-out paper snowflakes",
        "description": "Unique snowflakes to decorate the windows in winter.",
        "etapes": [
          "Cut a circle or a square from a white sheet of paper.",
          "Fold the sheet in half, then into thirds to make a triangle.",
          "Draw little shapes along the edges and cut them out.",
          "Gently unfold your snowflake and flatten it under a book."
        ],
        "securite": "Keep your fingers away from the blade and cut on a steady surface."
      },
      "promptImage": "several delicate white paper snowflakes taped on a sunny window pane, soft winter light",
      "promptsEtapes": [
        "hands cutting a circle out of white paper",
        "hands folding the paper circle into a small triangle",
        "hands cutting small notches into the folded paper triangle with a pencil sketch visible",
        "hands unfolding a lacy paper snowflake above the table"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "carte-voeux",
      "titre": "Carte de vœux à volets",
      "type": "Papier",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "feutres",
        "ciseaux",
        "colle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une carte qui s’ouvre comme une petite fenêtre sur ton message.",
      "etapes": [
        "Plie une feuille épaisse en deux pour faire la carte.",
        "Sur le devant, dessine un rectangle et découpe le trait du haut, le trait du bas et un trait au milieu : tu obtiens deux volets.",
        "Décore l’extérieur des volets avec des motifs de saison.",
        "Écris ton message à l’intérieur, derrière les volets."
      ],
      "securite": "Demande l’aide d’un adulte pour découper les volets si les ciseaux sont pointus.",
      "en": {
        "titre": "Greeting card with shutters",
        "description": "A card that opens like a little window onto your message.",
        "etapes": [
          "Fold a thick sheet in half to make the card.",
          "On the front, draw a rectangle and cut the top line, the bottom line and a line down the middle: you get two shutters.",
          "Decorate the outside of the shutters with seasonal patterns.",
          "Write your message inside, behind the shutters."
        ],
        "securite": "Ask an adult to help cut the shutters if the scissors are pointed."
      },
      "promptImage": "a handmade greeting card with two little paper shutters opened, revealing a small drawn heart inside, colored marker decorations, no text",
      "promptsEtapes": [
        "hands folding a thick sheet of cream paper in half",
        "hands cutting an H-shaped opening on the front of a card to make two shutters",
        "hands decorating little card shutters with colorful markers",
        "hands opening the two shutters of a card to reveal a small drawn heart, no text"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "coeur-origami",
      "titre": "Cœur en origami",
      "type": "Papier",
      "duree": 10,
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
      "description": "Un petit cœur plié à glisser dans une lettre ou un livre.",
      "etapes": [
        "Prends un carré de papier, couleur vers la table, et plie-le en deux dans les deux sens.",
        "Ramène le bas jusqu’au centre, puis le haut jusqu’au bord du bas.",
        "Plie les côtés vers le haut le long du milieu.",
        "Retourne, replie les petites pointes du haut et des côtés pour arrondir le cœur."
      ],
      "securite": "Aucun outil n’est nécessaire.",
      "en": {
        "titre": "Origami heart",
        "description": "A little folded heart to slip into a letter or a book.",
        "etapes": [
          "Take a square of paper, color side down, and fold it in half both ways.",
          "Bring the bottom edge to the center, then the top edge down to the bottom.",
          "Fold the sides up along the middle line.",
          "Turn it over and fold the small top and side points to round the heart."
        ],
        "securite": "No tools are needed."
      },
      "promptImage": "three small origami hearts in pink, coral and lavender paper resting on an open book",
      "promptsEtapes": [
        "hands folding a pink paper square in half, crease lines visible",
        "hands folding the bottom edge of the paper to the center line",
        "hands folding both sides of the paper upward along the middle",
        "hands shaping the top corners of a nearly finished origami heart"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "guirlande-fanions",
      "titre": "Guirlande de fanions",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "ciseaux",
        "ficelle",
        "colle",
        "crayon",
        "carton"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une guirlande joyeuse pour décorer ta chambre ou une fête.",
      "etapes": [
        "Dessine un triangle sur du carton fin pour faire un gabarit.",
        "Trace et découpe une dizaine de triangles dans des papiers de couleur.",
        "Plie le haut de chaque fanion autour de la ficelle et colle-le.",
        "Espace bien les fanions puis laisse sécher avant d’accrocher."
      ],
      "securite": "Demande à un adulte de t’aider à accrocher la guirlande en hauteur.",
      "en": {
        "titre": "Paper bunting",
        "description": "A cheerful garland to decorate your room or a party.",
        "etapes": [
          "Draw a triangle on thin card to make a template.",
          "Trace and cut about ten triangles from colored paper.",
          "Fold the top of each flag over the string and glue it.",
          "Space the flags evenly and let them dry before hanging."
        ],
        "securite": "Ask an adult to help you hang the garland up high."
      },
      "promptImage": "a pastel paper bunting garland hanging across a bright bedroom wall",
      "promptsEtapes": [
        "hands drawing a triangle template on thin card with a pencil",
        "a stack of cut pastel paper triangles, hands cutting one more",
        "hands folding the top of a paper flag over a string and gluing it",
        "a long row of paper flags drying on the table along a string"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "lanterne-papier",
      "titre": "Lanterne en papier découpé",
      "type": "Déco",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "ciseaux",
        "colle",
        "règle",
        "crayon"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une lanterne ajourée qui fait danser la lumière.",
      "etapes": [
        "Plie une feuille en deux dans la longueur.",
        "Trace des lignes tous les deux centimètres depuis le pli, sans aller jusqu’au bord.",
        "Découpe le long des lignes, puis déplie la feuille.",
        "Enroule la feuille en cylindre, colle les bords et ajoute une anse en papier."
      ],
      "securite": "Utilise seulement une bougie LED à l’intérieur, jamais une vraie flamme.",
      "en": {
        "titre": "Cut paper lantern",
        "description": "A cut-out lantern that makes the light dance.",
        "etapes": [
          "Fold a sheet in half lengthwise.",
          "Draw lines every two centimeters from the fold, without reaching the edge.",
          "Cut along the lines, then unfold the sheet.",
          "Roll the sheet into a cylinder, glue the edges and add a paper handle."
        ],
        "securite": "Only use an LED candle inside, never a real flame."
      },
      "promptImage": "a small slatted paper lantern in coral paper glowing softly from an LED tea light, cozy evening table",
      "promptsEtapes": [
        "hands folding a sheet of coral paper in half lengthwise",
        "hands drawing evenly spaced pencil lines from the fold with a ruler",
        "hands cutting along the pencil lines of the folded paper",
        "hands rolling the cut paper into a lantern shape and gluing the edge"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "cocotte-papier",
      "titre": "Cocotte à questions",
      "type": "Papier",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Le jeu plié qui choisit des défis et des questions rigolotes.",
      "etapes": [
        "Plie un carré de papier en deux en diagonale dans les deux sens, puis rouvre-le.",
        "Ramène les quatre coins au centre, retourne la feuille et ramène encore les quatre coins au centre.",
        "Plie le carré en deux, puis glisse les pouces et les index sous les quatre rabats pour former la cocotte.",
        "Colorie les rabats extérieurs, puis écris des numéros et des défis gentils sous les rabats intérieurs.",
        "Fais choisir une couleur à ton ou ta partenaire, ouvre et ferme la cocotte, puis lis le défi."
      ],
      "securite": "Choisis des défis gentils que tout le monde a envie de faire.",
      "en": {
        "titre": "Paper fortune teller",
        "description": "The folded game that picks fun challenges and questions.",
        "etapes": [
          "Fold a paper square in half diagonally both ways, then open it.",
          "Bring the four corners to the center, turn the sheet over and bring the four corners to the center again.",
          "Fold the square in half, then slip your thumbs and index fingers under the four flaps to shape the fortune teller.",
          "Color the outer flaps, then write numbers and kind challenges under the inner flaps.",
          "Have your partner pick a color, open and close the fortune teller, then read the challenge."
        ],
        "securite": "Choose kind challenges that everyone wants to try."
      },
      "promptImage": "a colorful paper fortune teller with pastel color spots, held open by a child's fingers",
      "promptsEtapes": [
        "hands folding a paper square diagonally with crease lines visible",
        "hands folding the four corners of the paper to the center",
        "fingers slipped under the flaps to shape a paper fortune teller",
        "hands coloring the outer flaps of a fortune teller with pastel markers, no writing",
        "two pairs of hands playing with a pastel paper fortune teller"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "marque-page-monstre",
      "titre": "Marque-page coin monstre",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "ciseaux",
        "colle",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un petit monstre qui croque le coin de la page.",
      "etapes": [
        "Plie un carré de papier en triangle, pointe vers le haut.",
        "Rabats les deux coins du bas jusqu’à la pointe du haut, puis rouvre-les.",
        "Abaisse une seule épaisseur de la pointe du haut jusqu’au bas : une petite poche se forme.",
        "Replie à nouveau les coins gauche et droit, puis glisse-les dans la poche.",
        "Colle des dents et des yeux en papier pour créer ton monstre."
      ],
      "securite": "Demande de l’aide pour les petites découpes.",
      "en": {
        "titre": "Monster corner bookmark",
        "description": "A little monster that nibbles the corner of the page.",
        "etapes": [
          "Fold a paper square into a triangle, point up.",
          "Fold the two bottom corners up to the top point, then open them again.",
          "Fold just one layer of the top point down to the bottom: a little pocket forms.",
          "Fold the left and right corners up again and tuck them into the pocket.",
          "Glue on paper teeth and eyes to create your monster."
        ],
        "securite": "Ask for help with the small cuts."
      },
      "promptImage": "a funny mint green paper monster corner bookmark with white paper teeth biting the corner of a book page",
      "promptsEtapes": [
        "hands folding a mint green paper square into a triangle",
        "hands folding the bottom corners of the triangle up to the top point",
        "hands folding one layer of the top point down to form a pocket",
        "hands tucking the side corners into the paper pocket",
        "hands gluing small white paper teeth and eyes onto the corner bookmark"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "carnet-cousu",
      "titre": "Mini carnet cousu",
      "type": "Papier",
      "duree": 35,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "papier",
        "carton",
        "aiguille à bout rond",
        "fil de coton"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un vrai petit carnet pour tes idées, cousu à la main.",
      "etapes": [
        "Plie quatre feuilles en deux et glisse-les dans une couverture en carton fin pliée.",
        "Marque trois points sur le pli, au milieu et à un centimètre des bords.",
        "Avec l’aide d’un adulte, perce les trous puis passe le fil dans l’ordre milieu, haut, milieu, bas.",
        "Fais un nœud à l’intérieur et décore la couverture."
      ],
      "securite": "Un adulte perce les trous avec un poinçon; utilise une aiguille à bout rond.",
      "en": {
        "titre": "Little stitched notebook",
        "description": "A real little notebook for your ideas, sewn by hand.",
        "etapes": [
          "Fold four sheets in half and slip them into a folded thin card cover.",
          "Mark three dots on the fold, in the middle and one centimeter from the edges.",
          "With an adult’s help, pierce the holes, then thread in the order middle, top, middle, bottom.",
          "Tie a knot inside and decorate the cover."
        ],
        "securite": "An adult pierces the holes with an awl; use a blunt needle."
      },
      "promptImage": "a small handmade notebook with a pastel card cover and visible coral thread binding on the spine",
      "promptsEtapes": [
        "hands nesting folded sheets of paper inside a folded card cover",
        "hands marking three pencil dots along the folded spine",
        "hands pulling coral thread through the spine with a blunt needle",
        "hands tying a small knot inside the notebook and decorating the cover"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "enveloppes-pliees",
      "titre": "Enveloppes pliées",
      "type": "Papier",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "colle",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des enveloppes faites main pour tes lettres et tes petits mots.",
      "etapes": [
        "Pose une feuille carrée en losange devant toi.",
        "Plie les pointes gauche et droite vers le centre.",
        "Remonte la pointe du bas et colle ses bords.",
        "Glisse ta lettre et ferme avec la pointe du haut et un dessin."
      ],
      "securite": "Aucun outil coupant n’est nécessaire.",
      "en": {
        "titre": "Folded envelopes",
        "description": "Handmade envelopes for your letters and little notes.",
        "etapes": [
          "Place a square sheet in front of you like a diamond.",
          "Fold the left and right points to the center.",
          "Fold the bottom point up and glue its edges.",
          "Slip in your letter and close it with the top point and a drawing."
        ],
        "securite": "No sharp tools are needed."
      },
      "promptImage": "a few handmade envelopes in pastel patterned paper with small drawn hearts as seals",
      "promptsEtapes": [
        "a square sheet of patterned paper placed as a diamond on the table",
        "hands folding the side points of the paper to the center",
        "hands gluing the edges of the folded bottom flap",
        "hands closing a handmade envelope with a little drawn heart"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "mosaique-papier",
      "titre": "Mosaïque en papier déchiré",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "colle",
        "crayon"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un tableau coloré fait de petits morceaux de papier.",
      "etapes": [
        "Dessine une forme simple au crayon : un animal, un fruit ou un cœur.",
        "Déchire des papiers de couleur en petits morceaux et range-les par couleur.",
        "Colle les morceaux à l’intérieur du dessin en les serrant bien.",
        "Complète le fond avec une autre couleur et laisse sécher."
      ],
      "securite": "Range les petits morceaux pour qu’ils ne traînent pas par terre.",
      "en": {
        "titre": "Torn paper mosaic",
        "description": "A colorful picture made of small pieces of paper.",
        "etapes": [
          "Draw a simple shape in pencil: an animal, a fruit or a heart.",
          "Tear colored paper into small pieces and sort them by color.",
          "Glue the pieces inside the drawing, close together.",
          "Fill the background with another color and let it dry."
        ],
        "securite": "Tidy up the small pieces so they don’t end up on the floor."
      },
      "promptImage": "a torn paper mosaic of a fox made of small orange, cream and sage green paper pieces",
      "promptsEtapes": [
        "hands drawing a simple fox outline in pencil on thick paper",
        "small piles of torn colored paper sorted by color, hands tearing more",
        "hands gluing small orange paper pieces inside the pencil outline",
        "hands filling the background of the mosaic with sage green pieces"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "planeur-papier",
      "titre": "Planeur en papier",
      "type": "Papier",
      "duree": 10,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un avion qui plane longtemps : regarde jusqu’où il va, tout en douceur.",
      "etapes": [
        "Plie une feuille en deux dans la longueur et rouvre-la.",
        "Rabats les deux coins du haut vers le pli central.",
        "Replie encore les bords vers le centre pour former un nez pointu.",
        "Plie l’avion en deux, abaisse les ailes et décore-les."
      ],
      "securite": "Lance ton planeur loin des visages et des animaux.",
      "en": {
        "titre": "Paper glider",
        "description": "A plane that glides for a long time: see how far it goes, nice and gently.",
        "etapes": [
          "Fold a sheet in half lengthwise and open it again.",
          "Fold the two top corners to the center fold.",
          "Fold the edges to the center again to make a pointed nose.",
          "Fold the plane in half, lower the wings and decorate them."
        ],
        "securite": "Throw your glider away from faces and pets."
      },
      "promptImage": "a decorated paper glider with little drawn stars on the wings, gliding above a garden lawn",
      "promptsEtapes": [
        "hands folding a sheet of paper in half lengthwise",
        "hands folding the top corners of the paper to the center line",
        "hands folding the edges again to make a pointed nose",
        "hands lowering the wings of a paper glider and drawing stars on them"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "papillons-accordeon",
      "titre": "Papillons en accordéon",
      "type": "Déco",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "cure-pipes",
        "feutres",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des papillons légers à poser sur un cadre ou une plante.",
      "etapes": [
        "Découpe deux rectangles de papier, un grand et un petit.",
        "Décore-les puis plie chacun en accordéon.",
        "Pose le petit sur le grand et serre-les au milieu avec un cure-pipe.",
        "Tortille le cure-pipe pour faire les antennes et écarte les ailes."
      ],
      "securite": "Plie les bouts des cure-pipes pour qu’ils ne piquent pas.",
      "en": {
        "titre": "Accordion butterflies",
        "description": "Light butterflies to place on a frame or a plant.",
        "etapes": [
          "Cut two rectangles of paper, a big one and a small one.",
          "Decorate them, then fold each one like an accordion.",
          "Place the small one on the big one and pinch them in the middle with a pipe cleaner.",
          "Twist the pipe cleaner to make antennae and spread the wings."
        ],
        "securite": "Bend the ends of the pipe cleaners so they don’t poke."
      },
      "promptImage": "three accordion-folded paper butterflies in lavender, peach and mint perched on a small houseplant",
      "promptsEtapes": [
        "hands cutting two pastel paper rectangles of different sizes",
        "hands folding a decorated paper rectangle like an accordion",
        "hands pinching two folded papers together with a pipe cleaner",
        "hands twisting pipe cleaner antennae on a paper butterfly"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "eventail-decore",
      "titre": "Éventail décoré",
      "type": "Papier",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "feutres",
        "ruban adhésif",
        "bâtonnets en bois"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un éventail pour les jours chauds, avec tes propres motifs.",
      "etapes": [
        "Décore une feuille sur toute sa surface avec des motifs.",
        "Plie la feuille en accordéon dans la largeur.",
        "Serre le bas et entoure-le de ruban adhésif.",
        "Scotche un bâtonnet de chaque côté pour faire le manche."
      ],
      "securite": "Aucun outil coupant n’est nécessaire.",
      "en": {
        "titre": "Decorated hand fan",
        "description": "A fan for hot days, with your own patterns.",
        "etapes": [
          "Decorate a whole sheet with patterns.",
          "Fold the sheet like an accordion across its width.",
          "Pinch the bottom and wrap it with tape.",
          "Tape one craft stick on each side to make the handle."
        ],
        "securite": "No sharp tools are needed."
      },
      "promptImage": "an open hand-decorated paper fan with wavy pastel patterns and a wooden stick handle",
      "promptsEtapes": [
        "hands drawing wavy patterns across a whole sheet of paper",
        "hands folding the decorated paper into narrow accordion pleats",
        "hands wrapping tape around the pinched bottom of the folded paper",
        "hands taping one wooden craft stick on each side as a handle"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "tangram-carton",
      "titre": "Tangram en carton",
      "type": "Papier",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "règle",
        "crayon",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux",
        "cadeau"
      ],
      "description": "Le puzzle aux sept pièces pour inventer des chats, des bateaux et plus.",
      "etapes": [
        "Trace un carré de 15 centimètres sur du carton fin.",
        "Trace une diagonale, puis découpe le carré en sept pièces : deux grands triangles, un triangle moyen, deux petits triangles, un carré et un parallélogramme (un adulte peut t’aider à trouver le dessin du tangram).",
        "Colorie les sept pièces de couleurs différentes.",
        "Découpe les pièces et essaie de former un chat ou une maison."
      ],
      "securite": "Demande de l’aide si le carton est épais à découper.",
      "en": {
        "titre": "Cardboard tangram",
        "description": "The seven-piece puzzle to make cats, boats and more.",
        "etapes": [
          "Draw a 15-centimeter square on thin card.",
          "Draw a diagonal, then divide the square into seven pieces: two large triangles, one medium triangle, two small triangles, a square and a parallelogram (an adult can help you find the tangram pattern).",
          "Color the seven pieces in different colors.",
          "Cut out the pieces and try to make a cat or a house."
        ],
        "securite": "Ask for help if the card is too thick to cut."
      },
      "promptImage": "seven colorful cardboard tangram pieces arranged into a sitting cat shape on a wooden table",
      "promptsEtapes": [
        "hands drawing a square on thin cardboard with a ruler and pencil",
        "hands drawing straight tangram lines inside the square",
        "hands coloring triangle shapes in different pastel colors",
        "hands arranging cut tangram pieces into a cat shape"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "cadre-carton",
      "titre": "Cadre photo en carton",
      "type": "Déco",
      "duree": 30,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "ciseaux",
        "colle",
        "gouache",
        "pinceau"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un cadre pour ta photo ou ton dessin préféré.",
      "etapes": [
        "Découpe deux rectangles de carton de la même taille.",
        "Dans l’un, découpe une fenêtre au milieu en laissant un bord large.",
        "Peins le cadre et laisse sécher.",
        "Colle les deux cartons sur trois côtés et glisse ta photo par le haut."
      ],
      "securite": "Un adulte aide à découper la fenêtre au cutter si besoin; protège la table pour la peinture.",
      "en": {
        "titre": "Cardboard photo frame",
        "description": "A frame for your favorite photo or drawing.",
        "etapes": [
          "Cut two cardboard rectangles of the same size.",
          "In one of them, cut a window in the middle, leaving a wide border.",
          "Paint the frame and let it dry.",
          "Glue the two pieces on three sides and slide your photo in from the top."
        ],
        "securite": "An adult helps cut the window with a craft knife if needed; protect the table when painting."
      },
      "promptImage": "a handmade painted cardboard photo frame in sage green with little dots, holding a child's drawing, standing on a shelf",
      "promptsEtapes": [
        "hands cutting two cardboard rectangles of the same size",
        "a cardboard rectangle with a window cut out in the middle",
        "hands painting a cardboard frame sage green with a brush",
        "hands gluing the painted frame onto its back on three sides, a drawing ready to slide in"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "boite-secrets",
      "titre": "Boîte à secrets en rouleau",
      "type": "Accessoire",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "rouleau en carton",
        "papier",
        "colle",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une petite boîte cachette pour tes trésors.",
      "etapes": [
        "Aplatis légèrement un rouleau en carton.",
        "Replie un bout vers l’intérieur en arrondi pour fermer le fond.",
        "Recouvre le rouleau de papier décoré et colle-le.",
        "Replie l’autre bout pour faire un couvercle qui s’ouvre."
      ],
      "securite": "Utilise un rouleau propre et sec.",
      "en": {
        "titre": "Cardboard tube secret box",
        "description": "A little hiding box for your treasures.",
        "etapes": [
          "Gently flatten a cardboard tube.",
          "Fold one end inward in a curve to close the bottom.",
          "Cover the tube with decorated paper and glue it.",
          "Fold the other end to make a lid that opens."
        ],
        "securite": "Use a clean, dry tube."
      },
      "promptImage": "a small pillow box made from a cardboard tube covered in pastel patterned paper, with a tiny note peeking out",
      "promptsEtapes": [
        "hands gently flattening a cardboard tube",
        "hands folding one end of the tube inward in a curved shape",
        "hands wrapping the tube in patterned paper",
        "hands opening the curved lid of a finished pillow box"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "boule-noel-feutrine",
      "titre": "Boule de Noël en feutrine",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "feutrine",
        "ciseaux",
        "colle",
        "ruban",
        "boutons"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une décoration douce à accrocher au sapin ou à offrir.",
      "etapes": [
        "Trace deux cercles identiques sur la feutrine et découpe-les.",
        "Découpe des petites formes : étoile, cœur, flocon.",
        "Colle les formes sur un cercle et ajoute des boutons.",
        "Colle les deux cercles avec une boucle de ruban entre eux."
      ],
      "securite": "Les petits boutons ne conviennent pas aux enfants qui portent les objets à la bouche.",
      "en": {
        "titre": "Felt Christmas ornament",
        "description": "A soft decoration to hang on the tree or give as a gift.",
        "etapes": [
          "Trace two identical circles on the felt and cut them out.",
          "Cut small shapes: a star, a heart, a snowflake.",
          "Glue the shapes onto one circle and add buttons.",
          "Glue the two circles together with a ribbon loop between them."
        ],
        "securite": "Small buttons are not suitable for children who put objects in their mouths."
      },
      "promptImage": "a round felt Christmas ornament in cream and dusty pink with a small felt star and buttons, hanging from a pine branch",
      "promptsEtapes": [
        "hands cutting a circle out of cream felt",
        "small felt stars and hearts cut out on the table",
        "hands gluing a felt star and tiny buttons on a felt circle",
        "hands pressing two felt circles together with a ribbon loop"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "bonhomme-chaussette",
      "titre": "Bonhomme de neige chaussette",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "chaussette",
        "riz",
        "élastiques",
        "boutons",
        "feutrine",
        "colle",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un bonhomme de neige tout doux qui tient debout.",
      "etapes": [
        "Coupe le bout d’une chaussette blanche et retourne-la.",
        "Ferme un côté avec un élastique, retourne à nouveau et remplis de riz.",
        "Ferme le haut, puis serre un élastique au milieu pour faire la tête.",
        "Colle des boutons, un nez en feutrine et noue une écharpe."
      ],
      "securite": "Demande de l’aide pour couper la chaussette; le riz et les boutons ne se mettent pas à la bouche.",
      "en": {
        "titre": "Sock snowman",
        "description": "A soft snowman that stands up on its own.",
        "etapes": [
          "Cut the toe off a white sock and turn it inside out.",
          "Close one side with a rubber band, turn it back and fill it with rice.",
          "Close the top, then tie a rubber band around the middle to make the head.",
          "Glue on buttons, a felt nose and tie a scarf."
        ],
        "securite": "Ask for help cutting the sock; rice and buttons don’t go in the mouth."
      },
      "promptImage": "a cute sock snowman with button eyes, a felt carrot nose and a little striped scarf, standing on a wooden table",
      "promptsEtapes": [
        "hands cutting the toe off a white sock",
        "hands filling a white sock with rice using a cup",
        "hands tying a rubber band around the middle of a rice-filled sock",
        "hands gluing button eyes and tying a felt scarf on a sock snowman"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "lanterne-citrouille",
      "titre": "Citrouille en papier",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "ciseaux",
        "colle",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une citrouille souriante pour décorer une fête d’automne pas trop effrayante.",
      "etapes": [
        "Découpe huit bandes de papier orange de la même longueur.",
        "Croise-les en étoile et colle-les au centre.",
        "Ramène toutes les bandes vers le haut et colle-les ensemble pour former une boule.",
        "Ajoute une tige verte et dessine un visage gentil."
      ],
      "securite": "Pas besoin de lumière : si tu veux l’éclairer, pose-la à côté d’une bougie LED, jamais d’une vraie flamme.",
      "en": {
        "titre": "Paper pumpkin",
        "description": "A smiling pumpkin to decorate a not-too-scary autumn party.",
        "etapes": [
          "Cut eight strips of orange paper of the same length.",
          "Cross them like a star and glue them in the center.",
          "Bring all the strips up and glue them together to form a ball.",
          "Add a green stem and draw a friendly face."
        ],
        "securite": "No light needed: if you want it to glow, place it next to an LED candle, never a real flame."
      },
      "promptImage": "a round orange paper strip pumpkin with a green paper stem and leaf, autumn leaves around",
      "promptsEtapes": [
        "hands cutting long strips of orange paper",
        "orange paper strips crossed in a star shape and glued in the center",
        "hands gathering the paper strips upward into a ball shape",
        "hands adding a green paper stem and leaf to a paper pumpkin"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "oeufs-carton",
      "titre": "Œufs de Pâques en carton",
      "type": "Papier",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "carton",
        "feutres",
        "ciseaux",
        "ficelle",
        "perforatrice"
      ],
      "cout": 0,
      "occasions": [
        "à deux",
        "cadeau"
      ],
      "description": "Des œufs décorés à suspendre à une branche au printemps.",
      "etapes": [
        "Trace des formes d’œuf sur du carton fin et découpe-les.",
        "Décore-les avec des rayures, des points et des zigzags.",
        "Fais un trou en haut avec la perforatrice.",
        "Passe une ficelle et suspends-les à une branche."
      ],
      "securite": "Demande de l’aide pour couper le carton épais.",
      "en": {
        "titre": "Cardboard Easter eggs",
        "description": "Decorated eggs to hang on a branch in spring.",
        "etapes": [
          "Draw egg shapes on thin card and cut them out.",
          "Decorate them with stripes, dots and zigzags.",
          "Punch a hole at the top.",
          "Thread a string and hang them on a branch."
        ],
        "securite": "Ask for help cutting thick card."
      },
      "promptImage": "pastel decorated cardboard Easter eggs with stripes and dots hanging from a blossoming branch in a vase",
      "promptsEtapes": [
        "hands cutting egg shapes from thin cardboard",
        "hands decorating a cardboard egg with stripes and dots",
        "hands punching a hole at the top of a cardboard egg",
        "hands tying cardboard eggs onto a branch with string"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "tulipes-papier",
      "titre": "Bouquet de tulipes en papier",
      "type": "Déco",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "bâtonnets en bois",
        "colle",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un bouquet qui ne fane jamais, parfait pour une fête.",
      "etapes": [
        "Plie un carré de papier rose en triangle, pointe vers le haut.",
        "Replie les deux coins du bas vers le haut, un peu en biais, pour former les pétales.",
        "Retourne la fleur et replie légèrement les pointes du bas et des côtés pour l’arrondir.",
        "Colle chaque tulipe en haut d’un bâtonnet et ajoute des feuilles découpées dans du papier vert.",
        "Rassemble les tulipes en bouquet avec une bande de papier."
      ],
      "securite": "Aucun danger particulier; range la colle après usage.",
      "en": {
        "titre": "Paper tulip bouquet",
        "description": "A bouquet that never wilts, perfect for a celebration.",
        "etapes": [
          "Fold a square of pink paper into a triangle, point up.",
          "Fold the two bottom corners up at a slight angle to make the petals.",
          "Turn the flower over and gently fold the bottom and side points to round it.",
          "Glue each tulip to the top of a craft stick and add leaves cut from green paper.",
          "Gather the tulips into a bouquet with a paper band."
        ],
        "securite": "No particular danger; put the glue away after use."
      },
      "promptImage": "a bouquet of origami paper tulips in pink, coral and lavender with green paper leaves, tied with a paper band",
      "promptsEtapes": [
        "hands folding a pink paper square into a triangle",
        "hands folding the corners of a paper triangle up at an angle to form tulip petals",
        "hands rounding the edges of an origami tulip",
        "hands gluing a paper tulip to a wooden stick next to cut green paper leaves",
        "hands gathering paper tulips into a bouquet with a paper band"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "herbier-cadre",
      "titre": "Tableau de fleurs séchées",
      "type": "Déco",
      "duree": 20,
      "attente": 10080,
      "difficulte": "Très facile",
      "materiel": [
        "fleurs séchées",
        "papier",
        "colle",
        "livre"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un petit tableau nature avec les fleurs de ta promenade.",
      "etapes": [
        "Ramasse quelques petites fleurs et feuilles, avec l’accord d’un adulte.",
        "Place-les entre deux feuilles dans un gros livre pendant une semaine.",
        "Dispose les fleurs séchées sur une feuille épaisse.",
        "Colle-les délicatement avec un peu de colle et écris leur nom."
      ],
      "securite": "Ne cueille pas les plantes protégées ou inconnues et lave-toi les mains après.",
      "en": {
        "titre": "Pressed flower picture",
        "description": "A little nature picture with flowers from your walk.",
        "etapes": [
          "Pick a few small flowers and leaves, with an adult’s permission.",
          "Place them between two sheets inside a big book for a week.",
          "Arrange the dried flowers on a thick sheet of paper.",
          "Glue them gently with a little glue and write their names."
        ],
        "securite": "Don’t pick protected or unknown plants, and wash your hands afterward."
      },
      "promptImage": "a delicate pressed flower picture with small dried wildflowers and fern leaves glued on cream paper, no labels",
      "promptsEtapes": [
        "hands holding a few small wildflowers and leaves picked in a garden",
        "hands placing flowers between sheets of paper inside a big book",
        "hands arranging dried flowers on thick cream paper",
        "hands gluing a dried flower with a tiny dab of glue"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "couronne-feuilles",
      "titre": "Couronne de feuilles d’automne",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "feuilles d’arbre",
        "assiette en carton",
        "colle",
        "ciseaux",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une couronne aux couleurs de l’automne pour la porte de ta chambre.",
      "etapes": [
        "Ramasse des feuilles sèches de différentes couleurs.",
        "Découpe le centre d’une assiette en carton pour obtenir un anneau.",
        "Colle les feuilles tout autour en les faisant se chevaucher.",
        "Attache une ficelle en haut pour suspendre la couronne."
      ],
      "securite": "Un adulte peut aider à découper le centre de l’assiette.",
      "en": {
        "titre": "Autumn leaf wreath",
        "description": "A wreath in autumn colors for your bedroom door.",
        "etapes": [
          "Gather dry leaves of different colors.",
          "Cut out the center of a paper plate to get a ring.",
          "Glue the leaves all around, overlapping them.",
          "Tie a string at the top to hang the wreath."
        ],
        "securite": "An adult can help cut out the center of the plate."
      },
      "promptImage": "a wreath made of red, orange and yellow autumn leaves glued on a paper plate ring, hanging on a white door",
      "promptsEtapes": [
        "a small pile of colorful dry autumn leaves on the table, hands sorting them",
        "hands cutting the center out of a paper plate",
        "hands gluing overlapping leaves around the paper ring",
        "hands tying a string loop at the top of a leaf wreath"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "mobile-nuages",
      "titre": "Mobile nuage et gouttes",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "papier",
        "ficelle",
        "ciseaux",
        "colle",
        "perforatrice"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un mobile tout doux qui bouge au moindre souffle.",
      "etapes": [
        "Découpe un grand nuage dans du carton fin.",
        "Découpe des gouttes et des cœurs dans des papiers pastel.",
        "Perce le bas du nuage et attache des ficelles de longueurs différentes.",
        "Colle les gouttes au bout des ficelles et accroche le mobile."
      ],
      "securite": "Demande à un adulte d’accrocher le mobile au plafond.",
      "en": {
        "titre": "Cloud and raindrop mobile",
        "description": "A gentle mobile that moves with the slightest breeze.",
        "etapes": [
          "Cut a big cloud from thin card.",
          "Cut raindrops and hearts from pastel paper.",
          "Punch holes along the bottom of the cloud and tie strings of different lengths.",
          "Glue the drops to the ends of the strings and hang the mobile."
        ],
        "securite": "Ask an adult to hang the mobile from the ceiling."
      },
      "promptImage": "a white cardboard cloud mobile with pastel paper raindrops and hearts hanging on strings near a window",
      "promptsEtapes": [
        "hands cutting a cloud shape out of white thin cardboard",
        "pastel paper raindrops and hearts cut out on the table",
        "hands tying strings of different lengths under a cardboard cloud",
        "hands gluing paper raindrops at the ends of the strings"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "tableau-laine",
      "titre": "Tableau en laine enroulée",
      "type": "Déco",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "laine",
        "colle",
        "crayon",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un tableau tout doux fait de laine enroulée en spirales.",
      "etapes": [
        "Dessine une forme simple sur du carton : un arc-en-ciel ou une lune.",
        "Mets de la colle sur une petite zone du dessin.",
        "Enroule la laine en suivant le contour, bien serrée.",
        "Change de couleur pour chaque partie et coupe les bouts."
      ],
      "securite": "Travaille petite zone par petite zone pour ne pas te coller les doigts.",
      "en": {
        "titre": "Yarn-wrapped picture",
        "description": "A soft picture made of yarn coiled in spirals.",
        "etapes": [
          "Draw a simple shape on cardboard: a rainbow or a moon.",
          "Put glue on a small area of the drawing.",
          "Coil the yarn along the outline, nice and tight.",
          "Change color for each part and trim the ends."
        ],
        "securite": "Work one small area at a time so you don’t glue your fingers."
      },
      "promptImage": "a rainbow picture made of coiled pastel yarn glued on cardboard, displayed on a shelf",
      "promptsEtapes": [
        "hands drawing a rainbow outline on a piece of cardboard",
        "hands spreading glue on one arc of the drawing",
        "hands coiling lavender yarn tightly along the glued arc",
        "hands trimming the yarn end on a nearly finished rainbow"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "coupelle-argile",
      "titre": "Coupelle vide-poche en argile",
      "type": "Modelage",
      "duree": 25,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "argile autodurcissante",
        "eau",
        "papier cuisson",
        "gouache",
        "pinceau"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une petite coupelle pour ranger bagues, barrettes et trésors.",
      "etapes": [
        "Fais une boule d’argile de la taille d’une mandarine.",
        "Aplatis-la en galette épaisse d’un centimètre sur le papier cuisson.",
        "Relève doucement les bords avec les doigts pour former une coupelle.",
        "Lisse avec un doigt humide, laisse sécher puis peins des motifs."
      ],
      "securite": "Ne mange pas l’argile, protège la table et lave-toi les mains après.",
      "en": {
        "titre": "Clay trinket dish",
        "description": "A little dish for rings, hair clips and treasures.",
        "etapes": [
          "Make a ball of clay the size of a mandarin.",
          "Flatten it into a one-centimeter-thick disc on the parchment paper.",
          "Gently lift the edges with your fingers to form a dish.",
          "Smooth it with a damp finger, let it dry, then paint patterns."
        ],
        "securite": "Don’t eat the clay, protect the table and wash your hands afterward."
      },
      "promptImage": "a small handmade white clay trinket dish painted with tiny pastel dots, holding two rings",
      "promptsEtapes": [
        "hands rolling a ball of white air-dry clay",
        "hands flattening the clay ball into a thick disc on parchment paper",
        "hands gently lifting the edges of the clay disc into a dish shape",
        "hands painting tiny pastel dots on a dry clay dish"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "aimants-argile",
      "titre": "Aimants frigo en argile",
      "type": "Modelage",
      "duree": 25,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "argile autodurcissante",
        "eau",
        "aimants",
        "colle",
        "gouache",
        "pinceau"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "De petits fruits ou nuages aimantés pour accrocher tes dessins.",
      "etapes": [
        "Modèle de petites formes plates : fraise, nuage, étoile.",
        "Lisse-les avec un doigt humide et laisse-les sécher complètement.",
        "Peins-les et attends que la peinture soit sèche.",
        "Avec un adulte, colle un aimant au dos de chaque forme."
      ],
      "securite": "Les aimants sont dangereux s’ils sont avalés : un adulte les manipule et les range hors de portée des plus petits.",
      "en": {
        "titre": "Clay fridge magnets",
        "description": "Little magnetic fruits or clouds to hang up your drawings.",
        "etapes": [
          "Shape small flat forms: a strawberry, a cloud, a star.",
          "Smooth them with a damp finger and let them dry completely.",
          "Paint them and wait until the paint is dry.",
          "With an adult, glue a magnet to the back of each shape."
        ],
        "securite": "Magnets are dangerous if swallowed: an adult handles them and keeps them away from younger children."
      },
      "promptImage": "small painted clay fridge magnets shaped like a strawberry, a cloud and a star holding a drawing on a pastel fridge",
      "promptsEtapes": [
        "hands shaping small flat clay forms: a strawberry, a cloud and a star",
        "hands smoothing a small clay cloud with a damp finger",
        "hands painting a clay strawberry red with a fine brush",
        "adult hands gluing a small round magnet to the back of a clay shape"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "animal-argile",
      "titre": "Petit animal en argile",
      "type": "Modelage",
      "duree": 30,
      "attente": 1440,
      "difficulte": "Moyen",
      "materiel": [
        "argile autodurcissante",
        "eau",
        "cure-dent",
        "gouache",
        "pinceau"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un petit renard, un chat ou une tortue à poser sur ton bureau.",
      "etapes": [
        "Fais une grosse boule pour le corps et une plus petite pour la tête.",
        "Assemble-les en griffant un peu les surfaces et en ajoutant une goutte d’eau.",
        "Ajoute les oreilles, la queue et les pattes en petits colombins.",
        "Trace les détails avec un cure-dent, laisse sécher puis peins."
      ],
      "securite": "Le cure-dent est pointu : utilise-le doucement et range-le après.",
      "en": {
        "titre": "Little clay animal",
        "description": "A little fox, cat or turtle to sit on your desk.",
        "etapes": [
          "Make a big ball for the body and a smaller one for the head.",
          "Join them by scratching the surfaces a little and adding a drop of water.",
          "Add ears, a tail and legs from small coils.",
          "Draw the details with a toothpick, let it dry, then paint."
        ],
        "securite": "The toothpick is pointed: use it gently and put it away afterward."
      },
      "promptImage": "a small handmade clay fox figurine painted in soft orange and cream, sitting on a desk next to pencils",
      "promptsEtapes": [
        "two clay balls of different sizes for a body and a head",
        "hands joining a clay head to a body with a drop of water",
        "hands adding small clay ears and a tail to a fox figurine",
        "hands drawing fur details on a clay fox with a toothpick"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "empreintes-feuilles",
      "titre": "Empreintes de feuilles dans l’argile",
      "type": "Modelage",
      "duree": 20,
      "attente": 1440,
      "difficulte": "Très facile",
      "materiel": [
        "argile autodurcissante",
        "feuilles d’arbre",
        "rouleau à pâtisserie",
        "ficelle",
        "cure-dent"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Des médaillons nature qui gardent la trace d’une feuille.",
      "etapes": [
        "Étale l’argile au rouleau sur environ un demi-centimètre.",
        "Pose une feuille, nervures contre l’argile, et appuie avec le rouleau.",
        "Retire la feuille et découpe un cercle autour de l’empreinte avec le cure-dent.",
        "Fais un trou en haut, laisse sécher et passe une ficelle."
      ],
      "securite": "Lave-toi les mains après avoir manipulé l’argile et les feuilles.",
      "en": {
        "titre": "Leaf prints in clay",
        "description": "Nature medallions that keep the print of a leaf.",
        "etapes": [
          "Roll the clay out to about half a centimeter.",
          "Place a leaf, veins against the clay, and press with the rolling pin.",
          "Remove the leaf and cut a circle around the print with the toothpick.",
          "Make a hole at the top, let it dry and thread a string."
        ],
        "securite": "Wash your hands after handling the clay and the leaves."
      },
      "promptImage": "round white clay medallions with delicate leaf vein imprints hanging on twine",
      "promptsEtapes": [
        "hands rolling white air-dry clay flat with a small rolling pin",
        "hands pressing a leaf into the clay with the rolling pin",
        "hands cutting a circle around a leaf vein print in the clay with a toothpick",
        "hands threading twine through a dry clay leaf medallion"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "bougeoir-etoile",
      "titre": "Bougeoir étoile en argile",
      "type": "Modelage",
      "duree": 25,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "argile autodurcissante",
        "eau",
        "cure-dent",
        "bougie LED",
        "gouache",
        "pinceau"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un bougeoir en forme d’étoile pour une lumière douce.",
      "etapes": [
        "Étale une galette d’argile épaisse et découpe une étoile avec un cure-dent.",
        "Appuie la bougie LED au centre pour faire un creux.",
        "Lisse les bords avec un doigt humide.",
        "Laisse sécher, peins l’étoile et pose ta bougie LED."
      ],
      "securite": "Utilise uniquement une bougie LED : l’argile séchée ne protège pas d’une vraie flamme.",
      "en": {
        "titre": "Clay star candle holder",
        "description": "A star-shaped holder for a soft light.",
        "etapes": [
          "Roll out a thick slab of clay and cut out a star with a toothpick.",
          "Press the LED candle into the center to make a hollow.",
          "Smooth the edges with a damp finger.",
          "Let it dry, paint the star and place your LED candle."
        ],
        "securite": "Only use an LED candle: dried clay doesn’t protect from a real flame."
      },
      "promptImage": "a white clay star-shaped candle holder with a glowing LED tea light, cozy evening atmosphere",
      "promptsEtapes": [
        "hands cutting a star shape from a thick slab of white clay with a toothpick",
        "hands pressing an LED tea light into the center of the clay star",
        "hands smoothing the edges of the clay star with a damp finger",
        "hands placing an LED tea light into a painted clay star holder"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "perles-argile",
      "titre": "Perles en argile pour bracelet",
      "type": "Modelage",
      "duree": 30,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "argile autodurcissante",
        "cure-dent",
        "gouache",
        "pinceau",
        "fil élastique"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Fabrique tes propres perles, puis un bracelet unique.",
      "etapes": [
        "Roule de petites boules d’argile de la taille d’un petit pois.",
        "Perce chaque perle avec un cure-dent en tournant doucement.",
        "Laisse sécher les perles sur le cure-dent, puis peins-les.",
        "Enfile-les sur le fil élastique et fais un double nœud."
      ],
      "securite": "Les petites perles ne conviennent pas aux enfants qui portent les objets à la bouche.",
      "en": {
        "titre": "Clay beads for a bracelet",
        "description": "Make your own beads, then a one-of-a-kind bracelet.",
        "etapes": [
          "Roll small balls of clay the size of a pea.",
          "Pierce each bead with a toothpick, turning gently.",
          "Let the beads dry on the toothpick, then paint them.",
          "Thread them on the elastic cord and tie a double knot."
        ],
        "securite": "Small beads are not suitable for children who put objects in their mouths."
      },
      "promptImage": "a bracelet of handmade painted clay beads in pastel colors on a wrist, more beads on the table",
      "promptsEtapes": [
        "hands rolling tiny clay balls the size of peas",
        "hands piercing a clay bead with a toothpick",
        "painted pastel clay beads drying on toothpicks stuck in a clay block",
        "hands threading clay beads onto elastic cord"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "medaillons-pate-sel",
      "titre": "Médaillons en pâte à sel",
      "type": "Modelage",
      "duree": 30,
      "attente": 120,
      "difficulte": "Facile",
      "materiel": [
        "farine",
        "sel",
        "eau",
        "emporte-pièces",
        "gouache",
        "pinceau",
        "ruban",
        "rouleau à pâtisserie"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Une pâte maison avec trois ingrédients pour des décorations à offrir.",
      "etapes": [
        "Mélange deux verres de farine, un verre de sel et un verre d’eau tiède.",
        "Pétris jusqu’à obtenir une pâte lisse, puis étale-la.",
        "Découpe des formes avec des emporte-pièces et fais un trou en haut.",
        "Un adulte les fait cuire à four doux; une fois froides, peins-les."
      ],
      "securite": "La cuisson se fait uniquement avec un adulte; la pâte crue ne se mange pas.",
      "en": {
        "titre": "Salt dough medallions",
        "description": "A homemade three-ingredient dough for decorations to give.",
        "etapes": [
          "Mix two glasses of flour, one glass of salt and one glass of warm water.",
          "Knead until the dough is smooth, then roll it out.",
          "Cut shapes with cookie cutters and make a hole at the top.",
          "An adult bakes them in a low oven; once cool, paint them."
        ],
        "securite": "Baking is only done with an adult; raw dough is not for eating."
      },
      "promptImage": "painted salt dough hearts and stars with ribbon loops on a wooden board",
      "promptsEtapes": [
        "hands mixing flour, salt and water in a large bowl",
        "hands kneading smooth salt dough on a floured table",
        "hands pressing a heart cookie cutter into rolled salt dough",
        "hands painting a baked salt dough star in pastel colors"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "bracelet-bresilien",
      "titre": "Bracelet brésilien",
      "type": "Bijoux",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "fil de coton",
        "ciseaux",
        "ruban adhésif"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Le bracelet d’amitié tressé à nœuds, à échanger avec une copine.",
      "etapes": [
        "Coupe quatre fils de 60 centimètres et fais un nœud en haut.",
        "Scotche le nœud sur la table pour que le bracelet tienne.",
        "Avec le fil de gauche, fais deux nœuds sur chaque fil vers la droite.",
        "Recommence avec le nouveau fil de gauche jusqu’à la bonne longueur, puis noue."
      ],
      "securite": "Demande de l’aide pour nouer le bracelet au poignet sans trop serrer.",
      "en": {
        "titre": "Friendship bracelet",
        "description": "The knotted friendship bracelet to swap with a friend.",
        "etapes": [
          "Cut four 60-centimeter threads and tie a knot at the top.",
          "Tape the knot to the table so the bracelet stays put.",
          "With the left thread, tie two knots on each thread toward the right.",
          "Repeat with the new left thread until it’s long enough, then tie it off."
        ],
        "securite": "Ask for help tying the bracelet on the wrist without making it too tight."
      },
      "promptImage": "two striped friendship bracelets in pastel embroidery thread on a wrist and on the table",
      "promptsEtapes": [
        "hands cutting four lengths of pastel embroidery thread",
        "a knot of threads taped to the edge of a wooden table",
        "hands tying a forward knot with embroidery threads",
        "a half-finished striped friendship bracelet taped to the table"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "collier-pates",
      "titre": "Collier de pâtes peintes",
      "type": "Bijoux",
      "duree": 30,
      "attente": 30,
      "difficulte": "Très facile",
      "materiel": [
        "pâtes sèches",
        "gouache",
        "pinceau",
        "ficelle",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des pâtes du placard qui deviennent des perles colorées.",
      "etapes": [
        "Choisis des pâtes à trou : penne, macaroni ou tubes.",
        "Peins-les de plusieurs couleurs et laisse-les sécher.",
        "Coupe une ficelle assez longue pour passer la tête.",
        "Enfile les pâtes en alternant les couleurs et noue les bouts."
      ],
      "securite": "Protège la table et ne mets pas les pâtes peintes à la bouche.",
      "en": {
        "titre": "Painted pasta necklace",
        "description": "Pasta from the cupboard turned into colorful beads.",
        "etapes": [
          "Choose pasta with holes: penne, macaroni or tubes.",
          "Paint them in several colors and let them dry.",
          "Cut a string long enough to go over your head.",
          "Thread the pasta, alternating colors, and tie the ends."
        ],
        "securite": "Protect the table and don’t put painted pasta in your mouth."
      },
      "promptImage": "a colorful necklace of painted penne pasta in pastel colors laid on a wooden table",
      "promptsEtapes": [
        "a small bowl of dried penne pasta on the table",
        "hands painting penne pasta pieces in pastel colors",
        "hands cutting a long piece of string",
        "hands threading painted pasta onto the string"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "bracelet-tresse",
      "titre": "Bracelet tressé à trois brins",
      "type": "Bijoux",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "laine",
        "ciseaux",
        "ruban adhésif"
      ],
      "cout": 0,
      "occasions": [
        "à deux",
        "cadeau"
      ],
      "description": "La tresse la plus simple pour un bracelet rapide et joli.",
      "etapes": [
        "Coupe trois brins de laine de 40 centimètres et noue-les en haut.",
        "Scotche le nœud sur la table.",
        "Tresse : le brin de droite au milieu, puis celui de gauche au milieu.",
        "Continue jusqu’au bout et fais un nœud pour fermer."
      ],
      "securite": "Ne serre pas trop le bracelet autour du poignet.",
      "en": {
        "titre": "Three-strand braided bracelet",
        "description": "The simplest braid for a quick, pretty bracelet.",
        "etapes": [
          "Cut three 40-centimeter strands of yarn and knot them at the top.",
          "Tape the knot to the table.",
          "Braid: right strand to the middle, then left strand to the middle.",
          "Keep going to the end and tie a knot to close it."
        ],
        "securite": "Don’t tie the bracelet too tightly around the wrist."
      },
      "promptImage": "a braided yarn bracelet in lavender, peach and mint on a wrist",
      "promptsEtapes": [
        "hands cutting three strands of pastel yarn",
        "three knotted yarn strands taped to the table",
        "hands braiding three yarn strands",
        "hands tying a knot at the end of a braided bracelet"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "bracelet-prenom",
      "titre": "Bracelet prénom en perles",
      "type": "Bijoux",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "perles alphabet",
        "perles",
        "fil élastique",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un bracelet avec un prénom ou un mot qui fait sourire.",
      "etapes": [
        "Choisis un mot court et trouve ses lettres.",
        "Coupe un fil élastique un peu plus long que ton poignet.",
        "Enfile des perles de couleur, puis les lettres, puis d’autres perles.",
        "Fais un double nœud bien serré et cache-le dans une perle."
      ],
      "securite": "Les petites perles ne conviennent pas aux enfants qui portent les objets à la bouche.",
      "en": {
        "titre": "Name bead bracelet",
        "description": "A bracelet with a name or a word that makes you smile.",
        "etapes": [
          "Choose a short word and find its letters.",
          "Cut an elastic cord a little longer than your wrist.",
          "Thread colored beads, then the letters, then more beads.",
          "Tie a tight double knot and hide it inside a bead."
        ],
        "securite": "Small beads are not suitable for children who put objects in their mouths."
      },
      "promptImage": "a pastel bead bracelet with a few white letter beads turned sideways so no letters are readable, resting on a wooden table",
      "promptsEtapes": [
        "white letter beads in a small dish, seen from the side so no letters are readable, hands picking one",
        "hands cutting a piece of elastic cord",
        "hands threading pastel beads onto elastic cord",
        "hands tying a double knot on a finished bead bracelet"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "perles-papier",
      "titre": "Collier de perles en papier",
      "type": "Bijoux",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "colle",
        "cure-dent",
        "ciseaux",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des perles roulées dans du papier recyclé, légères et colorées.",
      "etapes": [
        "Découpe de longs triangles fins dans du papier de couleur ou des pages de magazine.",
        "Enroule chaque triangle autour d’un cure-dent en partant du côté large.",
        "Colle la pointe et retire le cure-dent.",
        "Enfile tes perles sur une ficelle et noue-la."
      ],
      "securite": "Demande de l’aide pour découper les triangles bien droits.",
      "en": {
        "titre": "Paper bead necklace",
        "description": "Beads rolled from recycled paper, light and colorful.",
        "etapes": [
          "Cut long thin triangles from colored paper or magazine pages.",
          "Roll each triangle around a toothpick, starting from the wide end.",
          "Glue the tip and slide out the toothpick.",
          "Thread your beads on a string and tie it."
        ],
        "securite": "Ask for help cutting the triangles straight."
      },
      "promptImage": "a necklace of rolled paper beads in plain pastel colors, displayed on a linen cloth",
      "promptsEtapes": [
        "hands cutting long thin triangles from plain pastel colored paper",
        "hands rolling a plain paper triangle around a toothpick",
        "hands gluing the tip of a rolled paper bead",
        "hands threading rolled paper beads onto string"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "scoubidou",
      "titre": "Porte-clé scoubidou",
      "type": "Accessoire",
      "duree": 25,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "fil de scoubidou",
        "anneau",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Le tressage carré coloré pour un porte-clé qui dure.",
      "etapes": [
        "Plie deux fils en deux et croise-les dans l’anneau.",
        "Plie les quatre brins en boucles, chacune passant par-dessus la suivante.",
        "Glisse le dernier brin dans la première boucle et serre doucement.",
        "Répète jusqu’à la longueur voulue et fais un nœud."
      ],
      "securite": "Vérifie que l’anneau est bien fermé avant de l’accrocher.",
      "en": {
        "titre": "Boondoggle keychain",
        "description": "The colorful square weave for a keychain that lasts.",
        "etapes": [
          "Fold two cords in half and cross them through the ring.",
          "Fold the four strands into loops, each over the next one.",
          "Slip the last strand through the first loop and pull gently.",
          "Repeat until it’s long enough and tie a knot."
        ],
        "securite": "Check that the ring is fully closed before hanging it."
      },
      "promptImage": "a square-woven plastic lacing keychain in mint and lavender attached to a backpack zipper",
      "promptsEtapes": [
        "hands crossing two folded plastic lacing cords through a key ring",
        "hands folding four strands into interlocking loops",
        "hands pulling the strands tight to form the first square",
        "a half-finished square scoubidou weave in hands"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "trousse-roulee",
      "titre": "Trousse roulée en feutrine",
      "type": "Accessoire",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "feutrine",
        "colle",
        "ciseaux",
        "ruban",
        "règle",
        "crayon"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une trousse qui se roule pour garder crayons et pinceaux.",
      "etapes": [
        "Découpe un grand rectangle de feutrine et une bande moins haute.",
        "Colle la bande en bas du rectangle sur trois côtés.",
        "Trace des lignes tous les trois centimètres et colle le long pour former des poches.",
        "Colle un ruban sur le côté pour fermer la trousse roulée."
      ],
      "securite": "Laisse bien sécher la colle avant de remplir la trousse.",
      "en": {
        "titre": "Felt pencil roll",
        "description": "A roll-up case to keep pencils and brushes.",
        "etapes": [
          "Cut a large felt rectangle and a shorter strip.",
          "Glue the strip along the bottom of the rectangle on three sides.",
          "Draw lines every three centimeters and glue along them to make pockets.",
          "Glue a ribbon on the side to tie the roll closed."
        ],
        "securite": "Let the glue dry well before filling the case."
      },
      "promptImage": "an open felt pencil roll in sage green with colored pencils tucked in pockets and a peach ribbon tie",
      "promptsEtapes": [
        "hands cutting a large rectangle of sage green felt",
        "hands gluing a felt strip along the bottom of the rectangle",
        "hands drawing pocket lines with a ruler on the felt strip",
        "hands tying the ribbon around a rolled felt pencil case"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "porte-cle-coeur",
      "titre": "Porte-clé cœur en feutrine",
      "type": "Accessoire",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "feutrine",
        "fil",
        "aiguille à bout rond",
        "anneau",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un petit cœur cousu main à accrocher au sac.",
      "etapes": [
        "Découpe deux cœurs identiques dans la feutrine.",
        "Couds le tour au point avant en laissant une petite ouverture.",
        "Remplis le cœur avec des chutes de feutrine, puis finis la couture.",
        "Couds une boucle de fil en haut et accroche l’anneau."
      ],
      "securite": "Utilise une aiguille à bout rond et range-la dans sa boîte après usage.",
      "en": {
        "titre": "Felt heart keychain",
        "description": "A little hand-stitched heart to hang on your bag.",
        "etapes": [
          "Cut two identical hearts from the felt.",
          "Sew around the edge with a running stitch, leaving a small opening.",
          "Stuff the heart with felt scraps, then finish the seam.",
          "Sew a thread loop at the top and attach the ring."
        ],
        "securite": "Use a blunt needle and put it back in its box after use."
      },
      "promptImage": "a small stuffed felt heart keychain in coral with visible white running stitches, hanging from a school bag",
      "promptsEtapes": [
        "hands cutting two coral felt hearts",
        "hands sewing a running stitch around two felt hearts with a blunt needle",
        "hands stuffing small felt scraps into the heart",
        "hands attaching a metal key ring to a felt heart"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "barrette-fleurie",
      "titre": "Barrette fleurie",
      "type": "Accessoire",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "barrette vierge",
        "feutrine",
        "boutons",
        "colle",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une barrette décorée de petites fleurs en feutrine.",
      "etapes": [
        "Découpe trois petites fleurs dans de la feutrine de couleurs différentes.",
        "Colle un bouton au centre de chaque fleur.",
        "Dispose les fleurs sur la barrette pour trouver le bon placement.",
        "Avec un adulte, colle-les sur la barrette et laisse sécher."
      ],
      "securite": "La colle forte s’utilise avec un adulte; les petits boutons ne vont pas à la bouche.",
      "en": {
        "titre": "Flower hair clip",
        "description": "A hair clip decorated with little felt flowers.",
        "etapes": [
          "Cut three little flowers from felt in different colors.",
          "Glue a button in the center of each flower.",
          "Arrange the flowers on the clip to find the right placement.",
          "With an adult, glue them onto the clip and let it dry."
        ],
        "securite": "Strong glue is used with an adult; small buttons don’t go in the mouth."
      },
      "promptImage": "a hair clip decorated with three small felt flowers in pastel colors with button centers",
      "promptsEtapes": [
        "hands cutting small flower shapes from pastel felt",
        "hands gluing a tiny button in the center of a felt flower",
        "three felt flowers arranged on a blank metal hair clip",
        "adult and child hands gluing felt flowers onto the hair clip"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "sac-decore",
      "titre": "Sac en tissu décoré",
      "type": "Accessoire",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "sac en tissu",
        "feutres textiles",
        "carton",
        "crayon"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un sac unique à ton style pour la bibliothèque ou les courses.",
      "etapes": [
        "Glisse un carton dans le sac pour que l’encre ne traverse pas.",
        "Dessine ton motif au crayon léger.",
        "Passe sur les traits et colorie avec les feutres textiles.",
        "Demande à un adulte de fixer les couleurs au fer à repasser."
      ],
      "securite": "Le fer à repasser est utilisé uniquement par un adulte.",
      "en": {
        "titre": "Decorated tote bag",
        "description": "A bag in your own style for the library or shopping.",
        "etapes": [
          "Slide a piece of cardboard inside the bag so the ink doesn’t go through.",
          "Draw your design lightly in pencil.",
          "Trace over the lines and color with fabric markers.",
          "Ask an adult to set the colors with an iron."
        ],
        "securite": "The iron is used only by an adult."
      },
      "promptImage": "a natural cotton tote bag decorated with hand-drawn pastel flowers and a sun with rays, hanging on a chair",
      "promptsEtapes": [
        "hands sliding a piece of cardboard inside a plain cotton tote bag",
        "hands sketching flowers lightly in pencil on the tote bag",
        "hands coloring the design with fabric markers",
        "adult hands ironing the decorated tote bag under a cloth"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "galets-peints",
      "titre": "Galets peints",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "galets",
        "gouache",
        "pinceau",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux",
        "cadeau"
      ],
      "description": "Des cailloux transformés en coccinelles, en cœurs ou en messages.",
      "etapes": [
        "Lave et sèche des galets bien lisses.",
        "Peins une couleur de fond et laisse sécher.",
        "Ajoute les détails au pinceau fin ou au feutre.",
        "Pose tes galets dans un pot de fleurs ou offre-les."
      ],
      "securite": "Ramasse les galets avec l’accord d’un adulte et protège la table.",
      "en": {
        "titre": "Painted pebbles",
        "description": "Stones turned into ladybugs, hearts or messages.",
        "etapes": [
          "Wash and dry some very smooth pebbles.",
          "Paint a background color and let it dry.",
          "Add details with a fine brush or a marker.",
          "Place your pebbles in a flower pot or give them away."
        ],
        "securite": "Collect pebbles with an adult’s permission and protect the table."
      },
      "promptImage": "smooth pebbles painted as a ladybug, a heart and a little cactus, arranged in a terracotta plant pot",
      "promptsEtapes": [
        "hands washing smooth grey pebbles in a bowl of water",
        "hands painting a pebble with a coral background color",
        "hands adding small dots with a fine brush on a painted pebble",
        "hands placing painted pebbles into a terracotta plant pot"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "pot-peint",
      "titre": "Pot de fleurs peint",
      "type": "Déco",
      "duree": 30,
      "attente": 30,
      "difficulte": "Très facile",
      "materiel": [
        "pot en terre",
        "peinture acrylique",
        "pinceau",
        "terreau",
        "graines"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un pot décoré pour faire pousser une plante ou des herbes.",
      "etapes": [
        "Nettoie le pot et laisse-le sécher.",
        "Peins le fond avec la peinture acrylique, puis laisse sécher.",
        "Ajoute des motifs : rayures, pois ou petites fleurs.",
        "Remplis de terreau et sème quelques graines."
      ],
      "securite": "Porte un vieux tee-shirt : la peinture acrylique tache. Lave les pinceaux à l’eau tout de suite et lave-toi les mains après avoir touché la terre.",
      "en": {
        "titre": "Painted flower pot",
        "description": "A decorated pot to grow a plant or herbs.",
        "etapes": [
          "Clean the pot and let it dry.",
          "Paint the base color with acrylic paint, then let it dry.",
          "Add patterns: stripes, dots or little flowers.",
          "Fill it with potting soil and sow a few seeds."
        ],
        "securite": "Wear an old T-shirt: acrylic paint stains. Rinse the brushes with water right away and wash your hands after touching the soil."
      },
      "promptImage": "a terracotta pot painted lavender with white dots and little flowers, with a seedling sprouting on a sunny windowsill",
      "promptsEtapes": [
        "hands wiping a terracotta pot with a cloth",
        "hands painting a terracotta pot lavender with a wide brush",
        "hands adding white dots on the painted pot with the end of a brush",
        "hands sowing seeds into soil in the decorated pot"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "bocal-lumineux",
      "titre": "Bocal lumineux",
      "type": "Déco",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bocal en verre",
        "papier de soie",
        "colle",
        "pinceau",
        "bougie LED"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un bocal recouvert de papier coloré qui devient une veilleuse.",
      "etapes": [
        "Déchire du papier de soie en petits morceaux.",
        "Étale de la colle diluée sur une partie du bocal.",
        "Pose les morceaux en les faisant se chevaucher, puis repasse de la colle.",
        "Laisse sécher et place une bougie LED à l’intérieur."
      ],
      "securite": "Manipule le bocal en verre doucement et utilise seulement une bougie LED.",
      "en": {
        "titre": "Glowing jar",
        "description": "A jar covered in colored paper that becomes a night light.",
        "etapes": [
          "Tear tissue paper into small pieces.",
          "Brush diluted glue onto part of the jar.",
          "Lay the pieces overlapping, then brush more glue on top.",
          "Let it dry and place an LED candle inside."
        ],
        "securite": "Handle the glass jar gently and only use an LED candle."
      },
      "promptImage": "a glass jar covered in overlapping pastel tissue paper glowing from an LED tea light inside, evening light",
      "promptsEtapes": [
        "hands tearing pastel tissue paper into small pieces",
        "hands brushing diluted glue onto a glass jar",
        "hands layering tissue paper pieces on the jar",
        "an LED tea light being placed inside a tissue-paper jar"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "attrape-reves",
      "titre": "Attrape-rêves en assiette",
      "type": "Déco",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "assiette en carton",
        "laine",
        "perforatrice",
        "plumes",
        "perles",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un attrape-rêves léger à accrocher au-dessus du lit.",
      "etapes": [
        "Découpe le centre d’une assiette en carton pour garder l’anneau.",
        "Fais des trous tout autour avec la perforatrice.",
        "Croise la laine d’un trou à l’autre pour faire une toile, en ajoutant des perles.",
        "Attache des brins de laine en bas avec des plumes au bout."
      ],
      "securite": "Un adulte peut aider à découper le centre; accroche-le hors de portée des plus petits.",
      "en": {
        "titre": "Paper plate dreamcatcher",
        "description": "A light dreamcatcher to hang above your bed.",
        "etapes": [
          "Cut out the center of a paper plate, keeping the ring.",
          "Punch holes all around it.",
          "Weave the yarn from hole to hole to make a web, adding beads.",
          "Tie strands of yarn at the bottom with feathers at the ends."
        ],
        "securite": "An adult can help cut the center; hang it out of reach of younger children."
      },
      "promptImage": "a paper plate dreamcatcher with a lavender yarn web, wooden beads and soft feathers hanging above a bed",
      "promptsEtapes": [
        "hands cutting the center out of a paper plate",
        "hands punching holes around a paper plate ring",
        "hands weaving lavender yarn across the ring and adding a bead",
        "hands tying feathers to yarn strands under the dreamcatcher"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "poussin-pompon",
      "titre": "Poussin pompon",
      "type": "Déco",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "laine",
        "carton",
        "ciseaux",
        "feutrine",
        "colle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Un petit poussin tout doux pour le printemps ou Pâques.",
      "etapes": [
        "Découpe deux anneaux de carton et enroule la laine jaune autour.",
        "Coupe la laine entre les deux cartons et noue un fil au milieu.",
        "Retire les cartons et égalise le pompon.",
        "Colle un bec et des pattes en feutrine orange et des yeux."
      ],
      "securite": "Demande de l’aide pour couper la laine entre les cartons.",
      "en": {
        "titre": "Pom-pom chick",
        "description": "A soft little chick for spring or Easter.",
        "etapes": [
          "Cut two cardboard rings and wrap yellow yarn around them.",
          "Cut the yarn between the two rings and tie a thread around the middle.",
          "Remove the cardboard and trim the pom-pom.",
          "Glue on an orange felt beak, feet and eyes."
        ],
        "securite": "Ask for help cutting the yarn between the rings."
      },
      "promptImage": "a fluffy yellow yarn pom-pom chick with an orange felt beak and feet, sitting in a little nest of paper straw",
      "promptsEtapes": [
        "hands wrapping yellow yarn around two cardboard rings",
        "hands cutting the yarn between the cardboard rings",
        "hands trimming a yellow pom-pom with scissors",
        "hands gluing a small orange felt beak onto a yellow pom-pom"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "monstres-pompons",
      "titre": "Petits monstres pompons",
      "type": "Déco",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "laine",
        "carton",
        "ciseaux",
        "feutrine",
        "colle"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des monstres rigolos et tout doux à poser sur ton bureau.",
      "etapes": [
        "Fais un pompon de la couleur de ton choix.",
        "Égalise-le en laissant quelques brins plus longs pour les cheveux.",
        "Découpe des yeux, une bouche et des cornes dans la feutrine.",
        "Colle les détails et donne un nom à ton monstre."
      ],
      "securite": "Garde les ciseaux fermés quand tu ne t’en sers pas.",
      "en": {
        "titre": "Pom-pom monsters",
        "description": "Funny, fluffy monsters to sit on your desk.",
        "etapes": [
          "Make a pom-pom in the color of your choice.",
          "Trim it, leaving a few longer strands for hair.",
          "Cut eyes, a mouth and horns from felt.",
          "Glue on the details and give your monster a name."
        ],
        "securite": "Keep the scissors closed when you’re not using them."
      },
      "promptImage": "three funny fluffy yarn pom-pom monsters in mint, lavender and coral with felt eyes and horns on a desk",
      "promptsEtapes": [
        "hands making a mint yarn pom-pom with cardboard rings",
        "hands trimming a pom-pom leaving a few longer strands",
        "small felt eyes, mouths and horns cut out on the table",
        "hands gluing felt eyes onto a fluffy pom-pom monster"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "mangeoire-oiseaux",
      "titre": "Mangeoire à oiseaux",
      "type": "Déco",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "rouleau en carton",
        "graisse végétale",
        "graines",
        "ficelle"
      ],
      "cout": 1,
      "occasions": [
        "à deux"
      ],
      "description": "Un festin d’hiver pour les oiseaux du jardin ou du balcon.",
      "etapes": [
        "Passe une ficelle dans le rouleau et noue-la pour faire une anse.",
        "Étale la graisse végétale sur tout le rouleau avec une cuillère.",
        "Roule-le dans les graines en appuyant bien.",
        "Accroche la mangeoire à une branche et observe les oiseaux."
      ],
      "securite": "Lave-toi les mains après; choisis des graines sans arachide si quelqu’un est allergique.",
      "en": {
        "titre": "Bird feeder",
        "description": "A winter feast for the birds in the garden or on the balcony.",
        "etapes": [
          "Thread a string through the tube and tie it to make a handle.",
          "Spread vegetable fat all over the tube with a spoon.",
          "Roll it in the seeds, pressing well.",
          "Hang the feeder on a branch and watch the birds."
        ],
        "securite": "Wash your hands afterward; choose peanut-free seeds if someone is allergic."
      },
      "promptImage": "a cardboard tube bird feeder covered in seeds hanging from a winter tree branch with a small robin nearby",
      "promptsEtapes": [
        "hands threading a string through a cardboard tube",
        "hands spreading vegetable fat on a cardboard tube with a spoon",
        "hands rolling the greased tube in a tray of birdseed",
        "hands hanging a seed-covered feeder on a tree branch"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "pinces-decorees",
      "titre": "Pinces à linge décorées",
      "type": "Déco",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "pinces à linge",
        "papier",
        "colle",
        "feutres",
        "ficelle",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Des pinces jolies pour accrocher photos et dessins sur une ficelle.",
      "etapes": [
        "Découpe des bandes de papier de la taille des pinces.",
        "Colle une bande sur le dessus de chaque pince.",
        "Décore avec des petits motifs aux feutres.",
        "Tends une ficelle et accroche tes photos avec les pinces."
      ],
      "securite": "Demande à un adulte de fixer la ficelle au mur.",
      "en": {
        "titre": "Decorated clothespins",
        "description": "Pretty pins to hang photos and drawings on a string.",
        "etapes": [
          "Cut strips of paper the size of the clothespins.",
          "Glue a strip on top of each pin.",
          "Decorate with little patterns using markers.",
          "Stretch a string and hang your photos with the pins."
        ],
        "securite": "Ask an adult to fix the string to the wall."
      },
      "promptImage": "wooden clothespins covered in pastel patterned paper holding small photos and drawings on a string across a wall",
      "promptsEtapes": [
        "hands cutting narrow strips of patterned paper",
        "hands gluing a paper strip on top of a wooden clothespin",
        "hands drawing tiny hearts on decorated clothespins",
        "hands clipping a drawing onto a string with a decorated clothespin"
      ],
      "image": "",
      "imagesEtapes": []
    },
    {
      "id": "bracelet-boutons",
      "titre": "Bracelet de boutons",
      "type": "Bijoux",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "boutons",
        "fil élastique",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Des boutons oubliés dans un tiroir deviennent un bracelet coloré.",
      "etapes": [
        "Choisis des boutons à deux trous et trie-les par couleur et par taille.",
        "Coupe deux fils élastiques un peu plus longs que ton poignet.",
        "Passe un fil dans chaque trou du bouton, puis enfile le suivant de la même façon.",
        "Quand le bracelet fait le tour du poignet, noue les fils ensemble."
      ],
      "securite": "Les petits boutons ne conviennent pas aux enfants qui portent les objets à la bouche.",
      "en": {
        "titre": "Button bracelet",
        "description": "Forgotten buttons from a drawer become a colorful bracelet.",
        "etapes": [
          "Choose two-hole buttons and sort them by color and size.",
          "Cut two elastic cords a little longer than your wrist.",
          "Pass one cord through each hole of a button, then thread the next one the same way.",
          "When the bracelet goes around your wrist, tie the cords together."
        ],
        "securite": "Small buttons are not suitable for children who put objects in their mouths."
      },
      "promptImage": "a colorful bracelet made of stacked pastel buttons on elastic cord, resting next to a small dish of buttons",
      "promptsEtapes": [
        "hands sorting colorful buttons by color in small dishes",
        "hands cutting two pieces of elastic cord",
        "hands threading elastic cords through the holes of a button",
        "hands tying the elastic cords of a finished button bracelet"
      ],
      "image": "",
      "imagesEtapes": []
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
    "2026-12-02": "coupelle-argile",
    "2026-12-03": "bracelet-bresilien",
    "2026-12-04": "guirlande-fanions",
    "2026-12-05": "boite-secrets",
    "2026-12-06": "aimants-argile",
    "2026-12-07": "collier-pates",
    "2026-12-08": "lanterne-papier",
    "2026-12-09": "scoubidou",
    "2026-12-10": "animal-argile",
    "2026-12-11": "bracelet-tresse",
    "2026-12-12": "papillons-accordeon",
    "2026-12-13": "trousse-roulee",
    "2026-12-14": "flocons-papier",
    "2026-12-15": "bracelet-prenom",
    "2026-12-16": "cadre-carton",
    "2026-12-17": "porte-cle-coeur",
    "2026-12-18": "bougeoir-etoile",
    "2026-12-19": "perles-papier",
    "2026-12-20": "boule-noel-feutrine",
    "2026-12-21": "barrette-fleurie",
    "2026-12-22": "perles-argile",
    "2026-12-23": "coeur-origami",
    "2026-12-24": "etoile-papier",
    "2026-12-25": "bracelet-boutons",
    "2026-12-26": "bonhomme-chaussette",
    "2026-12-27": "sac-decore",
    "2026-12-28": "medaillons-pate-sel",
    "2026-12-29": "cocotte-papier",
    "2026-12-30": "marque-page-monstre",
    "2026-12-31": "carnet-cousu",
    "2027-01-01": "carte-voeux",
    "2027-01-02": "enveloppes-pliees",
    "2027-01-03": "mobile-nuages",
    "2027-01-04": "mosaique-papier",
    "2027-01-05": "tableau-laine",
    "2027-01-06": "galets-peints",
    "2027-01-07": "tangram-carton",
    "2027-01-08": "bocal-lumineux",
    "2027-01-09": "attrape-reves",
    "2027-01-10": "monstres-pompons",
    "2027-01-11": "mangeoire-oiseaux",
    "2027-01-12": "pinces-decorees",
    "2027-01-13": "pompon",
    "2027-01-14": "pocket",
    "2027-01-15": "clay",
    "2027-01-16": "bookmark",
    "2027-01-17": "bracelet",
    "2027-01-18": "flower",
    "2027-01-19": "card",
    "2027-01-20": "box",
    "2027-01-21": "coupelle-argile",
    "2027-01-22": "bracelet-bresilien",
    "2027-01-23": "guirlande-fanions",
    "2027-01-24": "boite-secrets",
    "2027-01-25": "aimants-argile",
    "2027-01-26": "collier-pates",
    "2027-01-27": "lanterne-papier",
    "2027-01-28": "scoubidou",
    "2027-01-29": "animal-argile",
    "2027-01-30": "bracelet-tresse",
    "2027-01-31": "papillons-accordeon",
    "2027-02-01": "trousse-roulee",
    "2027-02-02": "flocons-papier",
    "2027-02-03": "bracelet-prenom",
    "2027-02-04": "cadre-carton",
    "2027-02-05": "porte-cle-coeur",
    "2027-02-06": "bougeoir-etoile",
    "2027-02-07": "perles-papier",
    "2027-02-08": "barrette-fleurie",
    "2027-02-09": "perles-argile",
    "2027-02-10": "bracelet-boutons",
    "2027-02-11": "bonhomme-chaussette",
    "2027-02-12": "sac-decore",
    "2027-02-13": "medaillons-pate-sel",
    "2027-02-14": "coeur-origami",
    "2027-02-15": "cocotte-papier",
    "2027-02-16": "marque-page-monstre",
    "2027-02-17": "carnet-cousu",
    "2027-02-18": "enveloppes-pliees",
    "2027-02-19": "mobile-nuages",
    "2027-02-20": "mosaique-papier",
    "2027-02-21": "tableau-laine",
    "2027-02-22": "galets-peints",
    "2027-02-23": "tangram-carton",
    "2027-02-24": "bocal-lumineux",
    "2027-02-25": "attrape-reves",
    "2027-02-26": "monstres-pompons",
    "2027-02-27": "mangeoire-oiseaux",
    "2027-02-28": "pinces-decorees",
    "2027-03-01": "tulipes-papier",
    "2027-03-02": "pot-peint",
    "2027-03-03": "oeufs-carton",
    "2027-03-04": "poussin-pompon",
    "2027-03-05": "pompon",
    "2027-03-06": "pocket",
    "2027-03-07": "clay",
    "2027-03-08": "bookmark",
    "2027-03-09": "bracelet",
    "2027-03-10": "flower",
    "2027-03-11": "card",
    "2027-03-12": "box",
    "2027-03-13": "coupelle-argile",
    "2027-03-14": "bracelet-bresilien",
    "2027-03-15": "guirlande-fanions",
    "2027-03-16": "boite-secrets",
    "2027-03-17": "aimants-argile",
    "2027-03-18": "collier-pates",
    "2027-03-19": "lanterne-papier",
    "2027-03-20": "scoubidou",
    "2027-03-21": "animal-argile",
    "2027-03-22": "bracelet-tresse",
    "2027-03-23": "papillons-accordeon",
    "2027-03-24": "trousse-roulee",
    "2027-03-25": "bracelet-prenom",
    "2027-03-26": "cadre-carton",
    "2027-03-27": "poussin-pompon",
    "2027-03-28": "oeufs-carton",
    "2027-03-29": "porte-cle-coeur",
    "2027-03-30": "bougeoir-etoile",
    "2027-03-31": "perles-papier",
    "2027-04-01": "herbier-cadre",
    "2027-04-02": "planeur-papier",
    "2027-04-03": "barrette-fleurie",
    "2027-04-04": "perles-argile",
    "2027-04-05": "bracelet-boutons",
    "2027-04-06": "sac-decore",
    "2027-04-07": "medaillons-pate-sel",
    "2027-04-08": "coeur-origami",
    "2027-04-09": "cocotte-papier",
    "2027-04-10": "marque-page-monstre",
    "2027-04-11": "carnet-cousu",
    "2027-04-12": "enveloppes-pliees",
    "2027-04-13": "mobile-nuages",
    "2027-04-14": "mosaique-papier",
    "2027-04-15": "tableau-laine",
    "2027-04-16": "galets-peints",
    "2027-04-17": "tangram-carton",
    "2027-04-18": "bocal-lumineux",
    "2027-04-19": "attrape-reves",
    "2027-04-20": "monstres-pompons",
    "2027-04-21": "pinces-decorees",
    "2027-04-22": "tulipes-papier",
    "2027-04-23": "pot-peint",
    "2027-04-24": "pompon",
    "2027-04-25": "pocket",
    "2027-04-26": "clay",
    "2027-04-27": "bookmark",
    "2027-04-28": "bracelet",
    "2027-04-29": "flower",
    "2027-04-30": "card",
    "2027-05-01": "eventail-decore",
    "2027-05-02": "box",
    "2027-05-03": "coupelle-argile",
    "2027-05-04": "bracelet-bresilien",
    "2027-05-05": "guirlande-fanions",
    "2027-05-06": "boite-secrets",
    "2027-05-07": "aimants-argile",
    "2027-05-08": "collier-pates",
    "2027-05-09": "lanterne-papier",
    "2027-05-10": "scoubidou",
    "2027-05-11": "animal-argile",
    "2027-05-12": "bracelet-tresse",
    "2027-05-13": "papillons-accordeon",
    "2027-05-14": "trousse-roulee",
    "2027-05-15": "bracelet-prenom",
    "2027-05-16": "cadre-carton",
    "2027-05-17": "porte-cle-coeur",
    "2027-05-18": "bougeoir-etoile",
    "2027-05-19": "perles-papier",
    "2027-05-20": "herbier-cadre",
    "2027-05-21": "planeur-papier",
    "2027-05-22": "barrette-fleurie",
    "2027-05-23": "perles-argile",
    "2027-05-24": "bracelet-boutons",
    "2027-05-25": "sac-decore",
    "2027-05-26": "medaillons-pate-sel",
    "2027-05-27": "coeur-origami",
    "2027-05-28": "cocotte-papier",
    "2027-05-29": "marque-page-monstre",
    "2027-05-30": "tulipes-papier",
    "2027-05-31": "carnet-cousu",
    "2027-06-01": "enveloppes-pliees",
    "2027-06-02": "mobile-nuages",
    "2027-06-03": "mosaique-papier",
    "2027-06-04": "tableau-laine",
    "2027-06-05": "galets-peints",
    "2027-06-06": "tangram-carton",
    "2027-06-07": "bocal-lumineux",
    "2027-06-08": "attrape-reves",
    "2027-06-09": "monstres-pompons",
    "2027-06-10": "pinces-decorees",
    "2027-06-11": "pot-peint",
    "2027-06-12": "pompon",
    "2027-06-13": "pocket",
    "2027-06-14": "clay",
    "2027-06-15": "bookmark",
    "2027-06-16": "bracelet",
    "2027-06-17": "flower",
    "2027-06-18": "card",
    "2027-06-19": "eventail-decore",
    "2027-06-20": "boite-secrets",
    "2027-06-21": "box",
    "2027-06-22": "coupelle-argile",
    "2027-06-23": "bracelet-bresilien",
    "2027-06-24": "guirlande-fanions",
    "2027-06-25": "aimants-argile",
    "2027-06-26": "collier-pates",
    "2027-06-27": "lanterne-papier",
    "2027-06-28": "scoubidou",
    "2027-06-29": "animal-argile",
    "2027-06-30": "bracelet-tresse",
    "2027-07-01": "papillons-accordeon",
    "2027-07-02": "trousse-roulee",
    "2027-07-03": "bracelet-prenom",
    "2027-07-04": "cadre-carton",
    "2027-07-05": "porte-cle-coeur",
    "2027-07-06": "bougeoir-etoile",
    "2027-07-07": "perles-papier",
    "2027-07-08": "herbier-cadre",
    "2027-07-09": "planeur-papier",
    "2027-07-10": "barrette-fleurie",
    "2027-07-11": "perles-argile",
    "2027-07-12": "bracelet-boutons",
    "2027-07-13": "sac-decore",
    "2027-07-14": "medaillons-pate-sel",
    "2027-07-15": "coeur-origami",
    "2027-07-16": "cocotte-papier",
    "2027-07-17": "marque-page-monstre",
    "2027-07-18": "carnet-cousu",
    "2027-07-19": "enveloppes-pliees",
    "2027-07-20": "mobile-nuages",
    "2027-07-21": "mosaique-papier",
    "2027-07-22": "tableau-laine",
    "2027-07-23": "galets-peints",
    "2027-07-24": "tangram-carton",
    "2027-07-25": "bocal-lumineux",
    "2027-07-26": "attrape-reves",
    "2027-07-27": "monstres-pompons",
    "2027-07-28": "pinces-decorees",
    "2027-07-29": "pompon",
    "2027-07-30": "pocket",
    "2027-07-31": "clay",
    "2027-08-01": "bookmark",
    "2027-08-02": "bracelet",
    "2027-08-03": "flower",
    "2027-08-04": "card",
    "2027-08-05": "eventail-decore",
    "2027-08-06": "boite-secrets",
    "2027-08-07": "box",
    "2027-08-08": "coupelle-argile",
    "2027-08-09": "bracelet-bresilien",
    "2027-08-10": "guirlande-fanions",
    "2027-08-11": "aimants-argile",
    "2027-08-12": "collier-pates",
    "2027-08-13": "lanterne-papier",
    "2027-08-14": "scoubidou",
    "2027-08-15": "animal-argile",
    "2027-08-16": "bracelet-tresse",
    "2027-08-17": "papillons-accordeon",
    "2027-08-18": "trousse-roulee",
    "2027-08-19": "bracelet-prenom",
    "2027-08-20": "cadre-carton",
    "2027-08-21": "porte-cle-coeur",
    "2027-08-22": "bougeoir-etoile",
    "2027-08-23": "perles-papier",
    "2027-08-24": "herbier-cadre",
    "2027-08-25": "planeur-papier",
    "2027-08-26": "barrette-fleurie",
    "2027-08-27": "perles-argile",
    "2027-08-28": "bracelet-boutons",
    "2027-08-29": "sac-decore",
    "2027-08-30": "medaillons-pate-sel",
    "2027-08-31": "coeur-origami",
    "2027-09-01": "empreintes-feuilles",
    "2027-09-02": "couronne-feuilles",
    "2027-09-03": "cocotte-papier",
    "2027-09-04": "marque-page-monstre",
    "2027-09-05": "carnet-cousu",
    "2027-09-06": "enveloppes-pliees",
    "2027-09-07": "mobile-nuages",
    "2027-09-08": "mosaique-papier",
    "2027-09-09": "tableau-laine",
    "2027-09-10": "galets-peints",
    "2027-09-11": "tangram-carton",
    "2027-09-12": "bocal-lumineux",
    "2027-09-13": "attrape-reves",
    "2027-09-14": "monstres-pompons",
    "2027-09-15": "pinces-decorees",
    "2027-09-16": "pompon",
    "2027-09-17": "pocket",
    "2027-09-18": "clay",
    "2027-09-19": "bookmark",
    "2027-09-20": "bracelet",
    "2027-09-21": "flower",
    "2027-09-22": "card",
    "2027-09-23": "boite-secrets",
    "2027-09-24": "box",
    "2027-09-25": "coupelle-argile",
    "2027-09-26": "bracelet-bresilien",
    "2027-09-27": "guirlande-fanions",
    "2027-09-28": "aimants-argile",
    "2027-09-29": "collier-pates",
    "2027-09-30": "lanterne-papier",
    "2027-10-01": "lanterne-citrouille",
    "2027-10-02": "scoubidou",
    "2027-10-03": "animal-argile",
    "2027-10-04": "bracelet-tresse",
    "2027-10-05": "papillons-accordeon",
    "2027-10-06": "trousse-roulee",
    "2027-10-07": "bracelet-prenom",
    "2027-10-08": "cadre-carton",
    "2027-10-09": "porte-cle-coeur",
    "2027-10-10": "bougeoir-etoile",
    "2027-10-11": "perles-papier",
    "2027-10-12": "barrette-fleurie",
    "2027-10-13": "perles-argile",
    "2027-10-14": "bracelet-boutons",
    "2027-10-15": "sac-decore",
    "2027-10-16": "medaillons-pate-sel",
    "2027-10-17": "coeur-origami",
    "2027-10-18": "empreintes-feuilles",
    "2027-10-19": "couronne-feuilles",
    "2027-10-20": "cocotte-papier",
    "2027-10-21": "marque-page-monstre",
    "2027-10-22": "carnet-cousu",
    "2027-10-23": "enveloppes-pliees",
    "2027-10-24": "mobile-nuages",
    "2027-10-25": "mosaique-papier",
    "2027-10-26": "tableau-laine",
    "2027-10-27": "galets-peints",
    "2027-10-28": "tangram-carton",
    "2027-10-29": "bocal-lumineux",
    "2027-10-30": "attrape-reves",
    "2027-10-31": "lanterne-citrouille",
    "2027-11-01": "mangeoire-oiseaux",
    "2027-11-02": "monstres-pompons",
    "2027-11-03": "pinces-decorees",
    "2027-11-04": "pompon",
    "2027-11-05": "pocket",
    "2027-11-06": "clay",
    "2027-11-07": "bookmark",
    "2027-11-08": "bracelet",
    "2027-11-09": "flower",
    "2027-11-10": "card",
    "2027-11-11": "boite-secrets",
    "2027-11-12": "box",
    "2027-11-13": "coupelle-argile",
    "2027-11-14": "bracelet-bresilien",
    "2027-11-15": "guirlande-fanions",
    "2027-11-16": "aimants-argile",
    "2027-11-17": "collier-pates",
    "2027-11-18": "lanterne-papier",
    "2027-11-19": "scoubidou",
    "2027-11-20": "animal-argile",
    "2027-11-21": "bracelet-tresse",
    "2027-11-22": "papillons-accordeon",
    "2027-11-23": "trousse-roulee",
    "2027-11-24": "bracelet-prenom",
    "2027-11-25": "cadre-carton",
    "2027-11-26": "porte-cle-coeur",
    "2027-11-27": "bougeoir-etoile",
    "2027-11-28": "perles-papier",
    "2027-11-29": "barrette-fleurie",
    "2027-11-30": "perles-argile"
  }
};
