// La Fabrique du Jour — contenu éditorial (créations et calendrier).
// Ce fichier ne contient que des données : il peut être modifié sans toucher à index.html.
// Après une modification, changer l'identifiant CACHE dans sw.js pour que les téléphones reçoivent la mise à jour.
//
// Ajouter une création : copier un bloc de « creations », lui donner un « id » unique (lettres minuscules, chiffres, tirets)
// et remplir la partie « en » (anglais) avec autant d'étapes qu'en français.
// Champs : duree et attente en minutes; difficulte = "Très facile", "Facile" ou "Moyen"; cout = 0 (gratuit) ou 1 (petit achat);
// type = "Accessoire", "Modelage", "Papier", "Bijoux", "Déco", "Perles à repasser", "Origami", "Dessin", "Construction", "Jeux", "Histoires et photos" ou "Couture"; occasions = "cadeau" et/ou "à deux";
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
      "image": "assets/creations/pocket/resultat.webp",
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
        "Laisse sécher si tu as utilisé de la colle, puis glisse un petit mot dedans.",
        "Appuie doucement sur les bords pour vérifier qu’ils tiennent : ta pochette est prête à offrir !"
      ],
      "securite": "Demande de l’aide pour utiliser des ciseaux pointus. La couture est facultative : la colle convient aussi.",
      "en": {
        "titre": "Mini felt pouch",
        "description": "A little pouch to personalize and hold a note or tiny treasure.",
        "etapes": [
          "Choose two pieces of felt and cut out two matching shapes.",
          "Glue or sew the sides, leaving the top open.",
          "Decorate the pouch with an initial or cut-out shapes.",
          "If you used glue, let it dry, then tuck a little note inside.",
          "Press gently along the edges to check they hold: your pouch is ready to give!"
        ],
        "securite": "Ask for help with sharp scissors. Sewing is optional; glue works too."
      },
      "promptImage": "a small handmade felt pouch in dusty pink with a cut-out felt initial, a folded note peeking out",
      "promptsEtapes": [
        "hands cutting two identical shapes from pink felt",
        "hands gluing the sides of two felt pieces together",
        "hands decorating a felt pouch with a cut-out felt letter",
        "hands slipping a folded note into a finished felt pouch",
        "hands holding the finished felt pouch with the note peeking out, gently pressing the edges"
      ],
      "imagesEtapes": [
        "assets/creations/pocket/etape-1.webp",
        "assets/creations/pocket/etape-2.webp",
        "assets/creations/pocket/etape-3.webp",
        "assets/creations/pocket/etape-4.webp",
        "assets/creations/pocket/etape-5.webp"
      ]
    },
    {
      "id": "clay",
      "image": "assets/creations/clay/resultat.webp",
      "titre": "Porte-bague en argile",
      "type": "Modelage",
      "duree": 20,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "argile autodurcissante",
        "eau",
        "cure-dent",
        "papier cuisson"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Un petit chat en argile pour garder tes bagues, posé dans sa coupelle.",
      "etapes": [
        "Prends un petit morceau d’argile et roule-le en boule.",
        "Aplatis doucement la base pour qu’elle tienne debout.",
        "Pince le sommet pour former une petite pointe, puis lisse avec un doigt humide.",
        "Pince deux petites oreilles, trace les yeux et les moustaches au cure-dent, puis pose ton chat dans une petite coupelle d’argile. Laisse sécher selon le paquet.",
        "Quand l’argile est bien sèche, pose ton porte-bague sur ta table de chevet et glisses-y tes bagues."
      ],
      "securite": "Ne pas manger l’argile. Protège la table et lave-toi les mains après. Demande à un adulte avant toute cuisson.",
      "en": {
        "titre": "Clay ring holder",
        "description": "A little clay cat to hold your rings, sitting in its own dish.",
        "etapes": [
          "Take a small piece of clay and roll it into a ball.",
          "Gently flatten the base so it can stand.",
          "Pinch the top into a small point, then smooth it with a damp finger.",
          "Pinch two little ears, draw the eyes and whiskers with a toothpick, then set your cat in a small clay dish. Let it dry as directed on the package.",
          "Once the clay is fully dry, set your ring holder on your bedside table and slide your rings on."
        ],
        "securite": "Do not eat the clay. Protect the table and wash your hands afterward. Ask an adult before baking anything."
      },
      "promptImage": "a small white clay cat-shaped cone ring holder sitting in a little clay dish, rings on its ears and in the dish, on a bedside table",
      "promptsEtapes": [
        "hands rolling a small ball of white air-dry clay",
        "hands flattening the base of a clay ball so it stands",
        "hands pinching the top of the clay into a soft point and smoothing it",
        "the cone now has two pinched ears and a cat face drawn with a toothpick, sitting in a small clay dish, drying next to its clay packet",
        "hands touching the finished dry clay cat ring holder in its dish"
      ],
      "imagesEtapes": [
        "assets/creations/clay/etape-1.webp",
        "assets/creations/clay/etape-2.webp",
        "assets/creations/clay/etape-3.webp",
        "assets/creations/clay/etape-4.webp",
        "assets/creations/clay/etape-5.webp"
      ]
    },
    {
      "id": "bookmark",
      "image": "assets/creations/bookmark/resultat.webp",
      "titre": "Marque-page à messages",
      "type": "Papier",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "feutres",
        "ruban",
        "perforatrice",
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
        "Ajoute des couleurs et des motifs simples, par exemple des fleurs.",
        "Fais un trou en haut avec une perforatrice (demande de l’aide si le papier est épais).",
        "Passe un ruban dans le trou et noue-le.",
        "Glisse ton marque-page entre les pages de ton livre, le ruban dépassant en haut."
      ],
      "securite": "Utilise des ciseaux adaptés et demande de l’aide pour percer le papier épais.",
      "en": {
        "titre": "Message bookmark",
        "description": "A one-of-a-kind bookmark to give or keep in your favorite book.",
        "etapes": [
          "Cut a strip of paper to fit your book.",
          "Add colors and simple patterns, such as flowers.",
          "Punch a hole at the top with a hole punch (ask for help if the paper is thick).",
          "Thread a ribbon through the hole and tie it.",
          "Slip your bookmark between the pages of your book, with the ribbon sticking out at the top."
        ],
        "securite": "Use child-safe scissors and ask for help with thick paper."
      },
      "promptImage": "a hand-painted bookmark with coral flowers and a yellow ribbon tassel next to a blue linen book",
      "promptsEtapes": [
        "hands cutting a long strip of thick cream paper with rounded-tip school scissors, a closed book beside it for size",
        "hands drawing small pastel flowers and leaves with felt-tip markers on the bookmark strip",
        "hands punching a neat round hole at the top of the decorated bookmark with a hole punch",
        "hands threading a yellow ribbon through the hole and tying it",
        "hands holding the finished bookmark with its yellow ribbon, ready to slip into a book"
      ],
      "imagesEtapes": [
        "assets/creations/bookmark/etape-1.webp",
        "assets/creations/bookmark/etape-2.webp",
        "assets/creations/bookmark/etape-3.webp",
        "assets/creations/bookmark/etape-4.webp",
        "assets/creations/bookmark/etape-5.webp"
      ]
    },
    {
      "id": "bracelet",
      "image": "assets/creations/bracelet/resultat.webp",
      "titre": "Bracelet de perles et couleurs",
      "type": "Bijoux",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "perles",
        "fil élastique",
        "ciseaux",
        "ruban adhésif"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Joue avec les couleurs pour fabriquer un bracelet qui te ressemble.",
      "etapes": [
        "Mesure le fil autour de ton poignet en gardant un peu de marge, puis scotche un bout sur la table.",
        "Choisis un motif de couleurs et enfile les perles.",
        "Fais un nœud solide et demande à quelqu’un de vérifier.",
        "Coupe le fil qui dépasse avec précaution.",
        "Glisse le bracelet à ton poignet et fais tourner les perles pour vérifier que le nœud tient bien."
      ],
      "securite": "Les petites perles ne conviennent pas aux enfants qui les portent à la bouche. Demande de l’aide pour le nœud et les ciseaux.",
      "en": {
        "titre": "Colorful bead bracelet",
        "description": "Play with colors to make a bracelet that feels like you.",
        "etapes": [
          "Measure the string around your wrist, leaving a little extra, then tape one end to the table.",
          "Choose a color pattern and thread the beads.",
          "Tie a secure knot and ask someone to check it.",
          "Carefully trim the extra string.",
          "Slide the bracelet onto your wrist and turn the beads to check the knot holds."
        ],
        "securite": "Small beads are not suitable for children who may put them in their mouths. Ask for help with the knot and scissors."
      },
      "promptImage": "a colorful bead bracelet on a wrist with small dishes of sorted beads nearby",
      "promptsEtapes": [
        "hands cutting a piece of elastic cord",
        "hands taping one end of the cord to the table",
        "hands threading colorful beads onto the elastic cord",
        "hands tying a double knot on a finished bead bracelet",
        "hands holding up the finished bead bracelet"
      ],
      "imagesEtapes": [
        "assets/creations/bracelet/etape-1.webp",
        "assets/creations/bracelet/etape-2.webp",
        "assets/creations/bracelet/etape-3.webp",
        "assets/creations/bracelet/etape-4.webp",
        "assets/creations/bracelet/etape-5.webp"
      ]
    },
    {
      "id": "flower",
      "image": "assets/creations/flower/resultat.webp",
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
        "Fixe la base avec un petit morceau de ruban adhésif, puis écarte doucement les pétales.",
        "Roule une bande de papier vert pour faire une tige et fixe-la sous la fleur avec un petit morceau d’adhésif."
      ],
      "securite": "Demande de l’aide si le papier est épais à découper.",
      "en": {
        "titre": "Recycled paper flowers",
        "description": "Turn an old sheet of paper into a decorative flower.",
        "etapes": [
          "Draw a spiral on a sheet of scrap paper.",
          "Cut along the spiral line.",
          "Roll it from the outside toward the center, without tightening too much.",
          "Secure the base with a small piece of tape, then gently open the petals.",
          "Roll a strip of green paper into a stem and tape it under the flower."
        ],
        "securite": "Ask for help if the paper is thick and hard to cut."
      },
      "promptImage": "three paper flowers made from recycled paper in a small glass vase",
      "promptsEtapes": [
        "hands drawing one clear spiral with a pencil on plain scrap paper with no printed writing",
        "hands cutting a spiral into a paper circle",
        "hands rolling a paper spiral into a rose shape",
        "hands securing the underside of the rolled paper flower with a small piece of tape and gently opening the petals",
        "hands taping a rolled green paper stem under the paper flower"
      ],
      "imagesEtapes": [
        "assets/creations/flower/etape-1.webp",
        "assets/creations/flower/etape-2.webp",
        "assets/creations/flower/etape-3.webp",
        "assets/creations/flower/etape-4.webp",
        "assets/creations/flower/etape-5.webp"
      ]
    },
    {
      "id": "card",
      "image": "assets/creations/card/resultat.webp",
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
        "Décore la carte et écris ton message.",
        "Ouvre et ferme la carte pour vérifier que le pop-up se déplie bien, puis offre-la."
      ],
      "securite": "Les entailles se font avec des ciseaux adaptés et l’aide d’un adulte.",
      "en": {
        "titre": "Pop-up surprise card",
        "description": "A card with a pop-up surprise inside.",
        "etapes": [
          "Fold a sheet in half to make the card.",
          "Make two small parallel snips on the fold (ask an adult if needed).",
          "Push the tab inward and glue a drawing onto it.",
          "Decorate the card and write your message.",
          "Open and close the card to check the pop-up unfolds nicely, then give it away."
        ],
        "securite": "Make the cuts with child-safe scissors and an adult’s help."
      },
      "promptImage": "an open pop-up card with a colorful drawing standing out in the middle",
      "promptsEtapes": [
        "hands folding a sheet of paper in half to make a card",
        "hands cutting two small parallel slits on the fold",
        "hands pushing the tab inward and gluing a drawing onto it",
        "hands writing a message inside the decorated pop-up card",
        "hands opening the finished pop-up card to show the drawing standing up"
      ],
      "imagesEtapes": [
        "assets/creations/card/etape-1.webp",
        "assets/creations/card/etape-2.webp",
        "assets/creations/card/etape-3.webp",
        "assets/creations/card/etape-4.webp",
        "assets/creations/card/etape-5.webp"
      ]
    },
    {
      "id": "box",
      "image": "assets/creations/box/resultat.webp",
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
        "Ramène les quatre coins au centre, marque les plis, puis rouvre la feuille.",
        "Plie chaque bord jusqu’au pli central, puis rouvre : les plis marquent les futurs côtés.",
        "Relève les côtés le long des plis et rentre les coins à l’intérieur pour former la boîte."
      ],
      "securite": "Aucun outil n’est nécessaire. Choisis une feuille assez épaisse pour qu’elle tienne.",
      "en": {
        "titre": "Little origami box",
        "description": "A folded little box for a note or tiny gift.",
        "etapes": [
          "Place a square sheet in front of you, colored side down.",
          "Fold it in half one way, then the other, and unfold it.",
          "Bring all four corners to the center, crease them, then unfold the sheet.",
          "Fold each edge to the center crease, then unfold; these creases mark the future walls.",
          "Raise the sides along the creases and tuck the corners inside to form the box."
        ],
        "securite": "No tools are needed. Choose paper thick enough to hold its shape."
      },
      "promptImage": "a little folded origami box made of patterned paper with a star inside",
      "promptsEtapes": [
        "a square sheet of patterned paper placed color side down",
        "hands folding the paper in half both ways and opening it",
        "hands folding all four corners exactly to the center crease, then reopening the sheet",
        "hands folding each of the four edges to the center and reopening them to leave clear crease lines",
        "hands raising the folded sides of the origami box and tucking the corners in"
      ],
      "imagesEtapes": [
        "assets/creations/box/etape-1.webp",
        "assets/creations/box/etape-2.webp",
        "assets/creations/box/etape-3.webp",
        "assets/creations/box/etape-4.webp",
        "assets/creations/box/etape-5.webp"
      ]
    },
    {
      "id": "pompon",
      "image": "assets/creations/pompon/resultat.webp",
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
        "Accroche le fil du milieu à l’anneau et égalise les brins avec soin.",
        "Ébouriffe le pompon avec les doigts et recoupe les brins qui dépassent pour qu’il soit bien rond."
      ],
      "securite": "Demande de l’aide pour couper la laine et vérifie que l’anneau est bien fermé.",
      "en": {
        "titre": "Soft pom-pom keychain",
        "description": "A colorful pom-pom to clip onto a pencil case or give as a gift.",
        "etapes": [
          "Wrap the yarn around two fingers or a small piece of cardboard several times.",
          "Slide a piece of yarn under the loop and tie it tightly in the middle.",
          "Cut the loops on both sides to make the pom-pom.",
          "Attach the center yarn to the ring and carefully trim the strands.",
          "Fluff the pompom with your fingers and trim any stray strands so it is nice and round."
        ],
        "securite": "Ask for help cutting the yarn and check that the ring is fully closed."
      },
      "promptImage": "a soft pastel yarn pom-pom keychain hanging from a pencil case zipper",
      "promptsEtapes": [
        "hands wrapping yarn around two fingers many times",
        "hands sliding a thread under the yarn loops and tying it tight",
        "hands cutting the yarn loops on each side",
        "hands attaching the pom-pom to a key ring and trimming it",
        "hands fluffing and trimming the finished pompom keyring"
      ],
      "imagesEtapes": [
        "assets/creations/pompon/etape-1.webp",
        "assets/creations/pompon/etape-2.webp",
        "assets/creations/pompon/etape-3.webp",
        "assets/creations/pompon/etape-4.webp",
        "assets/creations/pompon/etape-5.webp"
      ]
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
        "Sur chacune des quatre entailles, fais chevaucher légèrement les deux bords pour former une pointe en relief, puis colle et maintiens jusqu’à ce qu’elle tienne.",
        "Colle les deux étoiles dos à dos, en décalant les pointes, avec une boucle de ruban glissée entre elles."
      ],
      "securite": "Utilise des ciseaux adaptés et demande de l’aide si le papier est épais.",
      "en": {
        "titre": "Folded paper Christmas star",
        "description": "A big 3D star to hang in the window or on the tree.",
        "etapes": [
          "Cut two paper squares of the same size.",
          "Fold each square in half diagonally both ways, then edge to edge both ways, and open it again.",
          "Cut along the four edge-to-edge folds, from the edge to one third of the way, without reaching the center.",
          "At each of the four cuts, overlap the edges slightly to form one raised point, then glue and hold it until it stays in place.",
          "Glue the two stars back to back, with the points offset and a ribbon loop tucked between them."
        ],
        "securite": "Use child-safe scissors and ask for help if the paper is thick."
      },
      "promptImage": "a finished 3D folded paper Christmas star in soft cream and blush pink paper, hanging by a thin ribbon in front of a window",
      "promptsEtapes": [
        "two square sheets of pastel paper and child-safe scissors on the table, hands cutting the second square",
        "hands folding a paper square diagonally, fold lines visible in a star pattern",
        "hands cutting short slits along the folds of a paper square from the edges",
        "one complete folded square with all four raised points formed; hands gluing and pressing the fourth overlapping flap, other three raised points already visible",
        "hands gluing two paper stars back to back with a ribbon loop between them"
      ],
      "image": "assets/creations/etoile-papier/resultat.webp",
      "imagesEtapes": [
        "assets/creations/etoile-papier/etape-1.webp",
        "assets/creations/etoile-papier/etape-2.webp",
        "assets/creations/etoile-papier/etape-3.webp",
        "assets/creations/etoile-papier/etape-4.webp",
        "assets/creations/etoile-papier/etape-5.webp"
      ]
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
        "Dessine des petites formes sur les bords du triangle plié.",
        "Découpe les formes, puis déplie le papier pli par pli, doucement, sans tirer pour ne pas le déchirer.",
        "Aplatis doucement ton flocon sous un livre, puis colle-le sur une vitre avec un petit morceau d’adhésif."
      ],
      "securite": "Garde les doigts loin de la lame et découpe sur une surface stable.",
      "en": {
        "titre": "Cut-out paper snowflakes",
        "description": "Unique snowflakes to decorate the windows in winter.",
        "etapes": [
          "Cut a circle or a square from a white sheet of paper.",
          "Fold the sheet in half, then into thirds to make a triangle.",
          "Draw little shapes along the edges of the folded triangle.",
          "Cut out the shapes, then unfold the paper one fold at a time, gently, without pulling so it does not tear.",
          "Flatten your snowflake gently under a book, then tape it to a window."
        ],
        "securite": "Keep your fingers away from the blade and cut on a steady surface."
      },
      "promptImage": "several delicate white paper snowflakes taped on a sunny window pane, soft winter light",
      "promptsEtapes": [
        "hands cutting a circle out of white paper",
        "hands folding the paper circle into a small triangle",
        "hands using a pencil to mark simple small shapes on the folded triangle, then cutting those notches with rounded-tip scissors",
        "hands carefully opening the first layer of folds so the emerging snowflake pattern becomes visible",
        "hands flattening the unfolded paper snowflake on the table"
      ],
      "image": "assets/creations/flocons-papier/resultat.webp",
      "imagesEtapes": [
        "assets/creations/flocons-papier/etape-1.webp",
        "assets/creations/flocons-papier/etape-2.webp",
        "assets/creations/flocons-papier/etape-3.webp",
        "assets/creations/flocons-papier/etape-4.webp",
        "assets/creations/flocons-papier/etape-5.webp"
      ]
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
        "Sur le devant, dessine un rectangle et découpe le haut, le bas et la ligne centrale, en gardant les deux côtés attachés pour former les charnières des volets.",
        "Décore l’extérieur des volets avec des motifs de saison.",
        "Carte fermée, dessine un petit cœur sur la partie visible derrière les deux volets.",
        "Ouvre les volets pour découvrir le cœur caché, puis écris ton message à l’intérieur."
      ],
      "securite": "Demande l’aide d’un adulte pour découper les volets si les ciseaux sont pointus.",
      "en": {
        "titre": "Greeting card with shutters",
        "description": "A card that opens like a little window onto your message.",
        "etapes": [
          "Fold a thick sheet in half to make the card.",
          "On the front, draw a rectangle and cut the top and bottom lines plus the center divider, leaving the two side hinges attached to make shutters.",
          "Decorate the outside of the shutters with seasonal patterns.",
          "With the card closed, draw a small heart on the inner card panel behind the two shutters.",
          "Open the flaps to reveal the hidden heart, then write your message inside."
        ],
        "securite": "Ask an adult to help cut the shutters if the scissors are pointed."
      },
      "promptImage": "a handmade greeting card with two little paper shutters opened, revealing a small drawn heart inside, colored marker decorations, no text",
      "promptsEtapes": [
        "hands folding a thick sheet of cream paper in half",
        "hands cutting an H-shaped opening on the front of a card to make two shutters",
        "hands decorating little card shutters with colorful markers",
        "hands drawing a small heart on the inner card panel behind the closed shutters, no words",
        "hands opening the two flaps of the card to reveal the heart"
      ],
      "image": "assets/creations/carte-voeux/resultat.webp",
      "imagesEtapes": [
        "assets/creations/carte-voeux/etape-1.webp",
        "assets/creations/carte-voeux/etape-2.webp",
        "assets/creations/carte-voeux/etape-3.webp",
        "assets/creations/carte-voeux/etape-4.webp",
        "assets/creations/carte-voeux/etape-5.webp"
      ]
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
        "Retourne, replie les petites pointes du haut et des côtés pour arrondir le cœur.",
        "Glisse ton cœur sur le coin d’une page pour en faire un marque-page, ou offre-le."
      ],
      "securite": "Aucun outil n’est nécessaire.",
      "en": {
        "titre": "Origami heart",
        "description": "A little folded heart to slip into a letter or a book.",
        "etapes": [
          "Take a square of paper, color side down, and fold it in half both ways.",
          "Bring the bottom edge to the center, then the top edge down to the bottom.",
          "Fold the sides up along the middle line.",
          "Turn it over and fold the small top and side points to round the heart.",
          "Slide your heart over the corner of a page to use it as a bookmark, or give it away."
        ],
        "securite": "No tools are needed."
      },
      "promptImage": "three small origami hearts in pink, coral and lavender paper resting on an open book",
      "promptsEtapes": [
        "hands folding a pink paper square in half, crease lines visible",
        "hands folding the bottom edge of the paper to the center line",
        "hands folding both sides of the paper upward along the middle",
        "hands shaping the top corners of a nearly finished origami heart",
        "hands holding the finished origami heart"
      ],
      "image": "assets/creations/coeur-origami/resultat.webp",
      "imagesEtapes": [
        "assets/creations/coeur-origami/etape-1.webp",
        "assets/creations/coeur-origami/etape-2.webp",
        "assets/creations/coeur-origami/etape-3.webp",
        "assets/creations/coeur-origami/etape-4.webp",
        "assets/creations/coeur-origami/etape-5.webp"
      ]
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
        "Espace bien les fanions puis laisse sécher avant d’accrocher.",
        "Avec l’aide d’un adulte, accroche ta guirlande au mur ou au-dessus de ton bureau."
      ],
      "securite": "Demande à un adulte de t’aider à accrocher la guirlande en hauteur.",
      "en": {
        "titre": "Paper bunting",
        "description": "A cheerful garland to decorate your room or a party.",
        "etapes": [
          "Draw a triangle on cardstock to make a template.",
          "Trace and cut about ten triangles from colored paper.",
          "Fold the top of each flag over the string and glue it.",
          "Space the flags evenly and let them dry before hanging.",
          "With an adult’s help, hang your garland on the wall or above your desk."
        ],
        "securite": "Ask an adult to help you hang the garland up high."
      },
      "promptImage": "a pastel paper bunting garland hanging across a bright bedroom wall",
      "promptsEtapes": [
        "hands drawing a triangle template on thin card with a pencil",
        "a stack of cut pastel paper triangles, hands cutting one more",
        "hands folding the top of a paper flag over a string and gluing it",
        "a long row of paper flags drying on the table along a string",
        "hands adjusting the spacing of the paper flags on the garland string"
      ],
      "image": "assets/creations/guirlande-fanions/resultat.webp",
      "imagesEtapes": [
        "assets/creations/guirlande-fanions/etape-1.webp",
        "assets/creations/guirlande-fanions/etape-2.webp",
        "assets/creations/guirlande-fanions/etape-3.webp",
        "assets/creations/guirlande-fanions/etape-4.webp",
        "assets/creations/guirlande-fanions/etape-5.webp"
      ]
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
        "Enroule la feuille en cylindre, colle les bords et ajoute une anse en papier.",
        "Colle une bande de papier en anse, d’un côté à l’autre du haut de la lanterne, et laisse sécher."
      ],
      "securite": "Utilise seulement une bougie LED à l’intérieur, jamais une vraie flamme.",
      "en": {
        "titre": "Cut paper lantern",
        "description": "A cut-out lantern that makes the light dance.",
        "etapes": [
          "Fold a sheet in half lengthwise.",
          "Draw lines every two centimeters from the fold, without reaching the edge.",
          "Cut along the lines, then unfold the sheet.",
          "Roll the sheet into a cylinder, glue the edges and add a paper handle.",
          "Glue a strip of paper across the top of the lantern as a handle and let it dry."
        ],
        "securite": "Only use an LED candle inside, never a real flame."
      },
      "promptImage": "a small slatted paper lantern in coral paper glowing softly from an LED tea light, cozy evening table",
      "promptsEtapes": [
        "hands folding a sheet of coral paper in half lengthwise",
        "hands drawing evenly spaced pencil lines from the fold with a ruler",
        "hands cutting along the pencil lines of the folded paper",
        "hands rolling the cut paper into a lantern shape and gluing the edge",
        "hands gluing a paper handle across the top of the paper lantern"
      ],
      "image": "assets/creations/lanterne-papier/resultat.webp",
      "imagesEtapes": [
        "assets/creations/lanterne-papier/etape-1.webp",
        "assets/creations/lanterne-papier/etape-2.webp",
        "assets/creations/lanterne-papier/etape-3.webp",
        "assets/creations/lanterne-papier/etape-4.webp",
        "assets/creations/lanterne-papier/etape-5.webp"
      ]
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
        "Joue avec un ami : il choisit une couleur et un numéro, tu ouvres et fermes la cocotte, puis tu lis le défi caché."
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
          "Play with a friend: they pick a color and a number, you open and close the fortune teller, then read the hidden challenge."
        ],
        "securite": "Choose kind challenges that everyone wants to try."
      },
      "promptImage": "a colorful paper fortune teller with pastel color spots, held open by a child's fingers",
      "promptsEtapes": [
        "hands folding a paper square diagonally with crease lines visible",
        "hands folding the four corners of the paper to the center",
        "fingers slipped under the flaps to shape a paper fortune teller",
        "hands coloring the outer flaps of a fortune teller with pastel markers, no writing",
        "hands playing with the finished paper fortune teller while a friend points at it"
      ],
      "image": "assets/creations/cocotte-papier/resultat.webp",
      "imagesEtapes": [
        "assets/creations/cocotte-papier/etape-1.webp",
        "assets/creations/cocotte-papier/etape-2.webp",
        "assets/creations/cocotte-papier/etape-3.webp",
        "assets/creations/cocotte-papier/etape-4.webp",
        "assets/creations/cocotte-papier/etape-5.webp"
      ]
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
        "Colle des yeux et des dents en papier blanc pour lui donner une tête de monstre, puis glisse-le sur le coin d’une page."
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
          "Glue on white paper eyes and teeth to give it a monster face, then slip it over the corner of a page."
        ],
        "securite": "Ask for help with the small cuts."
      },
      "promptImage": "a funny mint green paper monster corner bookmark with white paper teeth biting the corner of a book page",
      "promptsEtapes": [
        "hands folding a mint green paper square into a triangle",
        "hands folding the bottom corners of the triangle up to the top point",
        "hands folding one layer of the top point down to form a pocket",
        "hands tucking the side corners into the paper pocket",
        "hands gluing paper eyes and teeth onto the green corner bookmark"
      ],
      "image": "assets/creations/marque-page-monstre/resultat.webp",
      "imagesEtapes": [
        "assets/creations/marque-page-monstre/etape-1.webp",
        "assets/creations/marque-page-monstre/etape-2.webp",
        "assets/creations/marque-page-monstre/etape-3.webp",
        "assets/creations/marque-page-monstre/etape-4.webp",
        "assets/creations/marque-page-monstre/etape-5.webp"
      ]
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
        "Fais un nœud à l’intérieur et décore la couverture.",
        "Ferme ton carnet, appuie bien sur le pli pour l’aplatir et écris ton prénom sur la première page."
      ],
      "securite": "Un adulte perce les trous avec un poinçon; utilise une aiguille à bout rond.",
      "en": {
        "titre": "Little stitched notebook",
        "description": "A real little notebook for your ideas, sewn by hand.",
        "etapes": [
          "Fold four sheets in half and slip them into a folded cardstock cover.",
          "Mark three dots on the fold, in the middle and one centimeter from the edges.",
          "With an adult’s help, pierce the holes, then thread in the order middle, top, middle, bottom.",
          "Tie a knot inside and decorate the cover.",
          "Close your notebook, press the fold flat and write your name on the first page."
        ],
        "securite": "An adult pierces the holes with an awl; use a blunt needle."
      },
      "promptImage": "a small handmade notebook with a pastel card cover and visible coral thread binding on the spine",
      "promptsEtapes": [
        "hands nesting folded sheets of paper inside a folded card cover",
        "hands marking three pencil dots along the folded spine",
        "hands pulling coral thread through the spine with a blunt needle",
        "hands tying a small knot inside the notebook and decorating the cover",
        "hands holding the finished stitched notebook with its decorated cover"
      ],
      "image": "assets/creations/carnet-cousu/resultat.webp",
      "imagesEtapes": [
        "assets/creations/carnet-cousu/etape-1.webp",
        "assets/creations/carnet-cousu/etape-2.webp",
        "assets/creations/carnet-cousu/etape-3.webp",
        "assets/creations/carnet-cousu/etape-4.webp",
        "assets/creations/carnet-cousu/etape-5.webp"
      ]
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
        "bouton",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des enveloppes faites main pour tes lettres et tes petits mots.",
      "etapes": [
        "Pose une feuille carrée en losange devant toi.",
        "Plie les pointes gauche et droite vers le centre.",
        "Remonte la pointe du bas et colle seulement ses deux bords sur les rabats, en laissant le haut ouvert.",
        "Colle un bouton plat au centre du devant de l’enveloppe et laisse-le bien sécher.",
        "Avec l’aide d’un adulte, fais une petite fente sur le rabat du haut pour le fermer sur le bouton."
      ],
      "securite": "Utilise des ciseaux à bouts ronds pour découper la fente; un adulte vérifie son alignement avec le bouton.",
      "en": {
        "titre": "Folded envelopes",
        "description": "Handmade envelopes for your letters and little notes.",
        "etapes": [
          "Place a square sheet in front of you like a diamond.",
          "Fold the left and right points to the center.",
          "Fold the bottom point up and glue only its two side edges to the flaps, leaving the top open.",
          "Glue one flat button at the center front of the envelope and let it dry completely.",
          "With an adult’s help, cut a small slit in the top flap so it closes over the button."
        ],
        "securite": "Use rounded-tip scissors for the slit; an adult should check that it lines up with the button."
      },
      "promptImage": "a handmade pastel paper envelope with its top flap fastened over a small flat button using a matching slit, a blank note inside",
      "promptsEtapes": [
        "a square sheet of patterned paper placed as a diamond on the table",
        "hands folding the side points of the paper to the center",
        "hands gluing only the two side edges of the raised bottom flap onto the folded side flaps, leaving the top opening clear",
        "hands gluing one flat button to the center front of the envelope pocket",
        "hands cutting a small slit in the envelope flap near the button with round-tip scissors"
      ],
      "image": "assets/creations/enveloppes-pliees/resultat.webp",
      "imagesEtapes": [
        "assets/creations/enveloppes-pliees/etape-1.webp",
        "assets/creations/enveloppes-pliees/etape-2.webp",
        "assets/creations/enveloppes-pliees/etape-3.webp",
        "assets/creations/enveloppes-pliees/etape-4.webp",
        "assets/creations/enveloppes-pliees/etape-5.webp"
      ]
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
        "Complète le fond avec une autre couleur et laisse sécher.",
        "Appuie sur toute la mosaïque avec la main pour bien coller les bords, puis laisse sécher à plat avant de l’exposer."
      ],
      "securite": "Range les petits morceaux pour qu’ils ne traînent pas par terre.",
      "en": {
        "titre": "Torn paper mosaic",
        "description": "A colorful picture made of small pieces of paper.",
        "etapes": [
          "Draw a simple shape in pencil: an animal, a fruit or a heart.",
          "Tear colored paper into small pieces and sort them by color.",
          "Glue the pieces inside the drawing, close together.",
          "Fill the background with another color and let it dry.",
          "Press over the whole mosaic with your hand so the edges stick, then let it dry flat before displaying it."
        ],
        "securite": "Tidy up the small pieces so they don’t end up on the floor."
      },
      "promptImage": "a torn paper mosaic of a fox made of small orange, cream and sage green paper pieces",
      "promptsEtapes": [
        "hands drawing a simple fox outline in pencil on thick paper",
        "small piles of torn colored paper sorted by color, hands tearing more",
        "hands gluing small orange paper pieces inside the pencil outline",
        "hands filling the background of the mosaic with sage green pieces",
        "hands pressing the finished paper mosaic flat on the table"
      ],
      "image": "assets/creations/mosaique-papier/resultat.webp",
      "imagesEtapes": [
        "assets/creations/mosaique-papier/etape-1.webp",
        "assets/creations/mosaique-papier/etape-2.webp",
        "assets/creations/mosaique-papier/etape-3.webp",
        "assets/creations/mosaique-papier/etape-4.webp",
        "assets/creations/mosaique-papier/etape-5.webp"
      ]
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
        "Plie l’avion en deux, abaisse les ailes et décore-les.",
        "Tiens l’avion par le dessous, près du nez, et lance-le doucement droit devant toi, loin des visages."
      ],
      "securite": "Lance ton planeur loin des visages et des animaux.",
      "en": {
        "titre": "Paper glider",
        "description": "A plane that glides a long way: throw it gently and see how far it goes.",
        "etapes": [
          "Fold a sheet in half lengthwise and open it again.",
          "Fold the two top corners to the center fold.",
          "Fold the edges to the center again to make a pointed nose.",
          "Fold the plane in half, lower the wings and decorate them.",
          "Hold the plane underneath, near the nose, and launch it gently straight ahead, away from faces."
        ],
        "securite": "Throw your glider away from faces and pets."
      },
      "promptImage": "a decorated paper glider with little drawn stars on the wings, gliding above a garden lawn",
      "promptsEtapes": [
        "hands folding a sheet of paper in half lengthwise",
        "hands folding the top corners of the paper to the center line",
        "hands folding the edges again to make a pointed nose",
        "hands lowering the wings of a paper glider and drawing stars on them",
        "hands holding the finished decorated paper plane ready to launch"
      ],
      "image": "assets/creations/planeur-papier/resultat.webp",
      "imagesEtapes": [
        "assets/creations/planeur-papier/etape-1.webp",
        "assets/creations/planeur-papier/etape-2.webp",
        "assets/creations/planeur-papier/etape-3.webp",
        "assets/creations/planeur-papier/etape-4.webp",
        "assets/creations/planeur-papier/etape-5.webp"
      ]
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
        "Choisis des papiers à motifs ou décore-les, puis plie chacun en accordéon.",
        "Pose le petit sur le grand et serre-les au milieu avec un cure-pipe.",
        "Tortille le cure-pipe pour faire les antennes et écarte les ailes.",
        "Écarte doucement les ailes en éventail et pose ton papillon sur une plante ou une étagère."
      ],
      "securite": "Plie les bouts des cure-pipes pour qu’ils ne piquent pas.",
      "en": {
        "titre": "Accordion butterflies",
        "description": "Light butterflies to place on a frame or a plant.",
        "etapes": [
          "Cut two rectangles of paper, a big one and a small one.",
          "Pick patterned paper or decorate it, then fold each piece like an accordion.",
          "Place the small one on the big one and pinch them in the middle with a pipe cleaner.",
          "Twist the pipe cleaner to make antennae and spread the wings.",
          "Gently spread the wings like a fan and set your butterfly on a plant or a shelf."
        ],
        "securite": "Bend the ends of the pipe cleaners so they don’t poke."
      },
      "promptImage": "three accordion-folded paper butterflies in lavender, peach and mint perched on a small houseplant",
      "promptsEtapes": [
        "hands cutting two pastel paper rectangles of different sizes",
        "hands folding a decorated paper rectangle like an accordion",
        "hands pinching two folded papers together with a pipe cleaner",
        "hands twisting pipe cleaner antennae on a paper butterfly",
        "hands spreading the wings of the finished accordion butterfly"
      ],
      "image": "assets/creations/papillons-accordeon/resultat.webp",
      "imagesEtapes": [
        "assets/creations/papillons-accordeon/etape-1.webp",
        "assets/creations/papillons-accordeon/etape-2.webp",
        "assets/creations/papillons-accordeon/etape-3.webp",
        "assets/creations/papillons-accordeon/etape-4.webp",
        "assets/creations/papillons-accordeon/etape-5.webp"
      ]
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
        "Scotche un bâtonnet de chaque côté pour faire le manche.",
        "Ouvre l’éventail en écartant les deux bâtonnets et évente-toi doucement."
      ],
      "securite": "Aucun outil coupant n’est nécessaire.",
      "en": {
        "titre": "Decorated hand fan",
        "description": "A fan for hot days, with your own patterns.",
        "etapes": [
          "Decorate a whole sheet with patterns.",
          "Fold the sheet like an accordion across its width.",
          "Pinch the bottom and wrap it with tape.",
          "Tape one craft stick on each side to make the handle.",
          "Open the fan by spreading the two sticks apart and fan yourself gently."
        ],
        "securite": "No sharp tools are needed."
      },
      "promptImage": "an open hand-decorated paper fan with wavy pastel patterns and a wooden stick handle",
      "promptsEtapes": [
        "hands drawing wavy patterns across a whole sheet of paper",
        "hands folding the decorated paper into narrow accordion pleats",
        "hands wrapping tape around the pinched bottom of the folded paper",
        "hands taping one wooden craft stick on each side as a handle",
        "hands holding the finished fan open by its two sticks"
      ],
      "image": "assets/creations/eventail-decore/resultat.webp",
      "imagesEtapes": [
        "assets/creations/eventail-decore/etape-1.webp",
        "assets/creations/eventail-decore/etape-2.webp",
        "assets/creations/eventail-decore/etape-3.webp",
        "assets/creations/eventail-decore/etape-4.webp",
        "assets/creations/eventail-decore/etape-5.webp"
      ]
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
        "Trace une diagonale et les lignes du tangram sur le carré, sans le découper.",
        "Colorie les sept zones de couleurs différentes en gardant le carton entier.",
        "Un adulte peut t’aider à découper les sept pièces le long des lignes.",
        "Avec les sept pièces, forme une silhouette simple comme un bateau."
      ],
      "securite": "Demande de l’aide si le carton est épais à découper.",
      "en": {
        "titre": "Cardboard tangram",
        "description": "The seven-piece puzzle to make cats, boats and more.",
        "etapes": [
          "Draw a 15-centimeter square on thin cardboard.",
          "Draw a diagonal and the tangram lines on the square without cutting it.",
          "Color the seven areas in different colors while keeping the cardboard in one piece.",
          "An adult can help you cut out the seven pieces along the lines.",
          "Use the seven pieces to make a simple shape such as a boat."
        ],
        "securite": "Ask for help if the cardstock is too thick to cut."
      },
      "promptImage": "seven colorful cardboard tangram pieces arranged into a sitting cat shape on a wooden table",
      "promptsEtapes": [
        "hands drawing a square on thin cream cardboard with a ruler and pencil",
        "the uncut square showing the classic tangram pencil lines drawn with a ruler, one diagonal and all seven piece outlines",
        "the same uncut square, hands coloring the seven areas inside the pencil lines in different pastel colors with colored pencils",
        "the same colored square being cut along the pencil lines with rounded-tip school scissors; a few pieces separated and the remaining parts still joined",
        "the same seven colored tangram pieces arranged by hands into a simple sailing boat silhouette"
      ],
      "image": "assets/creations/tangram-carton/resultat.webp",
      "imagesEtapes": [
        "assets/creations/tangram-carton/etape-1.webp",
        "assets/creations/tangram-carton/etape-2.webp",
        "assets/creations/tangram-carton/etape-3.webp",
        "assets/creations/tangram-carton/etape-4.webp",
        "assets/creations/tangram-carton/etape-5.webp"
      ]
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
        "Colle les deux cartons sur trois côtés et glisse ta photo par le haut.",
        "Pose ton cadre sur une étagère, appuyé contre le mur ou contre des livres."
      ],
      "securite": "Un adulte aide à découper la fenêtre au cutter si besoin; protège la table pour la peinture.",
      "en": {
        "titre": "Cardboard photo frame",
        "description": "A frame for your favorite photo or drawing.",
        "etapes": [
          "Cut two cardboard rectangles of the same size.",
          "In one of them, cut a window in the middle, leaving a wide border.",
          "Paint the frame and let it dry.",
          "Glue the two pieces on three sides and slide your photo in from the top.",
          "Stand your frame on a shelf, leaning against the wall or some books."
        ],
        "securite": "An adult helps cut the window with a craft knife if needed; protect the table when painting."
      },
      "promptImage": "a handmade painted cardboard photo frame in sage green with little dots, holding a child's drawing, standing on a shelf",
      "promptsEtapes": [
        "hands cutting two cardboard rectangles of the same size",
        "a cardboard rectangle with a window cut out in the middle",
        "hands painting a cardboard frame sage green with a brush",
        "hands gluing the painted frame onto its back on three sides, a drawing ready to slide in",
        "hands holding the finished cardboard frame with the drawing inside"
      ],
      "image": "assets/creations/cadre-carton/resultat.webp",
      "imagesEtapes": [
        "assets/creations/cadre-carton/etape-1.webp",
        "assets/creations/cadre-carton/etape-2.webp",
        "assets/creations/cadre-carton/etape-3.webp",
        "assets/creations/cadre-carton/etape-4.webp",
        "assets/creations/cadre-carton/etape-5.webp"
      ]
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
        "feutres",
        "feutrine"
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
        "Replie l’autre bout pour faire un couvercle qui s’ouvre.",
        "Colle une initiale en feutrine sur le devant, glisse tes petits trésors dedans et referme le couvercle."
      ],
      "securite": "Utilise un rouleau propre et sec.",
      "en": {
        "titre": "Cardboard tube secret box",
        "description": "A little hiding box for your treasures.",
        "etapes": [
          "Gently flatten a cardboard tube.",
          "Fold one end inward in a curve to close the bottom.",
          "Cover the tube with decorated paper and glue it.",
          "Fold the other end to make a lid that opens.",
          "Glue a felt initial on the front, tuck your little treasures inside and close the lid."
        ],
        "securite": "Use a clean, dry tube."
      },
      "promptImage": "a small pillow box made from a cardboard tube covered in pastel patterned paper, with a tiny note peeking out",
      "promptsEtapes": [
        "hands gently flattening a cardboard tube",
        "hands folding one end of the tube inward in a curved shape",
        "hands wrapping the tube in patterned paper",
        "hands opening the curved lid of a finished pillow box",
        "hands closing the lid of the finished decorated roll box with a felt initial"
      ],
      "image": "assets/creations/boite-secrets/resultat.webp",
      "imagesEtapes": [
        "assets/creations/boite-secrets/etape-1.webp",
        "assets/creations/boite-secrets/etape-2.webp",
        "assets/creations/boite-secrets/etape-3.webp",
        "assets/creations/boite-secrets/etape-4.webp",
        "assets/creations/boite-secrets/etape-5.webp"
      ]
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
        "Colle ou couds le tour des deux cercles, avec une boucle de ruban glissée entre eux.",
        "Ajoute ton initiale en feutrine au centre, puis accroche ta boule au sapin par sa boucle."
      ],
      "securite": "Les petits boutons ne conviennent pas aux enfants qui portent les objets à la bouche.",
      "en": {
        "titre": "Felt Christmas ornament",
        "description": "A soft decoration to hang on the tree or give as a gift.",
        "etapes": [
          "Trace two identical circles on the felt and cut them out.",
          "Cut small shapes: a star, a heart, a snowflake.",
          "Glue the shapes onto one circle and add buttons.",
          "Glue or sew around the edge of the two circles, with a ribbon loop tucked between them.",
          "Add your felt initial in the middle, then hang your ornament on the tree by its loop."
        ],
        "securite": "Small buttons are not suitable for children who put objects in their mouths."
      },
      "promptImage": "a round felt Christmas ornament in cream and dusty pink with a small felt star and buttons, hanging from a pine branch",
      "promptsEtapes": [
        "hands cutting a circle out of cream felt",
        "small felt stars and hearts cut out on the table",
        "hands gluing a felt star and tiny buttons on a felt circle",
        "hands pressing two felt circles together with a ribbon loop",
        "hands holding the finished felt ornament with its ribbon loop"
      ],
      "image": "assets/creations/boule-noel-feutrine/resultat.webp",
      "imagesEtapes": [
        "assets/creations/boule-noel-feutrine/etape-1.webp",
        "assets/creations/boule-noel-feutrine/etape-2.webp",
        "assets/creations/boule-noel-feutrine/etape-3.webp",
        "assets/creations/boule-noel-feutrine/etape-4.webp",
        "assets/creations/boule-noel-feutrine/etape-5.webp"
      ]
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
        "Colle des boutons, un nez en feutrine et noue une écharpe.",
        "Ajuste l’écharpe et le petit bonnet, puis installe ton bonhomme sur une étagère."
      ],
      "securite": "Demande de l’aide pour couper la chaussette; le riz et les boutons ne se mettent pas à la bouche.",
      "en": {
        "titre": "Sock snowman",
        "description": "A soft snowman that stands up on its own.",
        "etapes": [
          "Cut the toe off a white sock and turn it inside out.",
          "Close one side with a rubber band, turn it back and fill it with rice.",
          "Close the top, then tie a rubber band around the middle to make the head.",
          "Glue on buttons, a felt nose and tie a scarf.",
          "Adjust the scarf and the little hat, then set your snowman on a shelf."
        ],
        "securite": "Ask for help cutting the sock; rice and buttons don’t go in the mouth."
      },
      "promptImage": "a cute sock snowman with button eyes, a felt carrot nose and a little striped scarf, standing on a wooden table",
      "promptsEtapes": [
        "hands cutting the toe off a white sock",
        "hands filling a white sock with rice using a cup",
        "hands tying a rubber band around the middle of a rice-filled sock",
        "hands gluing button eyes and tying a felt scarf on a sock snowman",
        "hands adjusting the scarf of the finished sock snowman"
      ],
      "image": "assets/creations/bonhomme-chaussette/resultat.webp",
      "imagesEtapes": [
        "assets/creations/bonhomme-chaussette/etape-1.webp",
        "assets/creations/bonhomme-chaussette/etape-2.webp",
        "assets/creations/bonhomme-chaussette/etape-3.webp",
        "assets/creations/bonhomme-chaussette/etape-4.webp",
        "assets/creations/bonhomme-chaussette/etape-5.webp"
      ]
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
        "Ajoute une tige verte et dessine un visage gentil.",
        "Arrondis doucement les bandes avec les mains pour que ta citrouille soit bien ronde, puis pose-la sur la table."
      ],
      "securite": "Pas besoin de lumière : si tu veux l’éclairer, pose-la à côté d’une bougie LED, jamais d’une vraie flamme.",
      "en": {
        "titre": "Paper pumpkin",
        "description": "A smiling pumpkin for a not-too-scary Halloween or fall party.",
        "etapes": [
          "Cut eight strips of orange paper of the same length.",
          "Cross them like a star and glue them in the center.",
          "Bring all the strips up and glue them together to form a ball.",
          "Add a green stem and draw a friendly face.",
          "Gently shape the strips with your hands so your pumpkin is nice and round, then set it on the table."
        ],
        "securite": "No light needed: if you want it to glow, place it next to an LED candle, never a real flame."
      },
      "promptImage": "a round orange paper strip pumpkin with a green paper stem and leaf, autumn leaves around",
      "promptsEtapes": [
        "hands cutting long strips of orange paper",
        "orange paper strips crossed in a star shape and glued in the center",
        "hands gathering the paper strips upward into a ball shape",
        "hands adding a green paper stem and leaf to a paper pumpkin",
        "hands gently rounding the finished paper pumpkin"
      ],
      "image": "assets/creations/lanterne-citrouille/resultat.webp",
      "imagesEtapes": [
        "assets/creations/lanterne-citrouille/etape-1.webp",
        "assets/creations/lanterne-citrouille/etape-2.webp",
        "assets/creations/lanterne-citrouille/etape-3.webp",
        "assets/creations/lanterne-citrouille/etape-4.webp",
        "assets/creations/lanterne-citrouille/etape-5.webp"
      ]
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
        "Passe une ficelle et suspends-les à une branche.",
        "Ajuste chaque œuf pour qu’il pende bien droit et espace-les sur la branche."
      ],
      "securite": "Demande de l’aide pour couper le carton épais.",
      "en": {
        "titre": "Cardboard Easter eggs",
        "description": "Decorated eggs to hang on a branch in spring.",
        "etapes": [
          "Draw egg shapes on cardstock and cut them out.",
          "Decorate them with stripes, dots and zigzags.",
          "Punch a hole at the top.",
          "Thread a string and hang them on a branch.",
          "Straighten each egg so it hangs nicely and space them out along the branch."
        ],
        "securite": "Ask for help cutting thick cardstock."
      },
      "promptImage": "pastel decorated cardboard Easter eggs with stripes and dots hanging from a blossoming branch in a vase",
      "promptsEtapes": [
        "hands cutting egg shapes from thin cardboard",
        "hands decorating a cardboard egg with stripes and dots",
        "hands punching a hole at the top of a cardboard egg",
        "hands tying cardboard eggs onto a branch with string",
        "hands straightening a decorated cardboard egg hanging on the branch"
      ],
      "image": "assets/creations/oeufs-carton/resultat.webp",
      "imagesEtapes": [
        "assets/creations/oeufs-carton/etape-1.webp",
        "assets/creations/oeufs-carton/etape-2.webp",
        "assets/creations/oeufs-carton/etape-3.webp",
        "assets/creations/oeufs-carton/etape-4.webp",
        "assets/creations/oeufs-carton/etape-5.webp"
      ]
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
        "Rassemble les tulipes en bouquet et entoure les bâtonnets d’une bande de papier collée."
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
          "Gather the tulips into a bouquet and wrap a strip of paper around the sticks, gluing it closed."
        ],
        "securite": "Nothing risky here; just put the glue away afterward."
      },
      "promptImage": "a bouquet of origami paper tulips in pink, coral and lavender with green paper leaves, tied with a paper band",
      "promptsEtapes": [
        "hands folding a pink paper square into a triangle",
        "hands folding the corners of a paper triangle up at an angle to form tulip petals",
        "hands rounding the edges of an origami tulip",
        "hands gluing a paper tulip to a wooden stick next to cut green paper leaves",
        "hands wrapping a paper band around the sticks of the tulip bouquet"
      ],
      "image": "assets/creations/tulipes-papier/resultat.webp",
      "imagesEtapes": [
        "assets/creations/tulipes-papier/etape-1.webp",
        "assets/creations/tulipes-papier/etape-2.webp",
        "assets/creations/tulipes-papier/etape-3.webp",
        "assets/creations/tulipes-papier/etape-4.webp",
        "assets/creations/tulipes-papier/etape-5.webp"
      ]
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
        "Colle-les délicatement avec un peu de colle et, si tu veux, écris leur nom.",
        "Appuie doucement avec la paume pour bien coller, puis glisse ta composition dans un cadre ou affiche-la."
      ],
      "securite": "Ne cueille pas les plantes protégées ou inconnues et lave-toi les mains après.",
      "en": {
        "titre": "Pressed flower picture",
        "description": "A little nature picture with flowers from your walk.",
        "etapes": [
          "Pick a few small flowers and leaves, with an adult’s permission.",
          "Place them between two sheets inside a big book for a week.",
          "Arrange the dried flowers on a thick sheet of paper.",
          "Glue them gently with a little glue and, if you like, write their names.",
          "Press gently with your palm so everything sticks, then slip your picture into a frame or put it up."
        ],
        "securite": "Don’t pick protected or unknown plants, and wash your hands afterward."
      },
      "promptImage": "a delicate pressed flower picture with small dried wildflowers and fern leaves glued on cream paper, no labels",
      "promptsEtapes": [
        "hands holding a few small wildflowers and leaves picked in a garden",
        "hands placing flowers between sheets of paper inside a big book",
        "hands arranging dried flowers on thick cream paper",
        "hands gluing a dried flower with a tiny dab of glue",
        "hands pressing the finished dried-flower picture flat"
      ],
      "image": "assets/creations/herbier-cadre/resultat.webp",
      "imagesEtapes": [
        "assets/creations/herbier-cadre/etape-1.webp",
        "assets/creations/herbier-cadre/etape-2.webp",
        "assets/creations/herbier-cadre/etape-3.webp",
        "assets/creations/herbier-cadre/etape-4.webp",
        "assets/creations/herbier-cadre/etape-5.webp"
      ]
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
        "Attache une ficelle en haut pour suspendre la couronne.",
        "Appuie sur les feuilles qui se soulèvent pour bien les coller, puis accroche la couronne à une porte."
      ],
      "securite": "Un adulte peut aider à découper le centre de l’assiette.",
      "en": {
        "titre": "Autumn leaf wreath",
        "description": "A wreath in autumn colors for your bedroom door.",
        "etapes": [
          "Gather dry leaves of different colors.",
          "Cut out the center of a paper plate to get a ring.",
          "Glue the leaves all around, overlapping them.",
          "Tie a string at the top to hang the wreath.",
          "Press down any leaves that lift so they stick, then hang the wreath on a door."
        ],
        "securite": "An adult can help cut out the center of the plate."
      },
      "promptImage": "a wreath made of red, orange and yellow autumn leaves glued on a paper plate ring, hanging on a white door",
      "promptsEtapes": [
        "a small pile of colorful dry autumn leaves on the table, hands sorting them",
        "hands cutting the center out of a paper plate",
        "hands gluing overlapping leaves around the paper ring",
        "hands tying a string loop at the top of a leaf wreath",
        "hands pressing the leaves of the finished autumn wreath"
      ],
      "image": "assets/creations/couronne-feuilles/resultat.webp",
      "imagesEtapes": [
        "assets/creations/couronne-feuilles/etape-1.webp",
        "assets/creations/couronne-feuilles/etape-2.webp",
        "assets/creations/couronne-feuilles/etape-3.webp",
        "assets/creations/couronne-feuilles/etape-4.webp",
        "assets/creations/couronne-feuilles/etape-5.webp"
      ]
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
        "Colle les gouttes au bout des ficelles et accroche le mobile.",
        "Vérifie que chaque goutte est bien collée, puis accroche le mobile près d’une fenêtre."
      ],
      "securite": "Demande à un adulte d’accrocher le mobile au plafond.",
      "en": {
        "titre": "Cloud and raindrop mobile",
        "description": "A gentle mobile that moves with the slightest breeze.",
        "etapes": [
          "Cut a big cloud from cardstock.",
          "Cut raindrops and hearts from pastel paper.",
          "Punch holes along the bottom of the cloud and tie strings of different lengths.",
          "Glue the drops to the ends of the strings and hang the mobile.",
          "Check that every drop is well glued, then hang the mobile near a window."
        ],
        "securite": "Ask an adult to hang the mobile from the ceiling."
      },
      "promptImage": "a white cardboard cloud mobile with pastel paper raindrops and hearts hanging on strings near a window",
      "promptsEtapes": [
        "hands cutting a cloud shape out of white thin cardboard",
        "pastel paper raindrops and hearts cut out on the table",
        "hands tying strings of different lengths under a cardboard cloud",
        "hands gluing paper raindrops at the ends of the strings",
        "hands checking the drops and hearts hanging from the cloud mobile"
      ],
      "image": "assets/creations/mobile-nuages/resultat.webp",
      "imagesEtapes": [
        "assets/creations/mobile-nuages/etape-1.webp",
        "assets/creations/mobile-nuages/etape-2.webp",
        "assets/creations/mobile-nuages/etape-3.webp",
        "assets/creations/mobile-nuages/etape-4.webp",
        "assets/creations/mobile-nuages/etape-5.webp"
      ]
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
        "Change de couleur pour chaque partie et coupe les bouts.",
        "Appuie doucement sur toute la laine pour bien la coller et laisse sécher à plat avant de l’exposer."
      ],
      "securite": "Travaille petite zone par petite zone pour ne pas te coller les doigts.",
      "en": {
        "titre": "Yarn-wrapped picture",
        "description": "A soft picture made of yarn coiled in spirals.",
        "etapes": [
          "Draw a simple shape on cardboard: a rainbow or a moon.",
          "Put glue on a small area of the drawing.",
          "Coil the yarn along the outline, nice and tight.",
          "Change color for each part and trim the ends.",
          "Press gently over all the yarn so it sticks and let it dry flat before displaying it."
        ],
        "securite": "Work one small area at a time so you don’t glue your fingers."
      },
      "promptImage": "a rainbow picture made of coiled pastel yarn glued on cardboard, displayed on a shelf",
      "promptsEtapes": [
        "hands drawing a rainbow outline on a piece of cardboard",
        "hands spreading glue on one arc of the drawing",
        "hands coiling lavender yarn tightly along the glued arc",
        "hands trimming the yarn end on a nearly finished rainbow",
        "hands pressing the yarn of the finished rainbow picture"
      ],
      "image": "assets/creations/tableau-laine/resultat.webp",
      "imagesEtapes": [
        "assets/creations/tableau-laine/etape-1.webp",
        "assets/creations/tableau-laine/etape-2.webp",
        "assets/creations/tableau-laine/etape-3.webp",
        "assets/creations/tableau-laine/etape-4.webp",
        "assets/creations/tableau-laine/etape-5.webp"
      ]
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
        "Lisse avec un doigt humide, laisse sécher puis peins des motifs.",
        "Quand la peinture est sèche, pose tes bijoux ou tes barrettes dans ta coupelle."
      ],
      "securite": "Ne mange pas l’argile, protège la table et lave-toi les mains après.",
      "en": {
        "titre": "Clay trinket dish",
        "description": "A little dish for rings, hair clips and treasures.",
        "etapes": [
          "Make a ball of clay the size of a tangerine.",
          "Flatten it into a one-centimeter-thick disc on the parchment paper.",
          "Gently lift the edges with your fingers to form a dish.",
          "Smooth it with a damp finger, let it dry, then paint patterns.",
          "Once the paint is dry, put your jewelry or hair clips in your dish."
        ],
        "securite": "Don’t eat the clay, protect the table and wash your hands afterward."
      },
      "promptImage": "a small handmade white clay trinket dish painted with tiny pastel dots, holding two rings",
      "promptsEtapes": [
        "hands rolling a ball of white air-dry clay",
        "hands flattening the clay ball into a thick disc on parchment paper",
        "hands gently lifting the edges of the clay disc into a dish shape",
        "hands painting tiny pastel dots on a dry clay dish",
        "hands holding the finished painted clay dish"
      ],
      "image": "assets/creations/coupelle-argile/resultat.webp",
      "imagesEtapes": [
        "assets/creations/coupelle-argile/etape-1.webp",
        "assets/creations/coupelle-argile/etape-2.webp",
        "assets/creations/coupelle-argile/etape-3.webp",
        "assets/creations/coupelle-argile/etape-4.webp",
        "assets/creations/coupelle-argile/etape-5.webp"
      ]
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
        "Avec un adulte, colle un aimant au dos de chaque forme.",
        "Teste chaque aimant sur le frigo et accroches-y un dessin."
      ],
      "securite": "Les aimants sont dangereux s’ils sont avalés : un adulte les manipule et les range hors de portée des plus petits.",
      "en": {
        "titre": "Clay fridge magnets",
        "description": "Little magnetic fruits or clouds to hang up your drawings.",
        "etapes": [
          "Shape small flat forms: a strawberry, a cloud, a star.",
          "Smooth them with a damp finger and let them dry completely.",
          "Paint them and wait until the paint is dry.",
          "With an adult, glue a magnet to the back of each shape.",
          "Try each magnet on the fridge and use them to hang up a drawing."
        ],
        "securite": "Magnets are dangerous if swallowed: an adult handles them and keeps them away from younger children."
      },
      "promptImage": "small painted clay fridge magnets shaped like a strawberry, a cloud and a star holding a drawing on a pastel fridge",
      "promptsEtapes": [
        "hands shaping small flat clay forms: a strawberry, a cloud and a star",
        "hands smoothing a small clay cloud with a damp finger",
        "hands painting a clay strawberry red with a fine brush",
        "adult hands gluing a small round magnet to the back of a clay shape",
        "hands holding a finished painted clay magnet"
      ],
      "image": "assets/creations/aimants-argile/resultat.webp",
      "imagesEtapes": [
        "assets/creations/aimants-argile/etape-1.webp",
        "assets/creations/aimants-argile/etape-2.webp",
        "assets/creations/aimants-argile/etape-3.webp",
        "assets/creations/aimants-argile/etape-4.webp",
        "assets/creations/aimants-argile/etape-5.webp"
      ]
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
        "Trace les détails avec un cure-dent et laisse sécher. Tu peux ensuite le peindre, ou le garder couleur argile.",
        "Laisse ton animal sécher complètement à l’abri, puis donne-lui un nom et installe-le sur ton bureau."
      ],
      "securite": "Le cure-dent est pointu : utilise-le doucement et range-le après.",
      "en": {
        "titre": "Little clay animal",
        "description": "A little fox, cat or turtle to sit on your desk.",
        "etapes": [
          "Make a big ball for the body and a smaller one for the head.",
          "Join them by scratching the surfaces a little and adding a drop of water.",
          "Add ears, a tail and legs from small coils.",
          "Draw the details with a toothpick and let it dry. You can then paint it, or keep it clay-colored.",
          "Let your animal dry completely somewhere safe, then give it a name and set it on your desk."
        ],
        "securite": "The toothpick is pointed: use it gently and put it away afterward."
      },
      "promptImage": "a small handmade clay fox figurine painted in soft orange and cream, sitting on a desk next to pencils",
      "promptsEtapes": [
        "two clay balls of different sizes for a body and a head",
        "hands joining a clay head to a body with a drop of water",
        "hands adding small clay ears and a tail to a fox figurine",
        "hands drawing fur details on a clay fox with a toothpick",
        "hands holding the finished clay animal"
      ],
      "image": "assets/creations/animal-argile/resultat.webp",
      "imagesEtapes": [
        "assets/creations/animal-argile/etape-1.webp",
        "assets/creations/animal-argile/etape-2.webp",
        "assets/creations/animal-argile/etape-3.webp",
        "assets/creations/animal-argile/etape-4.webp",
        "assets/creations/animal-argile/etape-5.webp"
      ]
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
        "Fais un trou en haut, laisse sécher et passe une ficelle.",
        "Fais un nœud à la ficelle et accroche ton médaillon à une trousse, un sac ou une poignée de porte."
      ],
      "securite": "Lave-toi les mains après avoir manipulé l’argile et les feuilles.",
      "en": {
        "titre": "Leaf prints in clay",
        "description": "Nature medallions that keep the print of a leaf.",
        "etapes": [
          "Roll the clay out to about half a centimeter.",
          "Place a leaf, veins against the clay, and press with the rolling pin.",
          "Remove the leaf and cut a circle around the print with the toothpick.",
          "Make a hole at the top, let it dry and thread a string.",
          "Knot the string and hang your medallion on a pencil case, a bag or a door handle."
        ],
        "securite": "Wash your hands after handling the clay and the leaves."
      },
      "promptImage": "round white clay medallions with delicate leaf vein imprints hanging on twine",
      "promptsEtapes": [
        "hands rolling white air-dry clay flat with a small rolling pin",
        "hands pressing a leaf into the clay with the rolling pin",
        "hands cutting a circle around a leaf vein print in the clay with a toothpick",
        "hands threading twine through a dry clay leaf medallion",
        "hands holding the finished leaf-print medallion on its knotted string"
      ],
      "image": "assets/creations/empreintes-feuilles/resultat.webp",
      "imagesEtapes": [
        "assets/creations/empreintes-feuilles/etape-1.webp",
        "assets/creations/empreintes-feuilles/etape-2.webp",
        "assets/creations/empreintes-feuilles/etape-3.webp",
        "assets/creations/empreintes-feuilles/etape-4.webp",
        "assets/creations/empreintes-feuilles/etape-5.webp"
      ]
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
        "Laisse sécher, peins l’étoile et pose ta bougie LED.",
        "Pose ton bougeoir sur une étagère et allume la bougie LED pour une lumière douce."
      ],
      "securite": "Utilise uniquement une bougie LED : l’argile séchée ne protège pas d’une vraie flamme.",
      "en": {
        "titre": "Clay star candle holder",
        "description": "A star-shaped holder for a soft light.",
        "etapes": [
          "Roll out a thick slab of clay and cut out a star with a toothpick.",
          "Press the LED candle into the center to make a hollow.",
          "Smooth the edges with a damp finger.",
          "Let it dry, paint the star and place your LED candle.",
          "Set your candle holder on a shelf and switch on the LED candle for a soft glow."
        ],
        "securite": "Only use an LED candle: dried clay doesn’t protect from a real flame."
      },
      "promptImage": "a white clay star-shaped candle holder with a glowing LED tea light, cozy evening atmosphere",
      "promptsEtapes": [
        "hands cutting a star shape from a thick slab of white clay with a toothpick",
        "hands pressing an LED tea light into the center of the clay star",
        "hands smoothing the edges of the clay star with a damp finger",
        "hands placing an LED tea light into a painted clay star holder",
        "hands holding the finished painted star candle holder with the LED candle"
      ],
      "image": "assets/creations/bougeoir-etoile/resultat.webp",
      "imagesEtapes": [
        "assets/creations/bougeoir-etoile/etape-1.webp",
        "assets/creations/bougeoir-etoile/etape-2.webp",
        "assets/creations/bougeoir-etoile/etape-3.webp",
        "assets/creations/bougeoir-etoile/etape-4.webp",
        "assets/creations/bougeoir-etoile/etape-5.webp"
      ]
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
        "Enfile-les sur le fil élastique et fais un double nœud.",
        "Étire doucement le bracelet pour le passer à ton poignet, sans tirer trop fort sur l’élastique."
      ],
      "securite": "Les petites perles ne conviennent pas aux enfants qui portent les objets à la bouche.",
      "en": {
        "titre": "Clay beads for a bracelet",
        "description": "Make your own beads, then a one-of-a-kind bracelet.",
        "etapes": [
          "Roll small balls of clay the size of a pea.",
          "Pierce each bead with a toothpick, turning gently.",
          "Let the beads dry on the toothpick, then paint them.",
          "Thread them on the elastic cord and tie a double knot.",
          "Stretch the bracelet gently to slip it over your wrist, without pulling the elastic too hard."
        ],
        "securite": "Small beads are not suitable for children who put objects in their mouths."
      },
      "promptImage": "a bracelet of handmade painted clay beads in pastel colors on a wrist, more beads on the table",
      "promptsEtapes": [
        "hands rolling tiny clay balls the size of peas",
        "hands piercing a clay bead with a toothpick",
        "painted pastel clay beads drying on toothpicks stuck in a clay block",
        "hands threading clay beads onto elastic cord",
        "hands holding the finished clay bead bracelet"
      ],
      "image": "assets/creations/perles-argile/resultat.webp",
      "imagesEtapes": [
        "assets/creations/perles-argile/etape-1.webp",
        "assets/creations/perles-argile/etape-2.webp",
        "assets/creations/perles-argile/etape-3.webp",
        "assets/creations/perles-argile/etape-4.webp",
        "assets/creations/perles-argile/etape-5.webp"
      ]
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
        "Un adulte les fait cuire à four doux; une fois froides, peins-les.",
        "Passe une ficelle dans le trou et fais une boucle pour accrocher ou offrir ton médaillon."
      ],
      "securite": "La cuisson se fait uniquement avec un adulte; la pâte crue ne se mange pas.",
      "en": {
        "titre": "Salt dough medallions",
        "description": "A homemade three-ingredient dough for decorations to give.",
        "etapes": [
          "Mix two cups of flour, one cup of salt and one cup of warm water.",
          "Knead until the dough is smooth, then roll it out.",
          "Cut shapes with cookie cutters and make a hole at the top.",
          "An adult bakes them in a low oven; once cool, paint them.",
          "Thread a string through the hole and tie a loop to hang or give away your medallion."
        ],
        "securite": "Baking is only done with an adult; raw dough is not for eating."
      },
      "promptImage": "painted salt dough hearts and stars with ribbon loops on a wooden board",
      "promptsEtapes": [
        "hands mixing flour, salt and water in a large bowl",
        "hands kneading smooth salt dough on a floured table",
        "hands pressing a heart cookie cutter into rolled salt dough",
        "hands painting a baked salt dough star in pastel colors",
        "hands tying a string loop through the hole of the painted salt dough medallion"
      ],
      "image": "assets/creations/medaillons-pate-sel/resultat.webp",
      "imagesEtapes": [
        "assets/creations/medaillons-pate-sel/etape-1.webp",
        "assets/creations/medaillons-pate-sel/etape-2.webp",
        "assets/creations/medaillons-pate-sel/etape-3.webp",
        "assets/creations/medaillons-pate-sel/etape-4.webp",
        "assets/creations/medaillons-pate-sel/etape-5.webp"
      ]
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
        "Recommence avec le nouveau fil de gauche jusqu’à la bonne longueur, puis noue.",
        "Avec l’aide de quelqu’un, noue le bracelet autour de ton poignet et coupe les fils trop longs."
      ],
      "securite": "Demande de l’aide pour nouer le bracelet au poignet sans trop serrer.",
      "en": {
        "titre": "Friendship bracelet",
        "description": "The knotted friendship bracelet to swap with a friend.",
        "etapes": [
          "Cut four 60-centimeter threads and tie a knot at the top.",
          "Tape the knot to the table so the bracelet stays put.",
          "With the left thread, tie two knots on each thread toward the right.",
          "Repeat with the new left thread until it’s long enough, then tie it off.",
          "With someone’s help, tie the bracelet around your wrist and trim the long ends."
        ],
        "securite": "Ask for help tying the bracelet on the wrist without making it too tight."
      },
      "promptImage": "two striped friendship bracelets in pastel embroidery thread on a wrist and on the table",
      "promptsEtapes": [
        "hands cutting four lengths of pastel embroidery thread",
        "a knot of threads taped to the edge of a wooden table",
        "hands tying a forward knot with embroidery threads",
        "a half-finished striped friendship bracelet taped to the table",
        "hands holding the finished friendship bracelet with knotted ends"
      ],
      "image": "assets/creations/bracelet-bresilien/resultat.webp",
      "imagesEtapes": [
        "assets/creations/bracelet-bresilien/etape-1.webp",
        "assets/creations/bracelet-bresilien/etape-2.webp",
        "assets/creations/bracelet-bresilien/etape-3.webp",
        "assets/creations/bracelet-bresilien/etape-4.webp",
        "assets/creations/bracelet-bresilien/etape-5.webp"
      ]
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
        "Enfile les pâtes en alternant les couleurs et noue les bouts.",
        "Vérifie que le collier passe bien par-dessus ta tête, puis porte-le ou offre-le."
      ],
      "securite": "Protège la table et ne mets pas les pâtes peintes à la bouche.",
      "en": {
        "titre": "Painted pasta necklace",
        "description": "Pasta from the cupboard turned into colorful beads.",
        "etapes": [
          "Choose pasta with holes: penne, macaroni or tubes.",
          "Paint them in several colors and let them dry.",
          "Cut a string long enough to go over your head.",
          "Thread the pasta, alternating colors, and tie the ends.",
          "Check the necklace fits over your head, then wear it or give it away."
        ],
        "securite": "Protect the table and don’t put painted pasta in your mouth."
      },
      "promptImage": "a colorful necklace of painted penne pasta in pastel colors laid on a wooden table",
      "promptsEtapes": [
        "a small bowl of dried penne pasta on the table",
        "hands painting penne pasta pieces in pastel colors",
        "hands cutting a long piece of string",
        "hands threading painted pasta onto the string",
        "hands arranging the finished painted pasta necklace on the table"
      ],
      "image": "assets/creations/collier-pates/resultat.webp",
      "imagesEtapes": [
        "assets/creations/collier-pates/etape-1.webp",
        "assets/creations/collier-pates/etape-2.webp",
        "assets/creations/collier-pates/etape-3.webp",
        "assets/creations/collier-pates/etape-4.webp",
        "assets/creations/collier-pates/etape-5.webp"
      ]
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
        "Continue jusqu’au bout et fais un nœud pour fermer.",
        "Décolle l’adhésif, puis noue les deux bouts autour de ton poignet avec l’aide de quelqu’un."
      ],
      "securite": "Ne serre pas trop le bracelet autour du poignet.",
      "en": {
        "titre": "Three-strand braided bracelet",
        "description": "The simplest braid for a quick, pretty bracelet.",
        "etapes": [
          "Cut three 40-centimeter strands of yarn and knot them at the top.",
          "Tape the knot to the table.",
          "Braid: right strand to the middle, then left strand to the middle.",
          "Keep going to the end and tie a knot to close it.",
          "Peel off the tape, then tie both ends around your wrist with someone’s help."
        ],
        "securite": "Don’t tie the bracelet too tightly around the wrist."
      },
      "promptImage": "a braided yarn bracelet in lavender, peach and mint on a wrist",
      "promptsEtapes": [
        "hands cutting three strands of pastel yarn",
        "three knotted yarn strands taped to the table",
        "hands braiding three yarn strands",
        "hands tying a knot at the end of a braided bracelet",
        "hands holding the finished braided bracelet with knots at both ends"
      ],
      "image": "assets/creations/bracelet-tresse/resultat.webp",
      "imagesEtapes": [
        "assets/creations/bracelet-tresse/etape-1.webp",
        "assets/creations/bracelet-tresse/etape-2.webp",
        "assets/creations/bracelet-tresse/etape-3.webp",
        "assets/creations/bracelet-tresse/etape-4.webp",
        "assets/creations/bracelet-tresse/etape-5.webp"
      ]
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
        "Fais un double nœud bien serré et cache-le dans une perle.",
        "Étire doucement le bracelet pour le passer à ton poignet, lettres vers le haut."
      ],
      "securite": "Les petites perles ne conviennent pas aux enfants qui portent les objets à la bouche.",
      "en": {
        "titre": "Name bead bracelet",
        "description": "A bracelet with a name or a word that makes you smile.",
        "etapes": [
          "Choose a short word and find its letters.",
          "Cut an elastic cord a little longer than your wrist.",
          "Thread colored beads, then the letters, then more beads.",
          "Tie a tight double knot and hide it inside a bead.",
          "Stretch the bracelet gently to slip it onto your wrist, letters facing up."
        ],
        "securite": "Small beads are not suitable for children who put objects in their mouths."
      },
      "promptImage": "a pastel bead bracelet with a few white letter beads turned sideways so no letters are readable, resting on a wooden table",
      "promptsEtapes": [
        "white letter beads in a small dish, seen from the side so no letters are readable, hands picking one",
        "hands cutting a piece of elastic cord",
        "hands threading pastel beads onto elastic cord",
        "hands tying a double knot on a finished bead bracelet",
        "hands holding the finished letter bead bracelet"
      ],
      "image": "assets/creations/bracelet-prenom/resultat.webp",
      "imagesEtapes": [
        "assets/creations/bracelet-prenom/etape-1.webp",
        "assets/creations/bracelet-prenom/etape-2.webp",
        "assets/creations/bracelet-prenom/etape-3.webp",
        "assets/creations/bracelet-prenom/etape-4.webp",
        "assets/creations/bracelet-prenom/etape-5.webp"
      ]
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
        "Enfile tes perles sur une ficelle et noue-la.",
        "Vérifie que le collier passe par-dessus ta tête avant de couper les bouts de ficelle."
      ],
      "securite": "Demande de l’aide pour découper les triangles bien droits.",
      "en": {
        "titre": "Paper bead necklace",
        "description": "Beads rolled from recycled paper, light and colorful.",
        "etapes": [
          "Cut long thin triangles from colored paper or magazine pages.",
          "Roll each triangle around a toothpick, starting from the wide end.",
          "Glue the tip and slide out the toothpick.",
          "Thread your beads on a string and tie it.",
          "Check the necklace fits over your head before trimming the ends of the string."
        ],
        "securite": "Ask for help cutting the triangles straight."
      },
      "promptImage": "a necklace of rolled paper beads in plain pastel colors, displayed on a linen cloth",
      "promptsEtapes": [
        "hands cutting long thin triangles from plain pastel colored paper",
        "hands rolling a plain paper triangle around a toothpick",
        "hands gluing the tip of a rolled paper bead",
        "hands threading rolled paper beads onto string",
        "hands tying the string of the finished paper bead necklace"
      ],
      "image": "assets/creations/perles-papier/resultat.webp",
      "imagesEtapes": [
        "assets/creations/perles-papier/etape-1.webp",
        "assets/creations/perles-papier/etape-2.webp",
        "assets/creations/perles-papier/etape-3.webp",
        "assets/creations/perles-papier/etape-4.webp",
        "assets/creations/perles-papier/etape-5.webp"
      ]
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
        "Répète jusqu’à la longueur voulue et fais un nœud.",
        "Serre bien le dernier nœud, coupe les fils qui dépassent et accroche tes clés à l’anneau."
      ],
      "securite": "Vérifie que l’anneau est bien fermé avant de l’accrocher.",
      "en": {
        "titre": "Boondoggle keychain",
        "description": "The colorful square weave for a keychain that lasts.",
        "etapes": [
          "Fold two cords in half and cross them through the ring.",
          "Fold the four strands into loops, each over the next one.",
          "Slip the last strand through the first loop and pull gently.",
          "Repeat until it’s long enough and tie a knot.",
          "Pull the last knot tight, trim the loose ends and hang your keys on the ring."
        ],
        "securite": "Check that the ring is fully closed before hanging it."
      },
      "promptImage": "a square-woven plastic lacing keychain in mint and lavender attached to a backpack zipper",
      "promptsEtapes": [
        "hands crossing two folded plastic lacing cords through a key ring",
        "hands folding four strands into interlocking loops",
        "hands pulling the strands tight to form the first square",
        "a half-finished square scoubidou weave in hands",
        "hands tightening the last knot of the finished scoubidou keyring"
      ],
      "image": "assets/creations/scoubidou/resultat.webp",
      "imagesEtapes": [
        "assets/creations/scoubidou/etape-1.webp",
        "assets/creations/scoubidou/etape-2.webp",
        "assets/creations/scoubidou/etape-3.webp",
        "assets/creations/scoubidou/etape-4.webp",
        "assets/creations/scoubidou/etape-5.webp"
      ]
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
        "Colle un ruban sur le côté pour fermer la trousse roulée.",
        "Range tes crayons dans les poches, roule la trousse et ferme-la avec un nœud de ruban."
      ],
      "securite": "Laisse bien sécher la colle avant de remplir la trousse.",
      "en": {
        "titre": "Felt pencil roll",
        "description": "A roll-up case to keep pencils and brushes.",
        "etapes": [
          "Cut a large felt rectangle and a shorter strip.",
          "Glue the strip along the bottom of the rectangle on three sides.",
          "Draw lines every three centimeters and glue along them to make pockets.",
          "Glue a ribbon on the side to tie the roll closed.",
          "Put your pencils in the pockets, roll up the case and tie it shut with a ribbon bow."
        ],
        "securite": "Let the glue dry well before filling the case."
      },
      "promptImage": "an open felt pencil roll in sage green with colored pencils tucked in pockets and a peach ribbon tie",
      "promptsEtapes": [
        "hands cutting a large rectangle of sage green felt",
        "hands gluing a felt strip along the bottom of the rectangle",
        "hands drawing pocket lines with a ruler on the felt strip",
        "hands tying the ribbon around a rolled felt pencil case",
        "hands tying the ribbon bow on the rolled felt pencil case"
      ],
      "image": "assets/creations/trousse-roulee/resultat.webp",
      "imagesEtapes": [
        "assets/creations/trousse-roulee/etape-1.webp",
        "assets/creations/trousse-roulee/etape-2.webp",
        "assets/creations/trousse-roulee/etape-3.webp",
        "assets/creations/trousse-roulee/etape-4.webp",
        "assets/creations/trousse-roulee/etape-5.webp"
      ]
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
        "Couds une boucle de fil en haut et accroche l’anneau.",
        "Accroche tes clés à l’anneau ou fixe ton porte-clé à la fermeture de ton sac."
      ],
      "securite": "Utilise une aiguille à bout rond et range-la dans sa boîte après usage.",
      "en": {
        "titre": "Felt heart keychain",
        "description": "A little hand-stitched heart to hang on your bag.",
        "etapes": [
          "Cut two identical hearts from the felt.",
          "Sew around the edge with a running stitch, leaving a small opening.",
          "Stuff the heart with felt scraps, then finish the seam.",
          "Sew a thread loop at the top and attach the ring.",
          "Hang your keys on the ring or clip your keyring to the zip of your bag."
        ],
        "securite": "Use a blunt needle and put it back in its box after use."
      },
      "promptImage": "a small stuffed felt heart keychain in coral with visible white running stitches, hanging from a school bag",
      "promptsEtapes": [
        "hands cutting two coral felt hearts",
        "hands sewing a running stitch around two felt hearts with a blunt needle",
        "hands stuffing small felt scraps into the heart",
        "hands attaching a metal key ring to a felt heart",
        "hands holding the finished felt heart keyring"
      ],
      "image": "assets/creations/porte-cle-coeur/resultat.webp",
      "imagesEtapes": [
        "assets/creations/porte-cle-coeur/etape-1.webp",
        "assets/creations/porte-cle-coeur/etape-2.webp",
        "assets/creations/porte-cle-coeur/etape-3.webp",
        "assets/creations/porte-cle-coeur/etape-4.webp",
        "assets/creations/porte-cle-coeur/etape-5.webp"
      ]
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
        "Avec un adulte, colle-les sur la barrette et laisse sécher.",
        "Quand la colle est bien sèche, ouvre et ferme la barrette pour vérifier que les fleurs tiennent, puis porte-la."
      ],
      "securite": "La colle forte s’utilise avec un adulte; les petits boutons ne vont pas à la bouche.",
      "en": {
        "titre": "Flower hair clip",
        "description": "A hair clip decorated with little felt flowers.",
        "etapes": [
          "Cut three little flowers from felt in different colors.",
          "Glue a button in the center of each flower.",
          "Arrange the flowers on the clip to find the right placement.",
          "With an adult, glue them onto the clip and let it dry.",
          "Once the glue is fully dry, open and close the clip to check the flowers hold, then wear it."
        ],
        "securite": "Strong glue is used with an adult; small buttons don’t go in the mouth."
      },
      "promptImage": "a hair clip decorated with three small felt flowers in pastel colors with button centers",
      "promptsEtapes": [
        "hands cutting small flower shapes from pastel felt",
        "hands gluing a tiny button in the center of a felt flower",
        "three felt flowers arranged on a blank metal hair clip",
        "adult and child hands gluing felt flowers onto the hair clip",
        "hands holding the finished flower hair clip"
      ],
      "image": "assets/creations/barrette-fleurie/resultat.webp",
      "imagesEtapes": [
        "assets/creations/barrette-fleurie/etape-1.webp",
        "assets/creations/barrette-fleurie/etape-2.webp",
        "assets/creations/barrette-fleurie/etape-3.webp",
        "assets/creations/barrette-fleurie/etape-4.webp",
        "assets/creations/barrette-fleurie/etape-5.webp"
      ]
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
        "Demande à un adulte de fixer les couleurs au fer à repasser.",
        "Retire le carton et remplis ton sac de livres ou de ton goûter."
      ],
      "securite": "Le fer à repasser est utilisé uniquement par un adulte.",
      "en": {
        "titre": "Decorated tote bag",
        "description": "A bag in your own style for the library or shopping.",
        "etapes": [
          "Slide a piece of cardboard inside the bag so the ink doesn’t go through.",
          "Draw your design lightly in pencil.",
          "Trace over the lines and color with fabric markers.",
          "Ask an adult to set the colors with an iron.",
          "Take out the cardboard and fill your bag with books or your snack."
        ],
        "securite": "The iron is used only by an adult."
      },
      "promptImage": "a natural cotton tote bag decorated with hand-drawn pastel flowers and a sun with rays, hanging on a chair",
      "promptsEtapes": [
        "hands sliding a piece of cardboard inside a plain cotton tote bag",
        "hands sketching flowers lightly in pencil on the tote bag",
        "hands coloring the design with fabric markers",
        "adult hands ironing the decorated tote bag under a cloth",
        "hands smoothing the finished decorated tote bag"
      ],
      "image": "assets/creations/sac-decore/resultat.webp",
      "imagesEtapes": [
        "assets/creations/sac-decore/etape-1.webp",
        "assets/creations/sac-decore/etape-2.webp",
        "assets/creations/sac-decore/etape-3.webp",
        "assets/creations/sac-decore/etape-4.webp",
        "assets/creations/sac-decore/etape-5.webp"
      ]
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
        "Pose tes galets dans un pot de fleurs ou offre-les.",
        "Arrange tes galets entre les fleurs pour qu’on les voie bien, ou emballe-les pour les offrir."
      ],
      "securite": "Ramasse les galets avec l’accord d’un adulte et protège la table.",
      "en": {
        "titre": "Painted pebbles",
        "description": "Stones turned into ladybugs, hearts or messages.",
        "etapes": [
          "Wash and dry some very smooth pebbles.",
          "Paint a background color and let it dry.",
          "Add details with a fine brush or a marker.",
          "Place your pebbles in a flower pot or give them away.",
          "Arrange your pebbles among the flowers so they show nicely, or wrap them up as a gift."
        ],
        "securite": "Collect pebbles with an adult’s permission and protect the table."
      },
      "promptImage": "smooth pebbles painted as a ladybug, a heart and a little cactus, arranged in a terracotta plant pot",
      "promptsEtapes": [
        "hands washing smooth grey pebbles in a bowl of water",
        "hands painting a pebble with a coral background color",
        "hands adding small dots with a fine brush on a painted pebble",
        "hands placing painted pebbles into a terracotta plant pot",
        "hands arranging the painted pebbles in a flower pot"
      ],
      "image": "assets/creations/galets-peints/resultat.webp",
      "imagesEtapes": [
        "assets/creations/galets-peints/etape-1.webp",
        "assets/creations/galets-peints/etape-2.webp",
        "assets/creations/galets-peints/etape-3.webp",
        "assets/creations/galets-peints/etape-4.webp",
        "assets/creations/galets-peints/etape-5.webp"
      ]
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
        "Remplis de terreau et sème quelques graines.",
        "Arrose doucement, pose le pot près d’une fenêtre et attends que les pousses apparaissent."
      ],
      "securite": "Porte un vieux tee-shirt : la peinture acrylique tache. Lave les pinceaux à l’eau tout de suite et lave-toi les mains après avoir touché la terre.",
      "en": {
        "titre": "Painted flower pot",
        "description": "A decorated pot to grow a plant or herbs.",
        "etapes": [
          "Clean the pot and let it dry.",
          "Paint the base color with acrylic paint, then let it dry.",
          "Add patterns: stripes, dots or little flowers.",
          "Fill it with potting soil and sow a few seeds.",
          "Water gently, set the pot near a window and wait for the shoots to appear."
        ],
        "securite": "Wear an old T-shirt: acrylic paint stains. Rinse the brushes with water right away and wash your hands after touching the soil."
      },
      "promptImage": "a terracotta pot painted lavender with white dots and little flowers, with a seedling sprouting on a sunny windowsill",
      "promptsEtapes": [
        "hands wiping a terracotta pot with a cloth",
        "hands painting a terracotta pot lavender with a wide brush",
        "hands adding white dots on the painted pot with the end of a brush",
        "hands sowing seeds into soil in the decorated pot",
        "hands holding the finished painted pot filled with soil"
      ],
      "image": "assets/creations/pot-peint/resultat.webp",
      "imagesEtapes": [
        "assets/creations/pot-peint/etape-1.webp",
        "assets/creations/pot-peint/etape-2.webp",
        "assets/creations/pot-peint/etape-3.webp",
        "assets/creations/pot-peint/etape-4.webp",
        "assets/creations/pot-peint/etape-5.webp"
      ]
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
        "Laisse sécher et place une bougie LED à l’intérieur.",
        "Allume la bougie LED et pose ton bocal sur une étagère pour une lumière douce."
      ],
      "securite": "Manipule le bocal en verre doucement et utilise seulement une bougie LED.",
      "en": {
        "titre": "Glowing jar",
        "description": "A jar covered in colored paper that becomes a night light.",
        "etapes": [
          "Tear tissue paper into small pieces.",
          "Brush diluted glue onto part of the jar.",
          "Lay the pieces overlapping, then brush more glue on top.",
          "Let it dry and place an LED candle inside.",
          "Switch on the LED candle and set your jar on a shelf for a soft glow."
        ],
        "securite": "Handle the glass jar gently and only use an LED candle."
      },
      "promptImage": "a glass jar covered in overlapping pastel tissue paper glowing from an LED tea light inside, evening light",
      "promptsEtapes": [
        "hands tearing pastel tissue paper into small pieces",
        "hands brushing diluted glue onto a glass jar",
        "hands layering tissue paper pieces on the jar",
        "an LED tea light being placed inside a tissue-paper jar",
        "hands holding the glowing tissue paper jar"
      ],
      "image": "assets/creations/bocal-lumineux/resultat.webp",
      "imagesEtapes": [
        "assets/creations/bocal-lumineux/etape-1.webp",
        "assets/creations/bocal-lumineux/etape-2.webp",
        "assets/creations/bocal-lumineux/etape-3.webp",
        "assets/creations/bocal-lumineux/etape-4.webp",
        "assets/creations/bocal-lumineux/etape-5.webp"
      ]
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
        "Attache des brins de laine en bas avec des plumes au bout.",
        "Fais une boucle de laine en haut pour accrocher ton attrape-rêves au-dessus de ton lit."
      ],
      "securite": "Un adulte peut aider à découper le centre; accroche-le hors de portée des plus petits.",
      "en": {
        "titre": "Paper plate dreamcatcher",
        "description": "A light dreamcatcher to hang above your bed.",
        "etapes": [
          "Cut out the center of a paper plate, keeping the ring.",
          "Punch holes all around it.",
          "Weave the yarn from hole to hole to make a web, adding beads.",
          "Tie strands of yarn at the bottom with feathers at the ends.",
          "Tie a loop of yarn at the top to hang your dream catcher above your bed."
        ],
        "securite": "An adult can help cut the center; hang it out of reach of younger children."
      },
      "promptImage": "a paper plate dreamcatcher with a lavender yarn web, wooden beads and soft feathers hanging above a bed",
      "promptsEtapes": [
        "hands cutting the center out of a paper plate",
        "hands punching holes around a paper plate ring",
        "hands weaving lavender yarn across the ring and adding a bead",
        "hands tying feathers to yarn strands under the dreamcatcher",
        "hands adding a yarn hanging loop to the top of the finished dream catcher"
      ],
      "image": "assets/creations/attrape-reves/resultat.webp",
      "imagesEtapes": [
        "assets/creations/attrape-reves/etape-1.webp",
        "assets/creations/attrape-reves/etape-2.webp",
        "assets/creations/attrape-reves/etape-3.webp",
        "assets/creations/attrape-reves/etape-4.webp",
        "assets/creations/attrape-reves/etape-5.webp"
      ]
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
        "Colle un bec et des pattes en feutrine orange et des yeux.",
        "Pose ton poussin sur ses pattes et installe-le dans ta décoration de Pâques."
      ],
      "securite": "Demande de l’aide pour couper la laine entre les cartons.",
      "en": {
        "titre": "Pom-pom chick",
        "description": "A soft little chick for spring or Easter.",
        "etapes": [
          "Cut two cardboard rings and wrap yellow yarn around them.",
          "Cut the yarn between the two rings and tie a thread around the middle.",
          "Remove the cardboard and trim the pom-pom.",
          "Glue on an orange felt beak, feet and eyes.",
          "Stand your chick on its feet and add it to your Easter decorations."
        ],
        "securite": "Ask for help cutting the yarn between the rings."
      },
      "promptImage": "a fluffy yellow yarn pom-pom chick with an orange felt beak and feet, sitting in a little nest of paper straw",
      "promptsEtapes": [
        "hands wrapping yellow yarn around two cardboard rings",
        "hands cutting the yarn between the cardboard rings",
        "hands trimming a yellow pom-pom with scissors",
        "hands gluing a small orange felt beak onto a yellow pom-pom",
        "hands holding the finished pompom chick"
      ],
      "image": "assets/creations/poussin-pompon/resultat.webp",
      "imagesEtapes": [
        "assets/creations/poussin-pompon/etape-1.webp",
        "assets/creations/poussin-pompon/etape-2.webp",
        "assets/creations/poussin-pompon/etape-3.webp",
        "assets/creations/poussin-pompon/etape-4.webp",
        "assets/creations/poussin-pompon/etape-5.webp"
      ]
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
        "Colle les détails et donne un nom à ton monstre.",
        "Installe ton monstre sur ton bureau, ou fabrique-lui des copains d’autres couleurs."
      ],
      "securite": "Garde les ciseaux fermés quand tu ne t’en sers pas.",
      "en": {
        "titre": "Pom-pom monsters",
        "description": "Funny, fluffy monsters to sit on your desk.",
        "etapes": [
          "Make a pom-pom in the color of your choice.",
          "Trim it, leaving a few longer strands for hair.",
          "Cut eyes, a mouth and horns from felt.",
          "Glue on the details and give your monster a name.",
          "Put your monster on your desk, or make it some friends in other colors."
        ],
        "securite": "Keep the scissors closed when you’re not using them."
      },
      "promptImage": "three funny fluffy yarn pom-pom monsters in mint, lavender and coral with felt eyes and horns on a desk",
      "promptsEtapes": [
        "hands making a mint yarn pom-pom with cardboard rings",
        "hands trimming a pom-pom leaving a few longer strands",
        "small felt eyes, mouths and horns cut out on the table",
        "hands gluing felt eyes onto a fluffy pom-pom monster",
        "hands holding the finished pompom monster"
      ],
      "image": "assets/creations/monstres-pompons/resultat.webp",
      "imagesEtapes": [
        "assets/creations/monstres-pompons/etape-1.webp",
        "assets/creations/monstres-pompons/etape-2.webp",
        "assets/creations/monstres-pompons/etape-3.webp",
        "assets/creations/monstres-pompons/etape-4.webp",
        "assets/creations/monstres-pompons/etape-5.webp"
      ]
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
        "Accroche la mangeoire à une branche et observe les oiseaux.",
        "Observe les oiseaux de loin, sans faire de bruit, et remets des graines quand la mangeoire est vide."
      ],
      "securite": "Lave-toi les mains après; choisis des graines sans arachide si quelqu’un est allergique.",
      "en": {
        "titre": "Bird feeder",
        "description": "A winter feast for the birds in the garden or on the balcony.",
        "etapes": [
          "Thread a string through the tube and tie it to make a handle.",
          "Spread vegetable fat all over the tube with a spoon.",
          "Roll it in the seeds, pressing well.",
          "Hang the feeder on a branch and watch the birds.",
          "Watch the birds from a distance, quietly, and add more seeds when the feeder is empty."
        ],
        "securite": "Wash your hands afterward; choose peanut-free seeds if someone is allergic."
      },
      "promptImage": "a cardboard tube bird feeder covered in seeds hanging from a winter tree branch with a small robin nearby",
      "promptsEtapes": [
        "hands threading a string through a cardboard tube",
        "hands spreading vegetable fat on a cardboard tube with a spoon",
        "hands rolling the greased tube in a tray of birdseed",
        "hands hanging a seed-covered feeder on a tree branch",
        "hands holding the finished seed-covered bird feeder by its string"
      ],
      "image": "assets/creations/mangeoire-oiseaux/resultat.webp",
      "imagesEtapes": [
        "assets/creations/mangeoire-oiseaux/etape-1.webp",
        "assets/creations/mangeoire-oiseaux/etape-2.webp",
        "assets/creations/mangeoire-oiseaux/etape-3.webp",
        "assets/creations/mangeoire-oiseaux/etape-4.webp",
        "assets/creations/mangeoire-oiseaux/etape-5.webp"
      ]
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
        "Tends une ficelle et accroche tes photos avec les pinces.",
        "Accroche tes photos et tes dessins préférés, et change-les quand tu veux."
      ],
      "securite": "Demande à un adulte de fixer la ficelle au mur.",
      "en": {
        "titre": "Decorated clothespins",
        "description": "Pretty pins to hang photos and drawings on a string.",
        "etapes": [
          "Cut strips of paper the size of the clothespins.",
          "Glue a strip on top of each pin.",
          "Decorate with little patterns using markers.",
          "Stretch a string and hang your photos with the pins.",
          "Hang up your favorite photos and drawings, and swap them whenever you like."
        ],
        "securite": "Ask an adult to fix the string to the wall."
      },
      "promptImage": "wooden clothespins covered in pastel patterned paper holding small photos and drawings on a string across a wall",
      "promptsEtapes": [
        "hands cutting narrow strips of patterned paper",
        "hands gluing a paper strip on top of a wooden clothespin",
        "hands drawing tiny hearts on decorated clothespins",
        "hands clipping a drawing onto a string with a decorated clothespin",
        "hands adjusting a decorated peg holding a drawing on the string"
      ],
      "image": "assets/creations/pinces-decorees/resultat.webp",
      "imagesEtapes": [
        "assets/creations/pinces-decorees/etape-1.webp",
        "assets/creations/pinces-decorees/etape-2.webp",
        "assets/creations/pinces-decorees/etape-3.webp",
        "assets/creations/pinces-decorees/etape-4.webp",
        "assets/creations/pinces-decorees/etape-5.webp"
      ]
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
        "Quand le bracelet fait le tour du poignet, noue les fils ensemble.",
        "Cache le nœud sous un bouton et enfile ton bracelet en l’étirant doucement."
      ],
      "securite": "Les petits boutons ne conviennent pas aux enfants qui portent les objets à la bouche.",
      "en": {
        "titre": "Button bracelet",
        "description": "Forgotten buttons from a drawer become a colorful bracelet.",
        "etapes": [
          "Choose two-hole buttons and sort them by color and size.",
          "Cut two elastic cords a little longer than your wrist.",
          "Pass one cord through each hole of a button, then thread the next one the same way.",
          "When the bracelet goes around your wrist, tie the cords together.",
          "Hide the knot under a button and slip on your bracelet by stretching it gently."
        ],
        "securite": "Small buttons are not suitable for children who put objects in their mouths."
      },
      "promptImage": "a colorful bracelet made of stacked pastel buttons on elastic cord, resting next to a small dish of buttons",
      "promptsEtapes": [
        "hands sorting colorful buttons by color in small dishes",
        "hands cutting two pieces of elastic cord",
        "hands threading elastic cords through the holes of a button",
        "hands tying the elastic cords of a finished button bracelet",
        "hands holding the finished button bracelet"
      ],
      "image": "assets/creations/bracelet-boutons/resultat.webp",
      "imagesEtapes": [
        "assets/creations/bracelet-boutons/etape-1.webp",
        "assets/creations/bracelet-boutons/etape-2.webp",
        "assets/creations/bracelet-boutons/etape-3.webp",
        "assets/creations/bracelet-boutons/etape-4.webp",
        "assets/creations/bracelet-boutons/etape-5.webp"
      ]
    },
    {
      "id": "carte-bonne-annee",
      "image": "assets/creations/carte-bonne-annee/resultat.webp",
      "titre": "Carte de bonne année feu d’artifice",
      "type": "Papier",
      "duree": 20,
      "attente": 15,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "gouache",
        "paille",
        "pinceau",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des feux d’artifice soufflés à la paille pour souhaiter une belle année.",
      "etapes": [
        "Plie une feuille épaisse en deux pour faire une carte.",
        "Dépose quelques gouttes de gouache diluée sur le devant de la carte.",
        "Souffle doucement dans une paille pour étirer les gouttes en éclats de feu d’artifice.",
        "Recommence avec d’autres couleurs, puis laisse sécher.",
        "Écris tes vœux à l’intérieur et offre ta carte à quelqu’un que tu aimes."
      ],
      "securite": "Souffle dans la paille sans aspirer la peinture.",
      "en": {
        "titre": "New Year fireworks card",
        "description": "Fireworks blown with a straw to wish someone a wonderful year.",
        "etapes": [
          "Fold a sheet of thick paper in half to make a card.",
          "Drop a few dots of watered-down paint on the front of the card.",
          "Gently blow through a straw to spread the drops into firework bursts.",
          "Repeat with other colors, then let it dry.",
          "Write your wishes inside and give your card to someone you love."
        ],
        "securite": "Blow through the straw without sucking up the paint."
      },
      "promptImage": "the same folded white greeting card with colorful straw-blown paint fireworks on its front, standing open on a table",
      "promptsEtapes": [
        "hands folding a sheet of thick white paper in half into a card",
        "hands dropping small dots of watered-down paint on the card front with a brush",
        "a child blowing through a paper straw to spread a paint drop into a firework burst, only the straw tip and hands visible, no face",
        "the card front covered with several colorful firework bursts drying",
        "hands writing inside the open finished firework card with a marker"
      ],
      "imagesEtapes": [
        "assets/creations/carte-bonne-annee/etape-1.webp",
        "assets/creations/carte-bonne-annee/etape-2.webp",
        "assets/creations/carte-bonne-annee/etape-3.webp",
        "assets/creations/carte-bonne-annee/etape-4.webp",
        "assets/creations/carte-bonne-annee/etape-5.webp"
      ]
    },
    {
      "id": "lettre-a-moi",
      "image": "assets/creations/lettre-a-moi/resultat.webp",
      "titre": "Lettre à moi dans un an",
      "type": "Histoires et photos",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "enveloppe",
        "feutres",
        "gommettes"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une lettre secrète à toi-même, à ouvrir dans un an jour pour jour.",
      "etapes": [
        "Écris la date d’aujourd’hui en haut d’une feuille.",
        "Raconte ce que tu aimes en ce moment : tes amis, tes livres, tes passions.",
        "Note trois souhaits ou défis pour l’année qui commence.",
        "Plie la lettre, glisse-la dans une enveloppe et décore l’enveloppe.",
        "Écris dessus « À ouvrir le… » avec la date dans un an, puis range-la dans un endroit sûr."
      ],
      "securite": "Garde ta lettre pour toi : rien ne t’oblige à la montrer.",
      "en": {
        "titre": "Letter to myself in a year",
        "description": "A secret letter to yourself, to open exactly one year from now.",
        "etapes": [
          "Write today’s date at the top of a sheet of paper.",
          "Write about what you love right now: your friends, your books, your hobbies.",
          "Write down three wishes or challenges for the new year.",
          "Fold the letter, slip it into an envelope and decorate the envelope.",
          "Write “Open on…” with the date one year from now, then keep it somewhere safe."
        ],
        "securite": "Your letter is private: you never have to show it to anyone."
      },
      "promptImage": "a decorated sealed envelope with stickers tucked into a keepsake box on a shelf",
      "promptsEtapes": [
        "hands writing at the top of a sheet of paper with a pen, lines of handwriting not readable",
        "hands writing a letter, the page half full of unreadable handwriting and small doodles",
        "hands drawing three little stars beside a short unreadable list at the bottom of the letter",
        "hands sliding the folded letter into an envelope covered with colorful stickers",
        "hands placing the decorated sealed envelope into a keepsake box"
      ],
      "imagesEtapes": [
        "assets/creations/lettre-a-moi/etape-1.webp",
        "assets/creations/lettre-a-moi/etape-2.webp",
        "assets/creations/lettre-a-moi/etape-3.webp",
        "assets/creations/lettre-a-moi/etape-4.webp",
        "assets/creations/lettre-a-moi/etape-5.webp"
      ]
    },
    {
      "id": "couronne-galette",
      "image": "assets/creations/couronne-galette/resultat.webp",
      "titre": "Couronne de galette personnalisée",
      "type": "Papier",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "carton",
        "feutres",
        "gommettes",
        "ciseaux",
        "agrafeuse",
        "règle"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Ta propre couronne de reine ou de roi pour la galette des rois.",
      "etapes": [
        "Découpe une bande de carton d’environ 60 centimètres sur 10.",
        "Trace et découpe des pointes en zigzag sur le haut de la bande.",
        "Décore la couronne avec des feutres, des gommettes et des motifs.",
        "Fais le tour de ta tête avec la bande pour trouver la bonne taille.",
        "Agrafe les deux bouts et porte ta couronne au moment de la galette."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Fais agrafer par un adulte si l’agrafeuse est dure.",
      "en": {
        "titre": "Personalized king cake crown",
        "description": "Your own queen or king crown for the king cake.",
        "etapes": [
          "Cut a strip of cardboard about 60 centimeters by 10.",
          "Draw and cut zigzag points along the top of the strip.",
          "Decorate the crown with markers, stickers and patterns.",
          "Wrap the strip around your head to find the right size.",
          "Staple the two ends together and wear your crown when the king cake is shared."
        ],
        "securite": "Use round-tip scissors. Ask an adult to staple if the stapler is stiff."
      },
      "promptImage": "a finished golden-yellow cardboard crown with zigzag points decorated with stickers, set next to a French king cake on a table",
      "promptsEtapes": [
        "hands cutting a long strip of yellow cardboard with round-tip scissors",
        "hands cutting zigzag points along the top edge of the cardboard strip",
        "hands decorating the zigzag strip with colorful stickers and marker patterns",
        "hands wrapping the decorated strip into a ring to check its size",
        "hands stapling the two ends of the decorated crown together"
      ],
      "imagesEtapes": [
        "assets/creations/couronne-galette/etape-1.webp",
        "assets/creations/couronne-galette/etape-2.webp",
        "assets/creations/couronne-galette/etape-3.webp",
        "assets/creations/couronne-galette/etape-4.webp",
        "assets/creations/couronne-galette/etape-5.webp"
      ]
    },
    {
      "id": "pingouin-origami",
      "image": "assets/creations/pingouin-origami/resultat.webp",
      "titre": "Pingouin en origami",
      "type": "Origami",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier origami",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un petit pingouin plié qui tient debout tout seul.",
      "etapes": [
        "Prends un carré de papier noir d’un côté et blanc de l’autre, côté blanc vers toi, en losange.",
        "Plie-le en deux en triangle pour marquer le pli, puis déplie.",
        "Rabats les deux côtés vers le pli du milieu en laissant voir un peu de blanc.",
        "Retourne le pliage, rabats la pointe du haut vers le bas pour faire la tête, puis replie le bout du bec.",
        "Plie le bas vers l’arrière pour qu’il tienne debout et dessine deux yeux."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Origami penguin",
        "description": "A little folded penguin that stands up on its own.",
        "etapes": [
          "Take a square of paper, black on one side and white on the other, white side up, turned like a diamond.",
          "Fold it in half into a triangle to make a crease, then unfold.",
          "Fold both sides toward the middle crease, leaving a little white showing.",
          "Turn it over, fold the top point down to make the head, then fold the tip back for the beak.",
          "Fold the bottom backward so it stands up and draw two eyes."
        ],
        "securite": "No particular risk."
      },
      "promptImage": "a small black and white origami penguin with a tiny orange beak standing on a snowy-white windowsill",
      "promptsEtapes": [
        "hands holding a square of origami paper, white side up, turned like a diamond",
        "hands folding the square into a triangle to make a center crease",
        "hands folding both side edges toward the center crease, black edges showing white middle",
        "hands folding the top point down into a small head with the beak tip folded back",
        "hands drawing two eyes on the finished standing origami penguin"
      ],
      "imagesEtapes": [
        "assets/creations/pingouin-origami/etape-1.webp",
        "assets/creations/pingouin-origami/etape-2.webp",
        "assets/creations/pingouin-origami/etape-3.webp",
        "assets/creations/pingouin-origami/etape-4.webp",
        "assets/creations/pingouin-origami/etape-5.webp"
      ]
    },
    {
      "id": "echarpe-doigts",
      "image": "assets/creations/echarpe-doigts/resultat.webp",
      "titre": "Écharpe tricotée aux doigts",
      "type": "Couture",
      "duree": 60,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "laine",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une écharpe toute douce tricotée sans aiguilles, rien qu’avec tes doigts.",
      "etapes": [
        "Choisis une grosse laine et noue le bout autour de ton pouce.",
        "Passe la laine devant et derrière tes quatre doigts, puis fais un deuxième rang par-dessus.",
        "Fais passer la boucle du bas par-dessus la laine du haut et par-dessus chaque doigt.",
        "Recommence jusqu’à ce que le tricot soit aussi long qu’une écharpe, en tirant de temps en temps.",
        "Coupe la laine, passe le bout dans les dernières boucles, serre et enroule l’écharpe autour de ton cou."
      ],
      "securite": "Ne serre pas trop la laine autour de tes doigts. Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Finger-knitted scarf",
        "description": "A cozy scarf knitted without needles, using only your fingers.",
        "etapes": [
          "Pick a chunky yarn and tie the end around your thumb.",
          "Weave the yarn in front of and behind your four fingers, then add a second row on top.",
          "Lift each bottom loop over the top strand and over each finger.",
          "Keep going until the knitting is as long as a scarf, tugging it down now and then.",
          "Cut the yarn, thread the end through the last loops, pull tight and wrap the scarf around your neck."
        ],
        "securite": "Do not wrap the yarn too tightly around your fingers. Use round-tip scissors."
      },
      "promptImage": "a chunky lavender finger-knitted scarf folded on a chair beside a window with a winter view",
      "promptsEtapes": [
        "a child’s hand with chunky lavender yarn tied around the thumb",
        "yarn woven in front of and behind four fingers of a child’s hand, two rows",
        "fingers lifting the bottom loop over the top strand on one finger",
        "a long chunky knitted strand hanging from the child’s hand down to the table",
        "hands threading the yarn end through the last loops of the finished scarf"
      ],
      "imagesEtapes": [
        "assets/creations/echarpe-doigts/etape-1.webp",
        "assets/creations/echarpe-doigts/etape-2.webp",
        "assets/creations/echarpe-doigts/etape-3.webp",
        "assets/creations/echarpe-doigts/etape-4.webp",
        "assets/creations/echarpe-doigts/etape-5.webp"
      ]
    },
    {
      "id": "couronne-pommes-de-pin",
      "image": "assets/creations/couronne-pommes-de-pin/resultat.webp",
      "titre": "Couronne de pommes de pin",
      "type": "Déco",
      "duree": 40,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "pommes de pin",
        "carton",
        "colle forte",
        "ruban",
        "peinture acrylique",
        "pinceau"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une couronne d’hiver en pommes de pin ramassées en promenade.",
      "etapes": [
        "Ramasse une quinzaine de pommes de pin sèches pendant une promenade.",
        "Découpe un anneau dans un carton épais avec l’aide d’un adulte.",
        "Peins le bout de quelques pommes de pin en blanc pour faire de la neige et laisse sécher.",
        "Avec un adulte, colle les pommes de pin serrées tout autour de l’anneau.",
        "Noue un ruban en haut et accroche ta couronne sur une porte."
      ],
      "securite": "La colle forte est utilisée par un adulte. Lave-toi les mains après avoir manipulé les pommes de pin.",
      "en": {
        "titre": "Pine cone wreath",
        "description": "A winter wreath made from pine cones picked up on a walk.",
        "etapes": [
          "Collect about fifteen dry pine cones on a walk.",
          "Cut a ring out of thick cardboard with an adult’s help.",
          "Paint the tips of a few pine cones white for snow and let them dry.",
          "With an adult, glue the pine cones tightly all around the ring.",
          "Tie a ribbon at the top and hang your wreath on a door."
        ],
        "securite": "An adult uses the strong glue. Wash your hands after handling the pine cones."
      },
      "promptImage": "a finished pine cone wreath with white-tipped cones and a red ribbon bow hanging on a light wooden door",
      "promptsEtapes": [
        "hands placing dry pine cones into a basket on a table",
        "an adult’s and a child’s hands with a large cardboard ring cut out of thick cardboard",
        "hands painting the tips of pine cones white with a brush",
        "adult hands gluing pine cones close together around the cardboard ring while a child holds it",
        "hands tying a red ribbon bow at the top of the finished pine cone wreath"
      ],
      "imagesEtapes": [
        "assets/creations/couronne-pommes-de-pin/etape-1.webp",
        "assets/creations/couronne-pommes-de-pin/etape-2.webp",
        "assets/creations/couronne-pommes-de-pin/etape-3.webp",
        "assets/creations/couronne-pommes-de-pin/etape-4.webp",
        "assets/creations/couronne-pommes-de-pin/etape-5.webp"
      ]
    },
    {
      "id": "lanterne-chinoise",
      "image": "assets/creations/lanterne-chinoise/resultat.webp",
      "titre": "Lanterne chinoise en papier",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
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
      "description": "Une lanterne rouge et dorée pour fêter le Nouvel An lunaire.",
      "etapes": [
        "Plie une feuille rouge en deux dans la longueur.",
        "Trace des traits tous les deux centimètres depuis le pli, en t’arrêtant à deux centimètres du bord.",
        "Découpe le long des traits, puis déplie la feuille.",
        "Roule la feuille en tube et colle les deux bords.",
        "Colle une petite bande de papier en haut pour faire une poignée et suspends ta lanterne."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Paper Chinese lantern",
        "description": "A red and gold lantern to celebrate the Lunar New Year.",
        "etapes": [
          "Fold a red sheet of paper in half lengthwise.",
          "Draw lines every two centimeters from the fold, stopping two centimeters from the edge.",
          "Cut along the lines, then unfold the sheet.",
          "Roll the sheet into a tube and glue the two edges together.",
          "Glue a thin strip of paper at the top as a handle and hang your lantern."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the red paper lantern hanging by a window in soft daylight",
      "promptsEtapes": [
        "hands folding a red sheet of paper in half lengthwise",
        "hands drawing evenly spaced pencil lines from the fold with a ruler",
        "hands cutting along the lines with round-tip scissors, then the sheet unfolded with slits",
        "hands rolling the slit sheet into a tube and gluing the edges",
        "hands gluing a paper handle at the top of the finished red lantern"
      ],
      "imagesEtapes": [
        "assets/creations/lanterne-chinoise/etape-1.webp",
        "assets/creations/lanterne-chinoise/etape-2.webp",
        "assets/creations/lanterne-chinoise/etape-3.webp",
        "assets/creations/lanterne-chinoise/etape-4.webp",
        "assets/creations/lanterne-chinoise/etape-5.webp"
      ]
    },
    {
      "id": "coeurs-perles",
      "image": "assets/creations/coeurs-perles/resultat.webp",
      "titre": "Cœurs en perles à repasser",
      "type": "Perles à repasser",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "perles à repasser",
        "plaque à picots",
        "papier cuisson",
        "fer à repasser"
      ],
      "cout": 1,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Des petits cœurs en dégradé de roses à offrir ou à accrocher.",
      "etapes": [
        "Pose une plaque à picots devant toi et choisis trois tons de rose et du rouge.",
        "Remplis le contour d’un cœur avec les perles les plus foncées.",
        "Remplis l’intérieur en allant du foncé au clair.",
        "Pose le papier cuisson dessus : un adulte repasse doucement jusqu’à ce que les perles fondent ensemble.",
        "Laisse refroidir, retire le cœur de la plaque et offre-le ou accroche-le avec un ruban."
      ],
      "securite": "Le repassage est fait par un adulte : le fer est très chaud.",
      "en": {
        "titre": "Fuse bead hearts",
        "description": "Little hearts in shades of pink to give or hang up.",
        "etapes": [
          "Set a pegboard in front of you and pick three shades of pink and some red.",
          "Fill in the outline of a heart with the darkest beads.",
          "Fill the inside, going from dark to light.",
          "Lay parchment paper on top: an adult irons gently until the beads melt together.",
          "Let it cool, remove the heart from the pegboard and give it away or hang it with a ribbon."
        ],
        "securite": "An adult does the ironing: the iron gets very hot."
      },
      "promptImage": "the fuse bead heart in pink gradient hanging from a ribbon on a small branch",
      "promptsEtapes": [
        "hands setting a clear pegboard and small bowls of pink and red fuse beads on the table",
        "hands placing dark red beads around the outline of a heart on the pegboard",
        "the heart shape on the pegboard filled from dark red to light pink",
        "adult hands ironing over parchment paper laid on the bead heart",
        "hands lifting the cooled fused bead heart off the pegboard"
      ],
      "imagesEtapes": [
        "assets/creations/coeurs-perles/etape-1.webp",
        "assets/creations/coeurs-perles/etape-2.webp",
        "assets/creations/coeurs-perles/etape-3.webp",
        "assets/creations/coeurs-perles/etape-4.webp",
        "assets/creations/coeurs-perles/etape-5.webp"
      ]
    },
    {
      "id": "guirlande-coeurs",
      "image": "assets/creations/guirlande-coeurs/resultat.webp",
      "titre": "Guirlande de cœurs cousus",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "fil",
        "aiguille à bout rond",
        "ciseaux",
        "crayon"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une guirlande de cœurs de papier cousus les uns derrière les autres.",
      "etapes": [
        "Plie des papiers roses et rouges en deux et trace un demi-cœur contre le pli.",
        "Découpe une dizaine de cœurs de tailles différentes.",
        "Enfile un long fil dans une aiguille à bout rond et fais un nœud au bout.",
        "Pique l’aiguille en haut et en bas de chaque cœur pour les enfiler les uns après les autres.",
        "Laisse un peu de fil entre chaque cœur et accroche la guirlande devant une fenêtre."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Pique l’aiguille vers le bas, loin de tes doigts.",
      "en": {
        "titre": "Stitched heart garland",
        "description": "A garland of paper hearts stitched one after another.",
        "etapes": [
          "Fold pink and red paper in half and draw half a heart against the fold.",
          "Cut out about ten hearts of different sizes.",
          "Thread a long piece of string through a blunt needle and tie a knot at the end.",
          "Push the needle through the top and bottom of each heart to string them one after another.",
          "Leave a little string between each heart and hang the garland in front of a window."
        ],
        "securite": "Use round-tip scissors. Point the needle down, away from your fingers."
      },
      "promptImage": "a vertical garland of pink and red paper hearts strung on white thread hanging in front of a window",
      "promptsEtapes": [
        "hands drawing half a heart against the fold of a folded pink paper",
        "hands cutting out a paper heart with round-tip scissors, other hearts on the table",
        "hands threading white string through a blunt plastic needle",
        "hands pushing the blunt needle through the top of a paper heart, several hearts already strung",
        "hands holding up the finished heart garland"
      ],
      "imagesEtapes": [
        "assets/creations/guirlande-coeurs/etape-1.webp",
        "assets/creations/guirlande-coeurs/etape-2.webp",
        "assets/creations/guirlande-coeurs/etape-3.webp",
        "assets/creations/guirlande-coeurs/etape-4.webp",
        "assets/creations/guirlande-coeurs/etape-5.webp"
      ]
    },
    {
      "id": "boite-coeur",
      "image": "assets/creations/boite-coeur/resultat.webp",
      "titre": "Boîte en forme de cœur",
      "type": "Papier",
      "duree": 35,
      "attente": 10,
      "difficulte": "Moyen",
      "materiel": [
        "carton",
        "papier",
        "colle",
        "ciseaux",
        "crayon",
        "ruban adhésif"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une petite boîte cœur pour cacher un mot doux ou un bonbon.",
      "etapes": [
        "Trace deux cœurs identiques sur du carton fin et découpe-les : ce sont le fond et le couvercle.",
        "Découpe deux bandes de carton de trois centimètres de haut.",
        "Plie la première bande tout autour du fond et fixe-la avec du ruban adhésif.",
        "Fais pareil avec une bande plus fine autour du couvercle, un peu plus grand.",
        "Décore le couvercle avec du papier, glisse un mot doux à l’intérieur et ferme la boîte."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Heart-shaped box",
        "description": "A little heart box to hide a sweet note or a treat.",
        "etapes": [
          "Draw two matching hearts on thin cardboard and cut them out: one for the base and one for the lid.",
          "Cut two strips of cardboard three centimeters high.",
          "Bend the first strip all around the base and fix it with tape.",
          "Do the same with a narrower strip around the slightly larger lid.",
          "Decorate the lid with paper, slip a sweet note inside and close the box."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "a small red heart-shaped cardboard box with its lid ajar showing a folded note inside, on a table",
      "promptsEtapes": [
        "hands cutting two cardboard hearts with round-tip scissors",
        "hands cutting a long strip of cardboard along a ruler line",
        "hands bending the strip around the heart base and taping it",
        "hands taping a narrower strip around the slightly larger heart lid",
        "hands placing the decorated lid on the heart box with a folded note inside"
      ],
      "imagesEtapes": [
        "assets/creations/boite-coeur/etape-1.webp",
        "assets/creations/boite-coeur/etape-2.webp",
        "assets/creations/boite-coeur/etape-3.webp",
        "assets/creations/boite-coeur/etape-4.webp",
        "assets/creations/boite-coeur/etape-5.webp"
      ]
    },
    {
      "id": "carte-coeur-accordeon",
      "image": "assets/creations/carte-coeur-accordeon/resultat.webp",
      "titre": "Carte cœur en accordéon",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "ciseaux",
        "feutres",
        "colle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une carte qui s’ouvre sur une ribambelle de cœurs.",
      "etapes": [
        "Découpe une bande de papier rose de la hauteur de ta carte.",
        "Plie-la en accordéon, avec des plis de cinq centimètres.",
        "Dessine un cœur sur le premier pli en touchant les deux bords, puis découpe sans couper les bords pliés.",
        "Déplie : les cœurs se tiennent par la main. Colle les deux bouts à l’intérieur d’une carte pliée.",
        "Écris un mot doux sur chaque cœur et offre ta carte."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Accordion heart card",
        "description": "A card that opens onto a chain of hearts.",
        "etapes": [
          "Cut a strip of pink paper as tall as your card.",
          "Fold it like an accordion, with five-centimeter folds.",
          "Draw a heart on the top fold touching both edges, then cut without cutting the folded edges.",
          "Unfold: the hearts hold hands. Glue both ends inside a folded card.",
          "Write a sweet word on each heart and give your card."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "an open greeting card with a chain of pink paper hearts stretching across the inside",
      "promptsEtapes": [
        "hands cutting a strip of pink paper",
        "hands folding the pink strip into accordion pleats",
        "hands cutting a heart shape through the folded stack with round-tip scissors",
        "hands gluing the unfolded chain of hearts inside a folded white card",
        "hands writing tiny marks on each heart of the finished card, no readable words"
      ],
      "imagesEtapes": [
        "assets/creations/carte-coeur-accordeon/etape-1.webp",
        "assets/creations/carte-coeur-accordeon/etape-2.webp",
        "assets/creations/carte-coeur-accordeon/etape-3.webp",
        "assets/creations/carte-coeur-accordeon/etape-4.webp",
        "assets/creations/carte-coeur-accordeon/etape-5.webp"
      ]
    },
    {
      "id": "porte-photo-coeur",
      "image": "assets/creations/porte-photo-coeur/resultat.webp",
      "titre": "Porte-photo cœur en fil de fer",
      "type": "Déco",
      "duree": 30,
      "attente": 1440,
      "difficulte": "Moyen",
      "materiel": [
        "fil de fer souple",
        "pince",
        "argile autodurcissante",
        "photos imprimées"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un cœur en fil de fer planté dans un socle pour tenir une photo.",
      "etapes": [
        "Modèle une boule d’argile et aplatis le dessous pour faire un socle.",
        "Avec un adulte, coupe trente centimètres de fil de fer souple.",
        "Plie le fil en forme de cœur et enroule le bout en petite spirale pour pincer la photo.",
        "Plante l’autre bout du fil dans le socle et laisse sécher l’argile une journée.",
        "Glisse une photo dans la spirale et pose ton porte-photo sur une étagère."
      ],
      "securite": "Un adulte coupe le fil de fer : les bouts piquent. Tourne les bouts vers l’intérieur.",
      "en": {
        "titre": "Wire heart photo holder",
        "description": "A wire heart set in a little base to hold a photo.",
        "etapes": [
          "Shape a ball of clay and flatten the bottom to make a base.",
          "With an adult, cut thirty centimeters of soft craft wire.",
          "Bend the wire into a heart and curl the end into a small spiral to clip the photo.",
          "Push the other end of the wire into the base and let the clay dry for a day.",
          "Slip a photo into the spiral and set your photo holder on a shelf."
        ],
        "securite": "An adult cuts the wire: the ends are sharp. Turn the ends inward."
      },
      "promptImage": "a wire heart photo holder in a white clay base holding a small printed photo of a pet, on a shelf",
      "promptsEtapes": [
        "hands shaping a ball of white air-dry clay with a flat bottom",
        "adult hands cutting a length of soft silver craft wire with pliers",
        "hands bending the wire into a heart shape with a small spiral at the top",
        "hands pushing the end of the wire heart into the clay base",
        "hands slipping a small printed photo into the wire spiral"
      ],
      "imagesEtapes": [
        "assets/creations/porte-photo-coeur/etape-1.webp",
        "assets/creations/porte-photo-coeur/etape-2.webp",
        "assets/creations/porte-photo-coeur/etape-3.webp",
        "assets/creations/porte-photo-coeur/etape-4.webp",
        "assets/creations/porte-photo-coeur/etape-5.webp"
      ]
    },
    {
      "id": "bocal-mots-doux",
      "image": "assets/creations/bocal-mots-doux/resultat.webp",
      "titre": "Bocal de mots doux",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "bocal en verre",
        "papier",
        "feutres",
        "ruban",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un bocal rempli de petits papiers gentils à piocher les jours gris.",
      "etapes": [
        "Découpe une trentaine de petites bandes de papier de couleur.",
        "Écris sur chacune un mot gentil, un souvenir ou un compliment.",
        "Roule chaque bande et entoure-la d’un petit bout de fil ou de ruban.",
        "Remplis le bocal avec les rouleaux et décore le couvercle avec un ruban.",
        "Offre ton bocal : la personne pioche un mot doux chaque jour."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Manipule le bocal en verre avec douceur.",
      "en": {
        "titre": "Jar of kind notes",
        "description": "A jar full of little kind notes to pick on gloomy days.",
        "etapes": [
          "Cut about thirty small strips of colored paper.",
          "Write a kind word, a memory or a compliment on each one.",
          "Roll up each strip and tie it with a bit of thread or ribbon.",
          "Fill the jar with the rolls and decorate the lid with a ribbon.",
          "Give your jar away: the person picks one kind note each day."
        ],
        "securite": "Use round-tip scissors. Handle the glass jar gently."
      },
      "promptImage": "a glass jar filled with small rolled pastel paper notes tied with ribbon, a bow on the lid, on a bedside table",
      "promptsEtapes": [
        "hands cutting small strips of pastel paper with round-tip scissors",
        "hands writing short unreadable words on a paper strip with a marker",
        "hands rolling a strip and tying it with thin ribbon",
        "hands dropping rolled notes into a glass jar",
        "hands tying a ribbon bow around the lid of the full jar"
      ],
      "imagesEtapes": [
        "assets/creations/bocal-mots-doux/etape-1.webp",
        "assets/creations/bocal-mots-doux/etape-2.webp",
        "assets/creations/bocal-mots-doux/etape-3.webp",
        "assets/creations/bocal-mots-doux/etape-4.webp",
        "assets/creations/bocal-mots-doux/etape-5.webp"
      ]
    },
    {
      "id": "masque-venitien",
      "image": "assets/creations/masque-venitien/resultat.webp",
      "titre": "Masque vénitien de carnaval",
      "type": "Accessoire",
      "duree": 35,
      "attente": 10,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "paillettes",
        "plumes",
        "fil élastique",
        "colle",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un masque scintillant à plumes pour le carnaval ou Mardi gras.",
      "etapes": [
        "Trace la forme d’un loup sur du carton : deux yeux et des côtés arrondis.",
        "Découpe le masque et les trous des yeux avec l’aide d’un adulte.",
        "Décore-le avec des feutres et de la colle pailletée, puis laisse sécher.",
        "Colle deux ou trois plumes sur un côté.",
        "Perce les côtés, attache un fil élastique et pars au défilé."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Les trous des yeux sont commencés par un adulte.",
      "en": {
        "titre": "Venetian carnival mask",
        "description": "A sparkly feathered mask for carnival or Mardi Gras.",
        "etapes": [
          "Draw an eye-mask shape on cardboard: two eyes and rounded sides.",
          "Cut out the mask and the eye holes with an adult’s help.",
          "Decorate it with markers and glitter glue, then let it dry.",
          "Glue two or three feathers on one side.",
          "Punch holes in the sides, tie an elastic cord and join the parade."
        ],
        "securite": "Use round-tip scissors. An adult starts the eye holes."
      },
      "promptImage": "a purple and gold glittering cardboard eye mask with feathers on one side, lying on a table with confetti",
      "promptsEtapes": [
        "hands drawing an eye-mask outline on white cardboard with a pencil",
        "adult and child hands cutting out the mask and eye holes",
        "hands decorating the mask with purple marker and gold glitter glue",
        "hands gluing three colorful feathers on one side of the mask",
        "hands tying an elastic cord through a hole on the side of the finished mask"
      ],
      "imagesEtapes": [
        "assets/creations/masque-venitien/etape-1.webp",
        "assets/creations/masque-venitien/etape-2.webp",
        "assets/creations/masque-venitien/etape-3.webp",
        "assets/creations/masque-venitien/etape-4.webp",
        "assets/creations/masque-venitien/etape-5.webp"
      ]
    },
    {
      "id": "masque-animal",
      "image": "assets/creations/masque-animal/resultat.webp",
      "titre": "Masque d’animal en assiette",
      "type": "Papier",
      "duree": 30,
      "attente": 10,
      "difficulte": "Très facile",
      "materiel": [
        "assiette en carton",
        "gouache",
        "pinceau",
        "fil élastique",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un masque de lion, de renard ou de panda dans une assiette en carton.",
      "etapes": [
        "Choisis ton animal et peins le dos de l’assiette de sa couleur.",
        "Laisse sécher, puis dessine le museau, le nez et les moustaches.",
        "Découpe des oreilles dans le bord de l’assiette ou dans du carton et colle-les en haut.",
        "Un adulte t’aide à découper les trous des yeux.",
        "Attache un fil élastique de chaque côté et mets ton masque."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Les trous des yeux sont découpés avec un adulte.",
      "en": {
        "titre": "Paper plate animal mask",
        "description": "A lion, fox or panda mask made from a paper plate.",
        "etapes": [
          "Pick your animal and paint the back of the plate in its color.",
          "Let it dry, then draw the muzzle, nose and whiskers.",
          "Cut ears from the rim of the plate or from cardboard and glue them at the top.",
          "An adult helps you cut out the eye holes.",
          "Tie an elastic cord on each side and put on your mask."
        ],
        "securite": "Use round-tip scissors. The eye holes are cut with an adult."
      },
      "promptImage": "an orange fox mask made from a paper plate with pointed ears, lying on a table",
      "promptsEtapes": [
        "hands painting the back of a paper plate orange with a brush",
        "hands drawing a white muzzle and black nose on the dry orange plate",
        "hands gluing two pointed paper ears at the top of the plate",
        "adult hands cutting eye holes in the fox plate",
        "hands tying an elastic cord to the side of the finished fox mask"
      ],
      "imagesEtapes": [
        "assets/creations/masque-animal/etape-1.webp",
        "assets/creations/masque-animal/etape-2.webp",
        "assets/creations/masque-animal/etape-3.webp",
        "assets/creations/masque-animal/etape-4.webp",
        "assets/creations/masque-animal/etape-5.webp"
      ]
    },
    {
      "id": "couronne-plumes",
      "image": "assets/creations/couronne-plumes/resultat.webp",
      "titre": "Couronne de carnaval à plumes",
      "type": "Accessoire",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "carton",
        "plumes",
        "gommettes",
        "colle",
        "agrafeuse",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une couronne colorée qui fait plein de plumes au-dessus de ta tête.",
      "etapes": [
        "Découpe une bande de carton de huit centimètres de haut, assez longue pour ta tête.",
        "Décore la bande avec des gommettes et des formes de couleur.",
        "Colle des plumes de plusieurs couleurs à l’arrière du haut de la bande.",
        "Fais le tour de ta tête pour trouver la bonne taille.",
        "Agrafe les deux bouts et défile avec ta couronne."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Feathered carnival crown",
        "description": "A colorful crown with lots of feathers above your head.",
        "etapes": [
          "Cut a strip of cardboard eight centimeters high, long enough to go around your head.",
          "Decorate the strip with stickers and colored shapes.",
          "Glue feathers of several colors to the back of the top edge.",
          "Wrap it around your head to find the right size.",
          "Staple the two ends and parade in your crown."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "a cardboard headband crown with a fan of rainbow feathers, displayed on a table with streamers",
      "promptsEtapes": [
        "hands cutting a strip of turquoise cardboard",
        "hands sticking colorful round stickers on the strip",
        "hands gluing rainbow feathers behind the top edge of the strip",
        "hands wrapping the feathered strip into a ring",
        "hands stapling the ends of the finished feathered crown"
      ],
      "imagesEtapes": [
        "assets/creations/couronne-plumes/etape-1.webp",
        "assets/creations/couronne-plumes/etape-2.webp",
        "assets/creations/couronne-plumes/etape-3.webp",
        "assets/creations/couronne-plumes/etape-4.webp",
        "assets/creations/couronne-plumes/etape-5.webp"
      ]
    },
    {
      "id": "dessous-verre-fruits",
      "image": "assets/creations/dessous-verre-fruits/resultat.webp",
      "titre": "Dessous de verre fruits",
      "type": "Perles à repasser",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "perles à repasser",
        "plaque à picots",
        "papier cuisson",
        "fer à repasser"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Des dessous de verre en forme de fraise, de citron et de pastèque.",
      "etapes": [
        "Choisis un fruit et place ta plaque à picots ronde devant toi.",
        "Fais le contour du fruit avec les perles les plus foncées.",
        "Remplis l’intérieur, puis ajoute les pépins ou les feuilles.",
        "Pose le papier cuisson dessus : un adulte repasse les deux faces.",
        "Laisse refroidir à plat sous un livre et pose un verre dessus."
      ],
      "securite": "Le repassage est fait par un adulte : le fer est très chaud.",
      "en": {
        "titre": "Fruit coasters",
        "description": "Coasters shaped like a strawberry, a lemon and a watermelon.",
        "etapes": [
          "Choose a fruit and set your round pegboard in front of you.",
          "Make the outline of the fruit with the darkest beads.",
          "Fill in the inside, then add the seeds or leaves.",
          "Lay parchment paper on top: an adult irons both sides.",
          "Let it cool flat under a book and set a glass on it."
        ],
        "securite": "An adult does the ironing: the iron gets very hot."
      },
      "promptImage": "the fuse bead strawberry coaster under a glass of lemonade on the table",
      "promptsEtapes": [
        "hands setting a round pegboard and bowls of fuse beads on the table",
        "hands placing red beads around a strawberry outline on the pegboard",
        "the strawberry filled in with red beads, small yellow seeds and green leaves",
        "adult hands ironing over parchment paper on the bead strawberry",
        "the cooled bead strawberry coaster pressed flat under a book, a hand lifting the book"
      ],
      "imagesEtapes": [
        "assets/creations/dessous-verre-fruits/etape-1.webp",
        "assets/creations/dessous-verre-fruits/etape-2.webp",
        "assets/creations/dessous-verre-fruits/etape-3.webp",
        "assets/creations/dessous-verre-fruits/etape-4.webp",
        "assets/creations/dessous-verre-fruits/etape-5.webp"
      ]
    },
    {
      "id": "porte-cles-perles",
      "image": "assets/creations/porte-cles-perles/resultat.webp",
      "titre": "Porte-clés initiale en perles",
      "type": "Perles à repasser",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "perles à repasser",
        "plaque à picots",
        "papier cuisson",
        "fer à repasser",
        "anneau de porte-clé"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "La première lettre de ton prénom en perles, sur un anneau.",
      "etapes": [
        "Dessine ta lettre en gros sur la plaque à picots avec des perles d’une couleur.",
        "Ajoute un contour d’une autre couleur tout autour de la lettre.",
        "Garde une perle libre en haut pour l’anneau.",
        "Un adulte repasse la lettre sous le papier cuisson, des deux côtés.",
        "Passe l’anneau de porte-clé dans le trou du haut et accroche tes clés ou ton sac."
      ],
      "securite": "Le repassage est fait par un adulte : le fer est très chaud.",
      "en": {
        "titre": "Fuse bead initial key ring",
        "description": "The first letter of your name in beads, on a key ring.",
        "etapes": [
          "Make your letter in big blocks on the pegboard with beads of one color.",
          "Add an outline of another color all around the letter.",
          "Leave one free bead hole at the top for the ring.",
          "An adult irons the letter under parchment paper, on both sides.",
          "Thread the key ring through the top hole and hang your keys or your bag."
        ],
        "securite": "An adult does the ironing: the iron gets very hot."
      },
      "promptImage": "a pixel style fuse bead letter key ring in turquoise with a white outline, clipped to a school backpack",
      "promptsEtapes": [
        "hands placing turquoise fuse beads in a big pixel letter shape on a square pegboard",
        "hands adding a white outline of beads around the letter",
        "a finger pointing to the empty top bead hole left for the ring",
        "adult hands ironing over parchment paper on the bead letter",
        "hands threading a metal key ring through the top hole of the fused letter"
      ],
      "imagesEtapes": [
        "assets/creations/porte-cles-perles/etape-1.webp",
        "assets/creations/porte-cles-perles/etape-2.webp",
        "assets/creations/porte-cles-perles/etape-3.webp",
        "assets/creations/porte-cles-perles/etape-4.webp",
        "assets/creations/porte-cles-perles/etape-5.webp"
      ]
    },
    {
      "id": "grue-origami",
      "image": "assets/creations/grue-origami/resultat.webp",
      "titre": "Grue en origami",
      "type": "Origami",
      "duree": 25,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "papier origami"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "L’oiseau le plus célèbre de l’origami, symbole de vœux et de bonheur.",
      "etapes": [
        "Plie un carré en deux dans les deux diagonales, puis forme un petit carré en rabattant les coins (base carrée).",
        "Rabats les bords du dessus vers le milieu, puis soulève la pointe pour faire un losange allongé, des deux côtés.",
        "Rabats encore les bords vers le milieu sur les deux faces pour affiner les jambes.",
        "Remonte les deux pointes du bas à l’intérieur pour faire le cou et la queue, puis plie la tête.",
        "Tire doucement les ailes vers l’extérieur : ta grue est prête à voler."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Origami crane",
        "description": "The most famous origami bird, a symbol of wishes and happiness.",
        "etapes": [
          "Fold a square along both diagonals, then collapse it into a small square (square base).",
          "Fold the top edges to the middle, then lift the point to form a long diamond, on both sides.",
          "Fold the edges to the middle again on both faces to slim the legs.",
          "Fold the two bottom points up inside to make the neck and tail, then fold the head.",
          "Gently pull the wings outward: your crane is ready to fly."
        ],
        "securite": "No particular risk."
      },
      "promptImage": "a pink origami crane with spread wings on a light wood shelf next to a small plant",
      "promptsEtapes": [
        "hands collapsing a creased pink square of origami paper into a small square base",
        "hands lifting a flap into a long diamond shape",
        "hands folding the edges of the diamond to the middle to slim the legs",
        "hands folding the neck and tail points upward inside",
        "hands gently spreading the wings of the finished pink crane"
      ],
      "imagesEtapes": [
        "assets/creations/grue-origami/etape-1.webp",
        "assets/creations/grue-origami/etape-2.webp",
        "assets/creations/grue-origami/etape-3.webp",
        "assets/creations/grue-origami/etape-4.webp",
        "assets/creations/grue-origami/etape-5.webp"
      ]
    },
    {
      "id": "grenouille-sauteuse",
      "image": "assets/creations/grenouille-sauteuse/resultat.webp",
      "titre": "Grenouille sauteuse en origami",
      "type": "Origami",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier origami",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une grenouille en papier qui saute quand on appuie sur son dos.",
      "etapes": [
        "Prends un rectangle de papier épais, comme une fiche, et plie le haut en triangle dans les deux sens.",
        "Rabats les côtés pour former une pointe en haut : ce sont les pattes avant.",
        "Plie le bas vers le haut, puis replie les côtés vers le milieu.",
        "Plie le bas en deux en accordéon : c’est le ressort.",
        "Dessine les yeux, appuie sur le bord du dos et fais une course de sauts."
      ],
      "securite": "Fais sauter ta grenouille loin des visages.",
      "en": {
        "titre": "Jumping origami frog",
        "description": "A paper frog that jumps when you press its back.",
        "etapes": [
          "Take a rectangle of thick paper, like an index card, and fold the top into a triangle both ways.",
          "Fold the sides in to form a point at the top: these are the front legs.",
          "Fold the bottom up, then fold the sides to the middle.",
          "Fold the bottom in half like an accordion: this is the spring.",
          "Draw the eyes, press the edge of its back and have a jumping race."
        ],
        "securite": "Make your frog jump away from faces."
      },
      "promptImage": "two green origami jumping frogs mid-hop on a wooden table",
      "promptsEtapes": [
        "hands creasing the top of a green paper rectangle into a triangle",
        "hands folding the triangle sides to form the front legs point",
        "hands folding the bottom part up and the sides toward the middle",
        "hands folding the bottom into a zigzag spring",
        "a finger pressing the back of the finished green frog so it hops"
      ],
      "imagesEtapes": [
        "assets/creations/grenouille-sauteuse/etape-1.webp",
        "assets/creations/grenouille-sauteuse/etape-2.webp",
        "assets/creations/grenouille-sauteuse/etape-3.webp",
        "assets/creations/grenouille-sauteuse/etape-4.webp",
        "assets/creations/grenouille-sauteuse/etape-5.webp"
      ]
    },
    {
      "id": "rosaces-spirographe",
      "image": "assets/creations/rosaces-spirographe/resultat.webp",
      "titre": "Rosaces au spirographe",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "spirographe",
        "feutres",
        "papier",
        "ruban adhésif"
      ],
      "cout": 1,
      "occasions": [],
      "description": "Des rosaces magiques en faisant tourner les roues dentées.",
      "etapes": [
        "Scotche une feuille sur la table pour qu’elle ne bouge pas.",
        "Pose le grand anneau du spirographe au milieu et tiens-le bien à plat.",
        "Place une petite roue à l’intérieur et mets la pointe d’un feutre dans un trou.",
        "Fais tourner la roue tout le long de l’anneau, sans forcer, jusqu’à revenir au départ.",
        "Change de trou et de couleur pour superposer plusieurs rosaces."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Spirograph rosettes",
        "description": "Magical rosettes made by turning the gear wheels.",
        "etapes": [
          "Tape a sheet of paper to the table so it does not move.",
          "Place the large spirograph ring in the middle and hold it flat.",
          "Put a small wheel inside and set the tip of a marker in one hole.",
          "Turn the wheel all the way around the ring, gently, until you are back at the start.",
          "Change hole and color to layer several rosettes."
        ],
        "securite": "No particular risk."
      },
      "promptImage": "a sheet of white paper with overlapping colorful spirograph rosettes, framed on a desk",
      "promptsEtapes": [
        "hands taping a white sheet of paper to the table at the corners",
        "hands holding a large plastic spirograph ring flat in the center of the paper",
        "hands placing a small gear wheel inside the ring with a marker tip in one of its holes",
        "hands turning the gear around the ring, a colorful looping rosette taking shape",
        "a second rosette in another color drawn over the first, hands switching markers"
      ],
      "imagesEtapes": [
        "assets/creations/rosaces-spirographe/etape-1.webp",
        "assets/creations/rosaces-spirographe/etape-2.webp",
        "assets/creations/rosaces-spirographe/etape-3.webp",
        "assets/creations/rosaces-spirographe/etape-4.webp",
        "assets/creations/rosaces-spirographe/etape-5.webp"
      ]
    },
    {
      "id": "prenom-doodle",
      "image": "assets/creations/prenom-doodle/resultat.webp",
      "titre": "Prénom en motifs doodle",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "crayon",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Les lettres de ton prénom remplies de motifs : vagues, points, fleurs.",
      "etapes": [
        "Écris ton prénom en très grosses lettres au crayon.",
        "Repasse le contour de chaque lettre au feutre noir.",
        "Partage chaque lettre en petites zones avec des traits.",
        "Remplis chaque zone d’un motif différent : points, zigzags, cœurs, écailles.",
        "Ajoute quelques couleurs et accroche ton prénom sur ta porte."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Doodle name art",
        "description": "The letters of your name filled with patterns: waves, dots, flowers.",
        "etapes": [
          "Write your name in very big letters in pencil.",
          "Trace the outline of each letter with a black marker.",
          "Divide each letter into small areas with lines.",
          "Fill each area with a different pattern: dots, zigzags, hearts, scales.",
          "Add a few colors and hang your name on your door."
        ],
        "securite": "No particular risk."
      },
      "promptImage": "a sheet with big outlined letters filled with black doodle patterns and pastel touches, pinned to a bedroom door, letters not forming a readable word",
      "promptsEtapes": [
        "hands drawing big rounded bubble letter outlines in pencil, abstract shapes not readable as a word",
        "hands tracing the letter outlines with a black fine marker",
        "hands drawing lines that divide each letter into small sections",
        "hands filling sections with dots, zigzags and tiny hearts in black marker",
        "hands adding pastel color to some patterns of the finished doodle letters"
      ],
      "imagesEtapes": [
        "assets/creations/prenom-doodle/etape-1.webp",
        "assets/creations/prenom-doodle/etape-2.webp",
        "assets/creations/prenom-doodle/etape-3.webp",
        "assets/creations/prenom-doodle/etape-4.webp",
        "assets/creations/prenom-doodle/etape-5.webp"
      ]
    },
    {
      "id": "lettres-bulles",
      "image": "assets/creations/lettres-bulles/resultat.webp",
      "titre": "Lettres bulles en 3D",
      "type": "Dessin",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "crayon",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des lettres gonflées comme des ballons, avec une ombre pour le relief.",
      "etapes": [
        "Écris un mot court au crayon, en laissant de l’espace entre les lettres.",
        "Dessine un contour arrondi tout autour de chaque lettre, comme un ballon.",
        "Gomme les traits du milieu et repasse le contour au feutre noir.",
        "Ajoute une ombre du même côté de chaque lettre pour le relief.",
        "Colorie en dégradé et ajoute un petit reflet blanc sur chaque lettre."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "3D bubble letters",
        "description": "Letters puffed up like balloons, with a shadow for depth.",
        "etapes": [
          "Write a short word in pencil, leaving space between the letters.",
          "Draw a rounded outline all around each letter, like a balloon.",
          "Erase the middle lines and trace the outline in black marker.",
          "Add a shadow on the same side of each letter for depth.",
          "Color in a gradient and add a small white highlight on each letter."
        ],
        "securite": "No particular risk."
      },
      "promptImage": "colorful puffy bubble letter shapes with shadows and white highlights on a sheet of paper, abstract shapes not forming readable text",
      "promptsEtapes": [
        "hands drawing simple thin pencil strokes spaced out on paper, not readable letters",
        "hands drawing rounded balloon outlines around the pencil strokes",
        "hands erasing the inner pencil lines and tracing the balloon outlines in black",
        "hands adding gray shadows on the same side of each shape",
        "hands coloring the bubble shapes in pastel gradients with white highlights"
      ],
      "imagesEtapes": [
        "assets/creations/lettres-bulles/etape-1.webp",
        "assets/creations/lettres-bulles/etape-2.webp",
        "assets/creations/lettres-bulles/etape-3.webp",
        "assets/creations/lettres-bulles/etape-4.webp",
        "assets/creations/lettres-bulles/etape-5.webp"
      ]
    },
    {
      "id": "carte-gratter-noire",
      "image": "assets/creations/carte-gratter-noire/resultat.webp",
      "titre": "Carte à gratter arc-en-ciel",
      "type": "Dessin",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "pastels gras",
        "gouache",
        "liquide vaisselle",
        "cure-dent",
        "carton",
        "pinceau"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un dessin magique qui fait apparaître l’arc-en-ciel sous le noir.",
      "etapes": [
        "Colorie tout un carton avec des pastels gras de toutes les couleurs, en appuyant fort.",
        "Mélange de la gouache noire avec une goutte de liquide vaisselle.",
        "Peins tout le carton en noir et laisse sécher.",
        "Gratte ton dessin avec un cure-dent : les couleurs apparaissent.",
        "Ajoute des détails fins et expose ta carte magique."
      ],
      "securite": "Gratte en tirant le cure-dent vers toi, sans pointer vers les yeux.",
      "en": {
        "titre": "Rainbow scratch art",
        "description": "A magic drawing that reveals a rainbow under the black.",
        "etapes": [
          "Color an entire piece of cardboard with oil pastels in every color, pressing hard.",
          "Mix black poster paint with a drop of dish soap.",
          "Paint the whole card black and let it dry.",
          "Scratch your drawing with a toothpick: the colors appear.",
          "Add fine details and display your magic card."
        ],
        "securite": "Scratch by pulling the toothpick toward you, never pointing it at your eyes."
      },
      "promptImage": "a black scratch art card with a rainbow-colored owl and stars scratched into it, propped on a desk",
      "promptsEtapes": [
        "hands coloring a white card in bright rainbow stripes with oil pastels",
        "hands mixing black poster paint with a drop of dish soap in a small cup",
        "hands painting over the rainbow card with black paint",
        "hands scratching a curvy line with a toothpick revealing rainbow colors",
        "hands adding fine scratched details to a rainbow owl on the black card"
      ],
      "imagesEtapes": [
        "assets/creations/carte-gratter-noire/etape-1.webp",
        "assets/creations/carte-gratter-noire/etape-2.webp",
        "assets/creations/carte-gratter-noire/etape-3.webp",
        "assets/creations/carte-gratter-noire/etape-4.webp",
        "assets/creations/carte-gratter-noire/etape-5.webp"
      ]
    },
    {
      "id": "briques-maison",
      "image": "assets/creations/briques-maison/resultat.webp",
      "titre": "Briques : petite maison",
      "type": "Construction",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "briques de construction",
        "plaque de base"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une petite maison en briques de base, avec porte, fenêtre et toit.",
      "etapes": [
        "Trace le sol de ta maison sur la plaque de base avec une rangée de briques.",
        "Monte les murs en croisant les briques, comme un vrai maçon.",
        "Laisse un trou pour la porte et un autre pour la fenêtre.",
        "Fais le toit avec des briques en escalier de chaque côté.",
        "Ajoute un jardin, une fleur ou un petit chemin devant la porte."
      ],
      "securite": "Les petites pièces ne vont pas à la bouche : attention aux plus petits à côté.",
      "en": {
        "titre": "Bricks: little house",
        "description": "A little house made of basic bricks, with a door, a window and a roof.",
        "etapes": [
          "Mark the floor of your house on the baseplate with one row of bricks.",
          "Build the walls by overlapping the bricks, like a real bricklayer.",
          "Leave a gap for the door and another for the window.",
          "Make the roof with bricks stepped like stairs on each side.",
          "Add a garden, a flower or a little path in front of the door."
        ],
        "securite": "Small pieces never go in the mouth: watch out for little ones nearby."
      },
      "promptImage": "a small colorful house of generic building bricks with a door, a window, a stepped roof and a little garden on a green baseplate",
      "promptsEtapes": [
        "hands placing a first row of bricks in a rectangle on a green baseplate",
        "hands stacking overlapping bricks to build the walls",
        "walls with a door gap and a window gap, a hand placing a brick",
        "hands building a stepped red roof on top of the walls",
        "hands adding a little flower and path in front of the finished brick house"
      ],
      "imagesEtapes": [
        "assets/creations/briques-maison/etape-1.webp",
        "assets/creations/briques-maison/etape-2.webp",
        "assets/creations/briques-maison/etape-3.webp",
        "assets/creations/briques-maison/etape-4.webp",
        "assets/creations/briques-maison/etape-5.webp"
      ]
    },
    {
      "id": "briques-labyrinthe",
      "image": "assets/creations/briques-labyrinthe/resultat.webp",
      "titre": "Briques : labyrinthe à bille",
      "type": "Construction",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "briques de construction",
        "plaque de base",
        "bille"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un labyrinthe sur une plaque, à faire rouler avec une bille.",
      "etapes": [
        "Construis un mur d’une brique de haut tout autour de la plaque.",
        "Marque un départ et une arrivée avec deux briques de couleur.",
        "Ajoute des murs à l’intérieur pour créer des couloirs et des impasses.",
        "Vérifie que la bille passe partout en la poussant du doigt.",
        "Penche doucement la plaque pour guider la bille jusqu’à l’arrivée."
      ],
      "securite": "Les petites pièces et la bille ne vont pas à la bouche.",
      "en": {
        "titre": "Bricks: marble maze",
        "description": "A maze on a baseplate to roll a marble through.",
        "etapes": [
          "Build a wall one brick high all around the baseplate.",
          "Mark a start and a finish with two colored bricks.",
          "Add walls inside to create corridors and dead ends.",
          "Check that the marble fits everywhere by pushing it with a finger.",
          "Gently tilt the plate to guide the marble to the finish."
        ],
        "securite": "Small pieces and the marble never go in the mouth."
      },
      "promptImage": "a marble maze made of generic building bricks on a baseplate with a glass marble near the finish",
      "promptsEtapes": [
        "hands building a low border wall around a gray baseplate",
        "hands placing a green start brick and a red finish brick",
        "hands adding inner walls to form corridors",
        "a finger pushing a glass marble through a corridor",
        "hands tilting the finished maze plate so the marble rolls"
      ],
      "imagesEtapes": [
        "assets/creations/briques-labyrinthe/etape-1.webp",
        "assets/creations/briques-labyrinthe/etape-2.webp",
        "assets/creations/briques-labyrinthe/etape-3.webp",
        "assets/creations/briques-labyrinthe/etape-4.webp",
        "assets/creations/briques-labyrinthe/etape-5.webp"
      ]
    },
    {
      "id": "petite-maison-3d",
      "image": "assets/creations/petite-maison-3d/resultat.webp",
      "titre": "Petite maison en 3D",
      "type": "Construction",
      "duree": 50,
      "attente": 15,
      "difficulte": "Moyen",
      "materiel": [
        "carton",
        "règle",
        "crayon",
        "ciseaux",
        "colle",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une petite maison en carton avec un toit, des fenêtres et une porte qui s’ouvre.",
      "etapes": [
        "Trace sur du carton fin le patron : quatre murs côte à côte avec une languette, deux murs en pointe pour le toit.",
        "Dessine la porte, les fenêtres et les tuiles avant de découper.",
        "Découpe le patron, puis découpe trois côtés de la porte pour qu’elle s’ouvre.",
        "Plie le long des traits et colle la languette pour fermer les murs.",
        "Plie un rectangle en deux pour le toit, colle-le sur les pointes et installe ta maison."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Plie le carton le long d’une règle.",
      "en": {
        "titre": "Little 3D house",
        "description": "A small cardboard house with a roof, windows and a door that opens.",
        "etapes": [
          "Draw the pattern on thin cardboard: four walls side by side with a tab, two pointed walls for the roof.",
          "Draw the door, windows and roof tiles before cutting.",
          "Cut out the pattern, then cut three sides of the door so it opens.",
          "Fold along the lines and glue the tab to close the walls.",
          "Fold a rectangle in half for the roof, glue it onto the points and set up your house."
        ],
        "securite": "Use round-tip scissors. Fold the cardboard along a ruler."
      },
      "promptImage": "a small cardboard house with drawn windows, an open door and a folded roof, standing on a shelf next to plants",
      "promptsEtapes": [
        "hands drawing a house net pattern on thin cardboard with a ruler and pencil",
        "hands drawing windows, a door and roof tiles with markers on the flat pattern",
        "hands cutting out the pattern and cutting the door on three sides",
        "hands folding the walls and gluing the tab to close the house",
        "hands placing the folded roof onto the finished little house"
      ],
      "imagesEtapes": [
        "assets/creations/petite-maison-3d/etape-1.webp",
        "assets/creations/petite-maison-3d/etape-2.webp",
        "assets/creations/petite-maison-3d/etape-3.webp",
        "assets/creations/petite-maison-3d/etape-4.webp",
        "assets/creations/petite-maison-3d/etape-5.webp"
      ]
    },
    {
      "id": "catapulte-batonnets",
      "image": "assets/creations/catapulte-batonnets/resultat.webp",
      "titre": "Catapulte en bâtonnets",
      "type": "Construction",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bâtonnets en bois",
        "élastiques",
        "cuillère en plastique",
        "pompons"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une mini catapulte qui envoie des pompons à travers la pièce.",
      "etapes": [
        "Empile cinq bâtonnets et serre-les avec un élastique à chaque bout.",
        "Attache deux autres bâtonnets ensemble à un seul bout avec un élastique.",
        "Glisse la pile entre les deux bâtonnets, près de l’élastique, pour former un V.",
        "Fixe une cuillère en plastique au bout du bâtonnet du haut avec un élastique.",
        "Pose un pompon dans la cuillère, appuie et lâche : vise une cible."
      ],
      "securite": "Lance uniquement des pompons, jamais vers quelqu’un.",
      "en": {
        "titre": "Craft stick catapult",
        "description": "A mini catapult that sends pompoms across the room.",
        "etapes": [
          "Stack five sticks and wrap a rubber band around each end.",
          "Tie two more sticks together at one end only with a rubber band.",
          "Slide the stack between those two sticks, near the band, to form a V.",
          "Attach a plastic spoon to the end of the top stick with a rubber band.",
          "Put a pompom in the spoon, press and let go: aim at a target."
        ],
        "securite": "Launch only pompoms, never at anyone."
      },
      "promptImage": "a craft stick catapult with a plastic spoon next to colorful pompoms and a paper cup target on a table",
      "promptsEtapes": [
        "hands wrapping rubber bands around both ends of a stack of five craft sticks",
        "hands binding two craft sticks together at one end with a rubber band",
        "hands sliding the stick stack between the two sticks forming a V",
        "hands attaching a plastic spoon to the top stick with a rubber band",
        "a finger pressing the spoon loaded with a pompom, ready to launch"
      ],
      "imagesEtapes": [
        "assets/creations/catapulte-batonnets/etape-1.webp",
        "assets/creations/catapulte-batonnets/etape-2.webp",
        "assets/creations/catapulte-batonnets/etape-3.webp",
        "assets/creations/catapulte-batonnets/etape-4.webp",
        "assets/creations/catapulte-batonnets/etape-5.webp"
      ]
    },
    {
      "id": "kaleidoscope",
      "image": "assets/creations/kaleidoscope/resultat.webp",
      "titre": "Kaléidoscope en rouleau",
      "type": "Construction",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "rouleau en carton",
        "papier miroir",
        "papier calque",
        "perles",
        "ruban adhésif",
        "ciseaux",
        "papier"
      ],
      "cout": 1,
      "occasions": [],
      "description": "Un tube magique où les couleurs se multiplient quand on le tourne.",
      "etapes": [
        "Découpe trois bandes de papier miroir de la longueur du rouleau.",
        "Scotche-les en prisme, face brillante à l’intérieur, et glisse-les dans le rouleau.",
        "Ferme un bout avec du papier calque et mets quelques perles de couleur dessus.",
        "Ferme les perles avec un deuxième rond de papier calque scotché autour.",
        "Ferme l’autre bout avec un papier percé d’un petit trou, décore le tube et regarde la lumière en tournant."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Ne regarde jamais le soleil à travers ton kaléidoscope.",
      "en": {
        "titre": "Tube kaleidoscope",
        "description": "A magic tube where colors multiply as you turn it.",
        "etapes": [
          "Cut three strips of mirror card the length of the tube.",
          "Tape them into a triangle, shiny side in, and slide them into the tube.",
          "Close one end with tracing paper and put a few colored beads on it.",
          "Seal the beads with a second circle of tracing paper taped around.",
          "Close the other end with paper pierced with a small hole, decorate the tube and look at the light while turning it."
        ],
        "securite": "Use round-tip scissors. Never look at the sun through your kaleidoscope."
      },
      "promptImage": "a decorated cardboard tube kaleidoscope lying next to a circle showing a colorful symmetric kaleidoscope pattern",
      "promptsEtapes": [
        "hands cutting strips of silver mirror card with round-tip scissors",
        "hands taping three mirror strips into a triangular prism and sliding it into a cardboard tube",
        "hands placing colorful beads on tracing paper over one end of the tube",
        "hands taping a second tracing paper circle over the beads",
        "hands decorating the finished kaleidoscope tube with patterned paper"
      ],
      "imagesEtapes": [
        "assets/creations/kaleidoscope/etape-1.webp",
        "assets/creations/kaleidoscope/etape-2.webp",
        "assets/creations/kaleidoscope/etape-3.webp",
        "assets/creations/kaleidoscope/etape-4.webp",
        "assets/creations/kaleidoscope/etape-5.webp"
      ]
    },
    {
      "id": "puzzle-dessin",
      "image": "assets/creations/puzzle-dessin/resultat.webp",
      "titre": "Puzzle de mon dessin",
      "type": "Jeux",
      "duree": 40,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "papier",
        "feutres",
        "colle",
        "crayon",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Un puzzle unique fait à partir de ton propre dessin.",
      "etapes": [
        "Fais un dessin bien coloré qui remplit toute ta feuille.",
        "Colle ton dessin sur un carton fin et laisse sécher sous un livre.",
        "Retourne le carton et trace au crayon des pièces de puzzle simples, avec des bosses et des creux.",
        "Découpe les pièces une à une avec l’aide d’un adulte si le carton est épais.",
        "Mélange les pièces et fais reconstituer ton puzzle à quelqu’un."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Puzzle of my drawing",
        "description": "A one-of-a-kind puzzle made from your own drawing.",
        "etapes": [
          "Make a colorful drawing that fills your whole sheet.",
          "Glue your drawing onto thin cardboard and let it dry under a book.",
          "Turn the cardboard over and draw simple puzzle pieces in pencil, with bumps and hollows.",
          "Cut out the pieces one by one, with an adult’s help if the cardboard is thick.",
          "Mix up the pieces and have someone put your puzzle back together."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "a colorful hand-drawn landscape puzzle almost complete on a table, a few loose pieces beside it",
      "promptsEtapes": [
        "hands coloring a bright drawing of a landscape with a sun and a house that fills the sheet",
        "hands gluing the drawing onto thin cardboard",
        "hands drawing puzzle piece shapes in pencil on the back of the cardboard",
        "hands cutting out puzzle pieces with round-tip scissors",
        "hands fitting the last pieces of the drawing puzzle together"
      ],
      "imagesEtapes": [
        "assets/creations/puzzle-dessin/etape-1.webp",
        "assets/creations/puzzle-dessin/etape-2.webp",
        "assets/creations/puzzle-dessin/etape-3.webp",
        "assets/creations/puzzle-dessin/etape-4.webp",
        "assets/creations/puzzle-dessin/etape-5.webp"
      ]
    },
    {
      "id": "sept-familles",
      "image": "assets/creations/sept-familles/resultat.webp",
      "titre": "Jeu de sept familles personnalisé",
      "type": "Jeux",
      "duree": 90,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "bristol",
        "feutres",
        "règle",
        "crayon",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Un jeu de cartes où les familles sont les tiennes : amis, animaux, passions.",
      "etapes": [
        "Choisis sept familles et six membres par famille (par exemple : chats, desserts, sports).",
        "Découpe quarante-deux cartes identiques dans du bristol.",
        "Sur chaque carte, dessine le membre et écris le nom de la famille en haut, avec sa couleur.",
        "Écris en petit la liste des six membres en bas de chaque carte pour s’y retrouver.",
        "Mélange, distribue et joue : il faut réunir des familles complètes."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Custom happy families card game",
        "description": "A card game where the families are yours: friends, animals, hobbies.",
        "etapes": [
          "Choose seven families with six members each (for example: cats, desserts, sports).",
          "Cut forty-two identical cards out of card stock.",
          "On each card, draw the member and write the family name at the top, in its color.",
          "Write the list of the six members in small letters at the bottom of each card to keep track.",
          "Shuffle, deal and play: you need to collect complete families."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "a fanned hand of handmade illustrated playing cards with colored bands, next to a neat stack of cards on a table, no readable text",
      "promptsEtapes": [
        "hands writing an unreadable list on a sheet with seven colored dots",
        "hands cutting identical rectangles of white card stock along ruler lines",
        "hands drawing a small cat on a card with a colored band at the top",
        "hands writing tiny unreadable lines at the bottom of an illustrated card",
        "hands shuffling the finished stack of illustrated cards"
      ],
      "imagesEtapes": [
        "assets/creations/sept-familles/etape-1.webp",
        "assets/creations/sept-familles/etape-2.webp",
        "assets/creations/sept-familles/etape-3.webp",
        "assets/creations/sept-familles/etape-4.webp",
        "assets/creations/sept-familles/etape-5.webp"
      ]
    },
    {
      "id": "memory-illustre",
      "image": "assets/creations/memory-illustre/resultat.webp",
      "titre": "Jeu de memory illustré",
      "type": "Jeux",
      "duree": 60,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
        "feutres",
        "règle",
        "crayon",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Un memory avec tes propres dessins, à jouer en famille.",
      "etapes": [
        "Découpe vingt-quatre carrés identiques dans du bristol.",
        "Choisis douze dessins simples : fruits, animaux, objets.",
        "Dessine chaque dessin deux fois, exactement pareil, sur deux cartes.",
        "Décore le dos de toutes les cartes avec le même motif.",
        "Retourne les cartes face cachée, mélange-les et joue à retrouver les paires."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Illustrated memory game",
        "description": "A memory game with your own drawings, to play with the family.",
        "etapes": [
          "Cut twenty-four identical squares out of card stock.",
          "Choose twelve simple drawings: fruits, animals, objects.",
          "Draw each picture twice, exactly the same, on two cards.",
          "Decorate the back of all the cards with the same pattern.",
          "Turn the cards face down, shuffle them and play to find the pairs."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "a handmade memory game laid out face down in a grid with two matching cards turned over showing drawn strawberries",
      "promptsEtapes": [
        "hands cutting card stock squares along ruler lines",
        "hands sketching a strawberry, a cat and a sun on separate small cards",
        "hands drawing the same strawberry on a second card next to the first",
        "hands drawing a matching star pattern on the backs of the cards",
        "hands turning over two matching cards in a face-down grid"
      ],
      "imagesEtapes": [
        "assets/creations/memory-illustre/etape-1.webp",
        "assets/creations/memory-illustre/etape-2.webp",
        "assets/creations/memory-illustre/etape-3.webp",
        "assets/creations/memory-illustre/etape-4.webp",
        "assets/creations/memory-illustre/etape-5.webp"
      ]
    },
    {
      "id": "histoire-personnalisee",
      "image": "assets/creations/histoire-personnalisee/resultat.webp",
      "titre": "Mon histoire personnalisée",
      "type": "Histoires et photos",
      "duree": 60,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "feutres",
        "agrafeuse",
        "crayon"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un petit livre de cinq pages où tu es l’héroïne ou le héros.",
      "etapes": [
        "Plie trois feuilles en deux et agrafe-les au milieu pour faire un livret.",
        "Invente ton héros : toi, ton animal ou un personnage, avec un nom et un pouvoir.",
        "Écris le début : où il vit et ce qui lui arrive d’étonnant.",
        "Raconte l’aventure en une page par moment, avec un dessin sur chaque page.",
        "Écris la fin, dessine la couverture avec le titre et lis ton livre à quelqu’un."
      ],
      "securite": "Fais agrafer par un adulte si besoin.",
      "en": {
        "titre": "My personalized story",
        "description": "A little five-page book where you are the hero.",
        "etapes": [
          "Fold three sheets in half and staple them in the middle to make a booklet.",
          "Invent your hero: you, your pet or a character, with a name and a power.",
          "Write the beginning: where they live and what amazing thing happens.",
          "Tell the adventure one page at a time, with a drawing on each page.",
          "Write the ending, draw the cover with the title and read your book to someone."
        ],
        "securite": "Ask an adult to staple if needed."
      },
      "promptImage": "a handmade stapled storybook open on a cozy bed showing colorful drawings and unreadable handwriting",
      "promptsEtapes": [
        "hands stapling three folded sheets of paper into a booklet",
        "hands drawing a small hero character with a cape on a scrap of paper",
        "hands writing unreadable lines on the first page of the booklet",
        "hands drawing an adventure scene on an inside page next to unreadable text",
        "hands coloring the cover drawing of the finished booklet, no readable title"
      ],
      "imagesEtapes": [
        "assets/creations/histoire-personnalisee/etape-1.webp",
        "assets/creations/histoire-personnalisee/etape-2.webp",
        "assets/creations/histoire-personnalisee/etape-3.webp",
        "assets/creations/histoire-personnalisee/etape-4.webp",
        "assets/creations/histoire-personnalisee/etape-5.webp"
      ]
    },
    {
      "id": "bd-4-cases",
      "image": "assets/creations/bd-4-cases/resultat.webp",
      "titre": "Bande dessinée en 4 cases",
      "type": "Histoires et photos",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "règle",
        "crayon",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une mini-histoire drôle en quatre cases, comme dans les journaux.",
      "etapes": [
        "Trace quatre cases égales à la règle sur une feuille.",
        "Imagine une blague en quatre temps : début, problème, surprise, fin.",
        "Dessine tes personnages au crayon dans chaque case.",
        "Ajoute des bulles avec les paroles, puis repasse au feutre noir.",
        "Mets en couleurs et fais lire ta BD à quelqu’un."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Four-panel comic strip",
        "description": "A funny mini-story in four panels, like in the newspaper.",
        "etapes": [
          "Draw four equal panels with a ruler on a sheet of paper.",
          "Think of a joke in four beats: start, problem, surprise, ending.",
          "Draw your characters in pencil in each panel.",
          "Add speech bubbles, then trace everything in black marker.",
          "Color it in and let someone read your comic."
        ],
        "securite": "No particular risk."
      },
      "promptImage": "a finished colorful four-panel comic strip about a cat and a fish on a desk, speech bubbles with unreadable scribbles",
      "promptsEtapes": [
        "hands drawing four equal panels with a ruler and pencil",
        "hands sketching a small cat character in the first panel",
        "pencil sketches of a cat and a fishbowl in all four panels",
        "hands inking speech bubbles with unreadable scribbles in black marker",
        "hands coloring the finished four-panel comic"
      ],
      "imagesEtapes": [
        "assets/creations/bd-4-cases/etape-1.webp",
        "assets/creations/bd-4-cases/etape-2.webp",
        "assets/creations/bd-4-cases/etape-3.webp",
        "assets/creations/bd-4-cases/etape-4.webp",
        "assets/creations/bd-4-cases/etape-5.webp"
      ]
    },
    {
      "id": "montage-photo",
      "image": "assets/creations/montage-photo/resultat.webp",
      "titre": "Montage photo en collage",
      "type": "Histoires et photos",
      "duree": 45,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "photos imprimées",
        "carton",
        "colle",
        "ciseaux",
        "feutres",
        "gommettes"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un grand collage de photos sur un thème : vacances, amis, famille.",
      "etapes": [
        "Choisis un thème et rassemble une dizaine de photos imprimées.",
        "Découpe les photos en formes variées : ronds, cœurs, bandes.",
        "Dispose-les sur un grand carton sans coller pour trouver la plus jolie place.",
        "Colle les photos en les faisant se chevaucher un peu.",
        "Ajoute des dessins, des gommettes et un titre, puis accroche ton montage."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Demande avant de découper une photo.",
      "en": {
        "titre": "Photo collage",
        "description": "A big photo collage on a theme: holidays, friends, family.",
        "etapes": [
          "Choose a theme and gather about ten printed photos.",
          "Cut the photos into different shapes: circles, hearts, strips.",
          "Arrange them on a big piece of cardboard without gluing to find the nicest layout.",
          "Glue the photos down, letting them overlap a little.",
          "Add drawings, stickers and a title, then hang your collage."
        ],
        "securite": "Use round-tip scissors. Ask before cutting a photo."
      },
      "promptImage": "a cardboard photo collage of seaside holiday photos cut in circles and hearts with stickers, hung on a bedroom wall, photos showing landscapes only",
      "promptsEtapes": [
        "hands spreading printed landscape and beach photos on the table",
        "hands cutting a printed photo into a heart shape",
        "hands arranging cut photos on a large pastel cardboard without glue",
        "hands gluing overlapping photos onto the cardboard",
        "hands adding star stickers and doodles around the photo collage"
      ],
      "imagesEtapes": [
        "assets/creations/montage-photo/etape-1.webp",
        "assets/creations/montage-photo/etape-2.webp",
        "assets/creations/montage-photo/etape-3.webp",
        "assets/creations/montage-photo/etape-4.webp",
        "assets/creations/montage-photo/etape-5.webp"
      ]
    },
    {
      "id": "trousse-plate-bouton",
      "image": "assets/creations/trousse-plate-bouton/resultat.webp",
      "titre": "Trousse plate à bouton",
      "type": "Couture",
      "duree": 45,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "feutrine",
        "bouton",
        "fil",
        "aiguille à bout rond",
        "ciseaux",
        "règle"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une trousse en feutrine avec un rabat qui se ferme par un bouton.",
      "etapes": [
        "Découpe un rectangle de feutrine de vingt centimètres sur trente.",
        "Plie le bas vers le haut en laissant dépasser huit centimètres pour le rabat.",
        "Couds les deux côtés au point avant avec une aiguille à bout rond.",
        "Couds un bouton sur le devant, puis fais une fente dans le rabat avec un adulte.",
        "Range tes crayons, rabats et boutonne ta trousse."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. La fente du rabat est faite par un adulte.",
      "en": {
        "titre": "Flat button pencil case",
        "description": "A felt pencil case with a flap that closes with a button.",
        "etapes": [
          "Cut a rectangle of felt twenty centimeters by thirty.",
          "Fold the bottom up, leaving eight centimeters sticking out for the flap.",
          "Sew both sides with a running stitch using a blunt needle.",
          "Sew a button on the front, then make a slit in the flap with an adult.",
          "Put away your pencils, fold down the flap and button your pencil case."
        ],
        "securite": "Use round-tip scissors. An adult makes the slit in the flap."
      },
      "promptImage": "a peach felt flat pencil case with a buttoned flap, colored pencils peeking out, on a school desk",
      "promptsEtapes": [
        "hands cutting a rectangle of peach felt along a ruler",
        "hands folding the felt bottom up, leaving a flap at the top",
        "hands sewing a side seam with a running stitch and a blunt needle",
        "hands sewing a big button on the front of the felt case",
        "hands buttoning the flap of the finished pencil case"
      ],
      "imagesEtapes": [
        "assets/creations/trousse-plate-bouton/etape-1.webp",
        "assets/creations/trousse-plate-bouton/etape-2.webp",
        "assets/creations/trousse-plate-bouton/etape-3.webp",
        "assets/creations/trousse-plate-bouton/etape-4.webp",
        "assets/creations/trousse-plate-bouton/etape-5.webp"
      ]
    },
    {
      "id": "barrette-prenom",
      "image": "assets/creations/barrette-prenom/resultat.webp",
      "titre": "Barrette prénom en perles",
      "type": "Bijoux",
      "duree": 20,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "barrette vierge",
        "perles alphabet",
        "colle forte",
        "perles"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une barrette avec ton prénom ou un petit mot en perles lettres.",
      "etapes": [
        "Choisis les lettres de ton prénom ou d’un mot court.",
        "Aligne-les sur la table avec une petite perle de couleur de chaque côté.",
        "Mesure : le mot doit tenir sur la longueur de la barrette.",
        "Un adulte met un trait de colle forte sur la barrette, puis tu poses les perles une à une.",
        "Laisse sécher une demi-heure avant d’accrocher ta barrette dans tes cheveux."
      ],
      "securite": "La colle forte est appliquée par un adulte.",
      "en": {
        "titre": "Name bead hair clip",
        "description": "A hair clip with your name or a little word in letter beads.",
        "etapes": [
          "Pick the letters of your name or a short word.",
          "Line them up on the table with a small colored bead on each side.",
          "Measure: the word must fit along the clip.",
          "An adult puts a line of strong glue on the clip, then you place the beads one by one.",
          "Let it dry for half an hour before clipping it in your hair."
        ],
        "securite": "An adult applies the strong glue."
      },
      "promptImage": "a gold hair clip decorated with white letter beads and pastel beads, lying on a jewelry dish, letters not readable",
      "promptsEtapes": [
        "hands picking white letter beads from a small bowl, letters not readable",
        "hands lining up letter beads with pastel beads on each side",
        "hands holding a blank gold hair clip next to the bead row to measure",
        "adult hands applying glue on the clip while child hands place a bead",
        "the finished bead hair clip drying on a sheet of paper, a hand nearby"
      ],
      "imagesEtapes": [
        "assets/creations/barrette-prenom/etape-1.webp",
        "assets/creations/barrette-prenom/etape-2.webp",
        "assets/creations/barrette-prenom/etape-3.webp",
        "assets/creations/barrette-prenom/etape-4.webp",
        "assets/creations/barrette-prenom/etape-5.webp"
      ]
    },
    {
      "id": "boite-a-bazar",
      "image": "assets/creations/boite-a-bazar/resultat.webp",
      "titre": "Boîte à bazar décorée",
      "type": "Déco",
      "duree": 50,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "boîte à chaussures",
        "papier",
        "colle",
        "peinture acrylique",
        "pinceau",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une boîte à chaussures transformée en jolie boîte pour tout ranger.",
      "etapes": [
        "Récupère une boîte à chaussures avec son couvercle et retire les étiquettes.",
        "Peins la boîte d’une couleur unie et laisse sécher.",
        "Découpe des formes dans du papier à motifs : bandes, triangles, fleurs.",
        "Colle les formes sur la boîte et le couvercle pour faire un décor.",
        "Range tes petits trésors dedans et pose-la sur une étagère."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Decorated junk box",
        "description": "A shoebox turned into a pretty box to store everything.",
        "etapes": [
          "Find a shoebox with its lid and peel off the labels.",
          "Paint the box a plain color and let it dry.",
          "Cut shapes from patterned paper: strips, triangles, flowers.",
          "Glue the shapes onto the box and the lid to make a design.",
          "Put your little treasures inside and set it on a shelf."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "a sage-green painted shoebox decorated with patterned paper triangles and flowers, lid on, on a bedroom shelf",
      "promptsEtapes": [
        "hands peeling a label off a plain shoebox",
        "hands painting the shoebox sage green with a brush",
        "hands cutting triangles and flowers from patterned paper",
        "hands gluing paper shapes onto the painted box lid",
        "hands placing small treasures into the finished decorated box"
      ],
      "imagesEtapes": [
        "assets/creations/boite-a-bazar/etape-1.webp",
        "assets/creations/boite-a-bazar/etape-2.webp",
        "assets/creations/boite-a-bazar/etape-3.webp",
        "assets/creations/boite-a-bazar/etape-4.webp",
        "assets/creations/boite-a-bazar/etape-5.webp"
      ]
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
    "2027-01-02": "carte-bonne-annee",
    "2027-01-03": "lettre-a-moi",
    "2027-01-04": "dessous-verre-fruits",
    "2027-01-05": "porte-cles-perles",
    "2027-01-06": "couronne-galette",
    "2027-01-07": "tangram-carton",
    "2027-01-08": "grue-origami",
    "2027-01-09": "attrape-reves",
    "2027-01-10": "pingouin-origami",
    "2027-01-11": "grenouille-sauteuse",
    "2027-01-12": "pinces-decorees",
    "2027-01-13": "rosaces-spirographe",
    "2027-01-14": "prenom-doodle",
    "2027-01-15": "clay",
    "2027-01-16": "lettres-bulles",
    "2027-01-17": "echarpe-doigts",
    "2027-01-18": "flower",
    "2027-01-19": "carte-gratter-noire",
    "2027-01-20": "box",
    "2027-01-21": "briques-maison",
    "2027-01-22": "briques-labyrinthe",
    "2027-01-23": "guirlande-fanions",
    "2027-01-24": "couronne-pommes-de-pin",
    "2027-01-25": "petite-maison-3d",
    "2027-01-26": "collier-pates",
    "2027-01-27": "catapulte-batonnets",
    "2027-01-28": "scoubidou",
    "2027-01-29": "kaleidoscope",
    "2027-01-30": "bracelet-tresse",
    "2027-01-31": "puzzle-dessin",
    "2027-02-01": "sept-familles",
    "2027-02-02": "flocons-papier",
    "2027-02-03": "porte-photo-coeur",
    "2027-02-04": "coeurs-perles",
    "2027-02-05": "porte-cle-coeur",
    "2027-02-06": "lanterne-chinoise",
    "2027-02-07": "couronne-plumes",
    "2027-02-08": "masque-venitien",
    "2027-02-09": "masque-animal",
    "2027-02-10": "guirlande-coeurs",
    "2027-02-11": "boite-coeur",
    "2027-02-12": "carte-coeur-accordeon",
    "2027-02-13": "bocal-mots-doux",
    "2027-02-14": "coeur-origami",
    "2027-02-15": "cocotte-papier",
    "2027-02-16": "memory-illustre",
    "2027-02-17": "carnet-cousu",
    "2027-02-18": "histoire-personnalisee",
    "2027-02-19": "mobile-nuages",
    "2027-02-20": "bd-4-cases",
    "2027-02-21": "montage-photo",
    "2027-02-22": "galets-peints",
    "2027-02-23": "trousse-plate-bouton",
    "2027-02-24": "bocal-lumineux",
    "2027-02-25": "barrette-prenom",
    "2027-02-26": "monstres-pompons",
    "2027-02-27": "boite-a-bazar",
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
