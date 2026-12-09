// La Fabrique du Jour — contenu éditorial (créations et calendrier).
// Ce fichier ne contient que des données : il peut être modifié sans toucher à index.html.
// Après une modification, changer l'identifiant CACHE dans sw.js pour que les téléphones reçoivent la mise à jour.
//
// Ajouter une création : copier un bloc de « creations », lui donner un « id » unique (lettres minuscules, chiffres, tirets)
// et remplir la partie « en » (anglais) avec autant d'étapes qu'en français.
// Champs : duree et attente en minutes; difficulte = "Très facile", "Facile" ou "Moyen"; cout = 0 (gratuit) ou 1 (petit achat);
// type = "Accessoire", "Modelage", "Papier", "Bijoux", "Déco", "Perles à repasser", "Origami", "Dessin", "Construction", "Jeux", "Histoires et photos" ou "Couture"; occasions = "cadeau" et/ou "à deux";
//   Facultatif : "coloriage" ou "modele" = chemin d'un PDF à imprimer rangé dans assets/creations/<id>/ (bouton de téléchargement sur la fiche;
//   dessins dans outils/coloriages/dessins.js, PDF créés par node outils/creer-coloriages.js).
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
    },
    {
      "id": "moulin-a-vent",
      "image": "assets/creations/moulin-a-vent/resultat.webp",
      "titre": "Moulin à vent en papier",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "règle",
        "crayon",
        "ciseaux",
        "paille",
        "attache parisienne",
        "pâte à modeler"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un moulin coloré qui tourne quand on souffle dessus.",
      "etapes": [
        "Découpe un carré de papier décoré de 15 cm de côté.",
        "Trace les deux diagonales au crayon, puis coupe chaque diagonale depuis le coin jusqu’à 2 cm du centre.",
        "Ramène une pointe sur deux vers le centre sans plier, comme une fleur qui tourne.",
        "Pose le centre sur une boule de pâte à modeler et perce avec l’attache parisienne, puis traverse le haut de la paille.",
        "Ouvre les pattes de l’attache derrière la paille, sans serrer, et souffle pour le faire tourner."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Perce le papier en appuyant sur la pâte à modeler, jamais sur ta main.",
      "en": {
        "titre": "Paper pinwheel",
        "description": "A colorful pinwheel that spins when you blow on it.",
        "etapes": [
          "Cut a 15 cm square of patterned paper.",
          "Draw both diagonals in pencil, then cut along each one from the corner to 2 cm from the center.",
          "Bring every other point to the center without creasing, like a spinning flower.",
          "Rest the center on a ball of modeling clay, push the split pin through, then through the top of the straw.",
          "Open the pin’s legs behind the straw, not too tight, and blow to make it spin."
        ],
        "securite": "Use round-tip scissors. Push through the paper over the modeling clay, never over your hand."
      },
      "promptImage": "the same pastel paper pinwheel on a paper straw standing in a small pot by a sunny window",
      "promptsEtapes": [
        "hands cutting a square of pastel patterned paper with round-tip scissors",
        "hands cutting along pencil diagonals of the square toward the center, stopping before the middle",
        "hands bringing four alternate points to the center of the square without creasing",
        "hands pushing a split pin through the gathered center and the top of a paper straw, a ball of modeling clay underneath",
        "the finished pinwheel held up on its straw, blades slightly blurred as it spins"
      ],
      "imagesEtapes": [
        "assets/creations/moulin-a-vent/etape-1.webp",
        "assets/creations/moulin-a-vent/etape-2.webp",
        "assets/creations/moulin-a-vent/etape-3.webp",
        "assets/creations/moulin-a-vent/etape-4.webp",
        "assets/creations/moulin-a-vent/etape-5.webp"
      ]
    },
    {
      "id": "marelle-craie",
      "image": "assets/creations/marelle-craie/resultat.webp",
      "titre": "Marelle créative à la craie",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "craies de trottoir",
        "caillou"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une marelle à ton thème : fleurs, planètes ou animaux.",
      "etapes": [
        "Choisis un endroit plat dehors, autorisé par un adulte, loin des voitures.",
        "Dessine dix cases à la craie : une, une, deux, une, deux, une, puis un grand ciel en arc de cercle.",
        "Décore chaque case avec ton thème : une fleur, une planète, une empreinte de patte…",
        "Ajoute des petits défis dans certaines cases : sauter sur un pied, tourner sur soi, applaudir.",
        "Lance un caillou et joue avec quelqu’un, en sautant les cases dans l’ordre."
      ],
      "securite": "Joue seulement dans un endroit sans voitures, avec l’accord d’un adulte.",
      "en": {
        "titre": "Creative chalk hopscotch",
        "description": "A hopscotch in your own theme: flowers, planets or animals.",
        "etapes": [
          "Pick a flat spot outside that an adult has approved, away from cars.",
          "Draw ten boxes in chalk: one, one, two, one, two, one, then a big rounded sky at the top.",
          "Decorate each box in your theme: a flower, a planet, a paw print…",
          "Add little challenges in some boxes: hop on one foot, spin around, clap your hands.",
          "Throw a pebble and play with someone, hopping through the boxes in order."
        ],
        "securite": "Only play where there are no cars, with an adult’s okay."
      },
      "promptImage": "the same colorful chalk hopscotch with flower and planet drawings on a sunny garden path, a small pebble on one box",
      "promptsEtapes": [
        "a hand holding a stick of pastel sidewalk chalk above an empty flat paved garden path",
        "hands drawing the outline of hopscotch boxes in white chalk on the path",
        "hands decorating hopscotch boxes with chalk flowers and planets in pastel colors",
        "hands adding small chalk symbols like a foot and a spiral inside some boxes",
        "a hand tossing a small pebble onto the finished decorated hopscotch"
      ],
      "imagesEtapes": [
        "assets/creations/marelle-craie/etape-1.webp",
        "assets/creations/marelle-craie/etape-2.webp",
        "assets/creations/marelle-craie/etape-3.webp",
        "assets/creations/marelle-craie/etape-4.webp",
        "assets/creations/marelle-craie/etape-5.webp"
      ]
    },
    {
      "id": "couronne-fleurs",
      "image": "assets/creations/couronne-fleurs/resultat.webp",
      "titre": "Couronne de fleurs en papier de soie",
      "type": "Accessoire",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier de soie",
        "cure-pipes",
        "ciseaux",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une couronne légère à porter pour fêter le printemps.",
      "etapes": [
        "Torsade deux cure-pipes verts ensemble et forme un cercle à la taille de ta tête.",
        "Découpe des carrés de papier de soie d’environ 10 cm, quatre par fleur.",
        "Empile quatre carrés, plie-les en accordéon et serre le milieu avec un petit morceau de cure-pipe.",
        "Arrondis les bouts aux ciseaux, puis sépare doucement chaque feuille vers le haut pour ouvrir la fleur.",
        "Fixe les fleurs sur la couronne avec les bouts de cure-pipes et noue deux rubans à l’arrière."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Replie les bouts de cure-pipes vers l’intérieur pour qu’ils ne piquent pas.",
      "en": {
        "titre": "Tissue paper flower crown",
        "description": "A light crown to wear to celebrate spring.",
        "etapes": [
          "Twist two green pipe cleaners together and shape a circle the size of your head.",
          "Cut tissue paper squares of about 10 cm, four per flower.",
          "Stack four squares, fold them like a fan and twist a small piece of pipe cleaner around the middle.",
          "Round off the ends with scissors, then gently pull each layer up to open the flower.",
          "Attach the flowers to the crown with the pipe cleaner ends and tie two ribbons at the back."
        ],
        "securite": "Use round-tip scissors. Fold the pipe cleaner ends inward so they don’t poke."
      },
      "promptImage": "the same tissue paper flower crown in pink, peach and lavender with ribbons, resting on a cushion by a window",
      "promptsEtapes": [
        "hands twisting two green pipe cleaners into a circle",
        "hands cutting squares from pastel tissue paper with round-tip scissors",
        "hands folding a stack of tissue paper squares like a fan and twisting a piece of pipe cleaner around the middle",
        "hands gently pulling up the layers of a tissue paper flower to open it",
        "hands attaching a tissue flower to the pipe cleaner crown, several flowers already in place"
      ],
      "imagesEtapes": [
        "assets/creations/couronne-fleurs/etape-1.webp",
        "assets/creations/couronne-fleurs/etape-2.webp",
        "assets/creations/couronne-fleurs/etape-3.webp",
        "assets/creations/couronne-fleurs/etape-4.webp",
        "assets/creations/couronne-fleurs/etape-5.webp"
      ]
    },
    {
      "id": "hotel-insectes",
      "image": "assets/creations/hotel-insectes/resultat.webp",
      "titre": "Hôtel à insectes en boîte de conserve",
      "type": "Déco",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "boîte de conserve",
        "ruban adhésif",
        "tiges creuses",
        "pommes de pin",
        "carton",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit abri pour les abeilles solitaires et les coccinelles du jardin.",
      "etapes": [
        "Demande à un adulte de vérifier le bord de la boîte vide et de le recouvrir de ruban adhésif.",
        "Coupe des tiges creuses (bambou, paille de jardin) un peu moins longues que la boîte.",
        "Roule une bande de carton ondulé et glisse-la au fond pour faire de petits couloirs.",
        "Remplis le reste en serrant bien les tiges et quelques petites pommes de pin.",
        "Noue une ficelle autour de la boîte et suspends-la dehors, à l’abri de la pluie, tournée vers le soleil."
      ],
      "securite": "Un adulte vérifie le bord de la boîte : il peut couper. Coupe les tiges avec un sécateur pour enfant ou demande de l’aide.",
      "en": {
        "titre": "Tin can bug hotel",
        "description": "A little shelter for solitary bees and ladybugs in the garden.",
        "etapes": [
          "Ask an adult to check the rim of the empty can and cover it with tape.",
          "Cut hollow stems (bamboo, garden straw) a little shorter than the can.",
          "Roll a strip of corrugated cardboard and slide it to the back to make little tunnels.",
          "Fill the rest by packing the stems tightly with a few small pine cones.",
          "Tie string around the can and hang it outside, sheltered from rain, facing the sun."
        ],
        "securite": "An adult checks the rim of the can: it can be sharp. Cut the stems with child-safe garden snips or ask for help."
      },
      "promptImage": "the same tin can bug hotel full of hollow stems and pine cones hanging from a garden fence in spring sunshine",
      "promptsEtapes": [
        "an adult’s hands covering the rim of an empty clean tin can with washi tape",
        "child hands holding a bundle of hollow bamboo stems cut to the length of the can",
        "hands sliding a roll of corrugated cardboard into the back of the can",
        "hands packing hollow stems and small pine cones tightly into the can",
        "hands tying a string around the filled can to hang it"
      ],
      "imagesEtapes": [
        "assets/creations/hotel-insectes/etape-1.webp",
        "assets/creations/hotel-insectes/etape-2.webp",
        "assets/creations/hotel-insectes/etape-3.webp",
        "assets/creations/hotel-insectes/etape-4.webp",
        "assets/creations/hotel-insectes/etape-5.webp"
      ]
    },
    {
      "id": "bombes-graines",
      "image": "assets/creations/bombes-graines/resultat.webp",
      "titre": "Bombes à graines fleuries",
      "type": "Déco",
      "duree": 25,
      "attente": 1440,
      "difficulte": "Très facile",
      "materiel": [
        "terreau",
        "argile en poudre",
        "graines",
        "eau",
        "saladier"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des boules de terre et de graines à lancer dans un coin de jardin.",
      "etapes": [
        "Mélange dans un saladier deux poignées de terreau et une poignée d’argile en poudre.",
        "Ajoute une cuillère de graines de fleurs des champs et mélange bien.",
        "Verse un peu d’eau, petit à petit, jusqu’à obtenir une pâte qui se tient.",
        "Roule des boules de la taille d’une noix entre tes mains.",
        "Laisse-les sécher un jour, puis lance-les dans un coin de terre au printemps."
      ],
      "securite": "Lave-toi les mains après avoir touché la terre. Choisis des graines de fleurs locales, sans plantes envahissantes.",
      "en": {
        "titre": "Wildflower seed bombs",
        "description": "Balls of soil and seeds to throw into a patch of garden.",
        "etapes": [
          "In a bowl, mix two handfuls of potting soil and one handful of clay powder.",
          "Add a spoonful of wildflower seeds and mix well.",
          "Pour in a little water, bit by bit, until the mixture holds together.",
          "Roll walnut-sized balls between your hands.",
          "Let them dry for a day, then throw them onto a patch of soil in spring."
        ],
        "securite": "Wash your hands after touching soil. Choose local wildflower seeds, not invasive plants."
      },
      "promptImage": "the same round seed bombs drying on a tray beside a small kraft paper bag ready to give, on a garden table",
      "promptsEtapes": [
        "hands mixing potting soil and clay powder in a ceramic bowl",
        "hands sprinkling tiny wildflower seeds into the soil mixture",
        "a small cup pouring a little water into the bowl while a hand mixes",
        "hands rolling a walnut-sized ball of soil",
        "a row of seed bombs drying on a tray and a hand placing the last one"
      ],
      "imagesEtapes": [
        "assets/creations/bombes-graines/etape-1.webp",
        "assets/creations/bombes-graines/etape-2.webp",
        "assets/creations/bombes-graines/etape-3.webp",
        "assets/creations/bombes-graines/etape-4.webp",
        "assets/creations/bombes-graines/etape-5.webp"
      ]
    },
    {
      "id": "semis-rouleaux",
      "image": "assets/creations/semis-rouleaux/resultat.webp",
      "titre": "Semis en rouleaux de carton",
      "type": "Déco",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "rouleau en carton",
        "ciseaux",
        "terreau",
        "graines",
        "eau",
        "plateau"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des petits pots qui se plantent avec la graine, sans plastique.",
      "etapes": [
        "Coupe un rouleau en carton en deux pour faire deux petits pots.",
        "Fais quatre entailles de 2 cm à un bout et replie les rabats pour fermer le fond.",
        "Pose les pots debout sur un plateau et remplis-les de terreau.",
        "Enfonce une ou deux graines avec ton doigt, puis recouvre de terre.",
        "Arrose doucement et place le plateau près d’une fenêtre; plante le pot entier quand la pousse est grande."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Lave-toi les mains après avoir touché la terre.",
      "en": {
        "titre": "Cardboard tube seed starters",
        "description": "Little pots you plant along with the seedling, no plastic.",
        "etapes": [
          "Cut a cardboard tube in half to make two small pots.",
          "Make four 2 cm slits at one end and fold the flaps in to close the bottom.",
          "Stand the pots on a tray and fill them with potting soil.",
          "Push one or two seeds in with your finger, then cover them with soil.",
          "Water gently and put the tray by a window; plant the whole pot when the sprout is big."
        ],
        "securite": "Use round-tip scissors. Wash your hands after touching soil."
      },
      "promptImage": "the same cardboard tube pots on a tray with small green sprouts, on a sunny windowsill",
      "promptsEtapes": [
        "hands cutting a cardboard tube in half with round-tip scissors",
        "hands folding the slit flaps of a cardboard tube to close its bottom",
        "hands filling cardboard tube pots with potting soil on a tray",
        "a finger pressing a seed into the soil of a tube pot",
        "a small watering can gently watering the row of tube pots"
      ],
      "imagesEtapes": [
        "assets/creations/semis-rouleaux/etape-1.webp",
        "assets/creations/semis-rouleaux/etape-2.webp",
        "assets/creations/semis-rouleaux/etape-3.webp",
        "assets/creations/semis-rouleaux/etape-4.webp",
        "assets/creations/semis-rouleaux/etape-5.webp"
      ]
    },
    {
      "id": "fleurs-martelees",
      "image": "assets/creations/fleurs-martelees/resultat.webp",
      "titre": "Fleurs martelées sur tissu",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "fleurs fraîches",
        "tissu en coton",
        "essuie-tout",
        "maillet",
        "planche à découper"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Les vraies couleurs des pétales imprimées sur un tissu, au marteau.",
      "etapes": [
        "Cueille des fleurs et des feuilles plates avec un adulte, plutôt aux couleurs vives.",
        "Pose le tissu sur une planche à découper et dispose fleurs et feuilles dessus.",
        "Recouvre avec une feuille d’essuie-tout pour protéger.",
        "Tapote fermement avec le maillet sur chaque fleur, jusqu’à voir la couleur traverser le papier.",
        "Retire le papier et les pétales écrasés : ton tableau de fleurs est imprimé."
      ],
      "securite": "Tiens le maillet à deux mains et garde tes doigts loin de la zone tapée. Un adulte reste à côté.",
      "en": {
        "titre": "Hammered flower print",
        "description": "The real colors of petals printed onto fabric with a mallet.",
        "etapes": [
          "Pick flat flowers and leaves with an adult, ideally in bright colors.",
          "Lay the fabric on a cutting board and arrange the flowers and leaves on it.",
          "Cover with a sheet of paper towel to protect it.",
          "Tap firmly with the mallet on each flower until you see the color come through the paper.",
          "Peel off the paper and the squashed petals: your flower picture is printed."
        ],
        "securite": "Hold the mallet with both hands and keep your fingers away from where you tap. An adult stays nearby."
      },
      "promptImage": "the same white cotton fabric with colorful hammered flower and leaf prints, framed in an embroidery hoop on a wall",
      "promptsEtapes": [
        "hands holding a few freshly picked bright flowers and leaves above the table",
        "hands arranging flowers and leaves on white cotton fabric laid on a wooden board",
        "hands laying a sheet of paper towel over the flowers",
        "child hands holding a wooden mallet and tapping on the paper towel, colors showing through",
        "hands peeling back the paper towel to reveal the colorful flower prints on the fabric"
      ],
      "imagesEtapes": [
        "assets/creations/fleurs-martelees/etape-1.webp",
        "assets/creations/fleurs-martelees/etape-2.webp",
        "assets/creations/fleurs-martelees/etape-3.webp",
        "assets/creations/fleurs-martelees/etape-4.webp",
        "assets/creations/fleurs-martelees/etape-5.webp"
      ]
    },
    {
      "id": "panier-paques",
      "image": "assets/creations/panier-paques/resultat.webp",
      "titre": "Panier de Pâques en assiette",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "assiette en carton",
        "gouache",
        "pinceau",
        "ciseaux",
        "agrafeuse",
        "papier"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un panier pour la chasse aux œufs, fait d’une simple assiette.",
      "etapes": [
        "Peins le dos d’une assiette en carton d’une couleur douce et laisse sécher.",
        "Découpe huit fentes depuis le bord jusqu’au cercle du fond de l’assiette.",
        "Relève les côtés et fais chevaucher chaque rabat sur le suivant pour former un bol.",
        "Agrafe chaque rabat en place, avec l’aide d’un adulte si besoin.",
        "Ajoute une anse en bande de papier agrafée des deux côtés, puis décore de petites fleurs."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Garde tes doigts loin de la sortie de l’agrafe.",
      "en": {
        "titre": "Paper plate Easter basket",
        "description": "A basket for the egg hunt, made from a simple plate.",
        "etapes": [
          "Paint the back of a paper plate in a soft color and let it dry.",
          "Cut eight slits from the edge to the circle at the bottom of the plate.",
          "Fold up the sides and overlap each flap onto the next to form a bowl.",
          "Staple each flap in place, with an adult’s help if needed.",
          "Add a handle made of a paper strip stapled on both sides, then decorate with little flowers."
        ],
        "securite": "Use round-tip scissors. Keep your fingers away from where the staple comes out."
      },
      "promptImage": "the same pastel paper plate basket with a paper handle holding a few colorful eggs on a spring table",
      "promptsEtapes": [
        "hands painting the back of a paper plate in soft lavender with a brush",
        "hands cutting slits from the rim toward the center of the painted plate",
        "hands folding up and overlapping the flaps of the plate into a bowl shape",
        "hands stapling the overlapping flaps of the paper bowl with a small stapler",
        "hands stapling a paper strip handle onto the basket"
      ],
      "imagesEtapes": [
        "assets/creations/panier-paques/etape-1.webp",
        "assets/creations/panier-paques/etape-2.webp",
        "assets/creations/panier-paques/etape-3.webp",
        "assets/creations/panier-paques/etape-4.webp",
        "assets/creations/panier-paques/etape-5.webp"
      ]
    },
    {
      "id": "lapin-rouleau",
      "image": "assets/creations/lapin-rouleau/resultat.webp",
      "titre": "Lapin en rouleau de carton",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "rouleau en carton",
        "papier",
        "ciseaux",
        "colle",
        "feutres",
        "pompons"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un lapin aux grandes oreilles qui peut cacher une petite surprise.",
      "etapes": [
        "Recouvre un rouleau en carton de papier blanc ou pastel avec de la colle.",
        "Découpe deux grandes oreilles dans du papier, avec un intérieur rose plus petit.",
        "Colle les oreilles à l’intérieur du haut du rouleau.",
        "Dessine les yeux, le nez et les moustaches au feutre.",
        "Colle un pompon à l’arrière pour la queue et cache une surprise à l’intérieur."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Cardboard tube bunny",
        "description": "A big-eared bunny that can hide a little surprise.",
        "etapes": [
          "Cover a cardboard tube with white or pastel paper using glue.",
          "Cut two big ears from paper, with a smaller pink inner part.",
          "Glue the ears inside the top of the tube.",
          "Draw the eyes, nose and whiskers with markers.",
          "Glue a pompom on the back for the tail and hide a surprise inside."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same white cardboard tube bunny with pink ears and a pompom tail standing among small eggs on a table",
      "promptsEtapes": [
        "hands wrapping a cardboard tube in white paper with glue",
        "hands cutting bunny ears from white paper with round-tip scissors",
        "hands gluing the paper ears inside the top of the covered tube",
        "hands drawing a nose and whiskers on the tube bunny with a marker",
        "hands gluing a white pompom tail on the back of the bunny"
      ],
      "imagesEtapes": [
        "assets/creations/lapin-rouleau/etape-1.webp",
        "assets/creations/lapin-rouleau/etape-2.webp",
        "assets/creations/lapin-rouleau/etape-3.webp",
        "assets/creations/lapin-rouleau/etape-4.webp",
        "assets/creations/lapin-rouleau/etape-5.webp"
      ]
    },
    {
      "id": "oeufs-decores",
      "image": "assets/creations/oeufs-decores/resultat.webp",
      "titre": "Œufs vidés décorés",
      "type": "Déco",
      "duree": 40,
      "attente": 30,
      "difficulte": "Moyen",
      "materiel": [
        "œufs",
        "aiguille",
        "bol",
        "peinture acrylique",
        "pinceau",
        "ruban"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "De vrais œufs, vidés par un adulte, peints de motifs printaniers.",
      "etapes": [
        "Un adulte perce un petit trou en haut et en bas de l’œuf et le vide en soufflant au-dessus d’un bol.",
        "Rince l’œuf à l’eau, puis laisse-le sécher sur un coquetier.",
        "Peins une couleur de fond douce et laisse sécher.",
        "Ajoute des motifs avec un pinceau fin : points, fleurs, rayures.",
        "Glisse un ruban noué par les trous pour le suspendre à une branche."
      ],
      "securite": "L’adulte manipule l’aiguille. Lave-toi les mains après avoir touché l’œuf cru. Tiens l’œuf délicatement : il est fragile.",
      "en": {
        "titre": "Decorated blown eggs",
        "description": "Real eggs, emptied by an adult, painted with spring patterns.",
        "etapes": [
          "An adult pokes a small hole at the top and bottom of the egg and blows it out over a bowl.",
          "Rinse the egg with water, then let it dry in an egg cup.",
          "Paint a soft base color and let it dry.",
          "Add patterns with a fine brush: dots, flowers, stripes.",
          "Thread a knotted ribbon through the holes to hang it from a branch."
        ],
        "securite": "The adult handles the needle. Wash your hands after touching raw egg. Hold the egg gently: it’s fragile."
      },
      "promptImage": "the same painted blown eggs with dots and flowers hanging by ribbons from a branch in a vase",
      "promptsEtapes": [
        "an adult’s hands blowing out a pierced white egg over a glass bowl",
        "child hands rinsing an empty eggshell under water and setting it in an egg cup",
        "hands painting a pastel base color on the eggshell held in an egg cup",
        "hands painting small dots and flowers on the egg with a fine brush",
        "hands threading a ribbon through the decorated egg"
      ],
      "imagesEtapes": [
        "assets/creations/oeufs-decores/etape-1.webp",
        "assets/creations/oeufs-decores/etape-2.webp",
        "assets/creations/oeufs-decores/etape-3.webp",
        "assets/creations/oeufs-decores/etape-4.webp",
        "assets/creations/oeufs-decores/etape-5.webp"
      ]
    },
    {
      "id": "poule-assiette",
      "image": "assets/creations/poule-assiette/resultat.webp",
      "titre": "Poule en assiette en carton",
      "type": "Papier",
      "duree": 25,
      "attente": 20,
      "difficulte": "Très facile",
      "materiel": [
        "assiette en carton",
        "gouache",
        "pinceau",
        "plumes",
        "papier",
        "colle",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une poule rigolote pour décorer la table de Pâques.",
      "etapes": [
        "Plie une assiette en carton en deux et peins le dessus en blanc ou en jaune.",
        "Laisse sécher, puis découpe dans du papier rouge une crête et un petit barbillon.",
        "Découpe un bec orange en triangle.",
        "Colle crête, bec et barbillon sur un côté, et dessine l’œil.",
        "Colle quelques plumes à l’arrière pour la queue et pose ta poule debout."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Paper plate hen",
        "description": "A funny hen to decorate the Easter table.",
        "etapes": [
          "Fold a paper plate in half and paint the top white or yellow.",
          "Let it dry, then cut a comb and a small wattle from red paper.",
          "Cut an orange triangle for the beak.",
          "Glue the comb, beak and wattle on one side and draw the eye.",
          "Glue a few feathers on the back for the tail and stand your hen up."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same folded paper plate hen with red comb and feather tail standing next to eggs on a spring table",
      "promptsEtapes": [
        "hands folding a paper plate in half",
        "hands painting the folded plate soft yellow",
        "hands cutting a red paper comb with round-tip scissors",
        "hands gluing the comb and an orange beak on the plate hen",
        "hands adding colorful feathers to the back of the hen"
      ],
      "imagesEtapes": [
        "assets/creations/poule-assiette/etape-1.webp",
        "assets/creations/poule-assiette/etape-2.webp",
        "assets/creations/poule-assiette/etape-3.webp",
        "assets/creations/poule-assiette/etape-4.webp",
        "assets/creations/poule-assiette/etape-5.webp"
      ]
    },
    {
      "id": "nid-papier",
      "image": "assets/creations/nid-papier/resultat.webp",
      "titre": "Nid en papier frisé",
      "type": "Papier",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "ciseaux",
        "crayon",
        "colle",
        "caissette en papier",
        "pompons"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit nid douillet avec ses œufs en pompons.",
      "etapes": [
        "Découpe une vingtaine de fines bandes dans du papier marron et beige.",
        "Enroule chaque bande autour d’un crayon pour la faire friser.",
        "Mets de la colle au fond et sur les bords d’une caissette en papier.",
        "Colle les bandes frisées tout autour pour cacher la caissette.",
        "Dépose trois pompons pastel au milieu, comme des œufs."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Curly paper nest",
        "description": "A cozy little nest with pompom eggs.",
        "etapes": [
          "Cut about twenty thin strips from brown and beige paper.",
          "Wrap each strip around a pencil to make it curl.",
          "Put glue on the bottom and sides of a paper cupcake case.",
          "Stick the curly strips all around to hide the cupcake case.",
          "Place three pastel pompoms in the middle, like eggs."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same curly brown paper nest with three pastel pompom eggs on a moss-green cloth",
      "promptsEtapes": [
        "hands cutting thin strips from brown paper with round-tip scissors",
        "hands wrapping a paper strip around a pencil to curl it",
        "hands spreading glue inside a paper cupcake case",
        "hands pressing curly paper strips around the cupcake case",
        "hands placing three pastel pompoms inside the paper nest"
      ],
      "imagesEtapes": [
        "assets/creations/nid-papier/etape-1.webp",
        "assets/creations/nid-papier/etape-2.webp",
        "assets/creations/nid-papier/etape-3.webp",
        "assets/creations/nid-papier/etape-4.webp",
        "assets/creations/nid-papier/etape-5.webp"
      ]
    },
    {
      "id": "lapin-origami",
      "image": "assets/creations/lapin-origami/resultat.webp",
      "titre": "Lapin en origami",
      "type": "Origami",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier origami",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une petite tête de lapin pliée, à poser ou à coller sur une carte.",
      "etapes": [
        "Plie un carré en deux en triangle, pointe vers le haut.",
        "Replie les deux coins du bas vers la pointe du haut pour faire un losange.",
        "Rabats ces deux pointes vers le bas en les écartant un peu : ce sont les oreilles.",
        "Retourne le pliage et replie la pointe du haut, puis les côtés, pour arrondir la tête.",
        "Retourne-le et dessine les yeux, le nez et les moustaches."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Origami bunny",
        "description": "A little folded bunny face to display or glue on a card.",
        "etapes": [
          "Fold a square in half into a triangle, point at the top.",
          "Fold both bottom corners up to the top point to make a diamond.",
          "Fold those two points down, spreading them a little: these are the ears.",
          "Turn it over and fold the top point down, then the sides, to round the head.",
          "Turn it back and draw the eyes, nose and whiskers."
        ],
        "securite": "No particular hazard."
      },
      "promptImage": "the same pink origami bunny face with drawn eyes standing on a table next to a small flower pot",
      "promptsEtapes": [
        "hands folding a pink origami square into a triangle",
        "hands folding the bottom corners up to form a diamond",
        "hands folding two points down to form bunny ears",
        "hands folding the top and sides back to round the bunny head",
        "hands drawing eyes and whiskers on the folded origami bunny"
      ],
      "imagesEtapes": [
        "assets/creations/lapin-origami/etape-1.webp",
        "assets/creations/lapin-origami/etape-2.webp",
        "assets/creations/lapin-origami/etape-3.webp",
        "assets/creations/lapin-origami/etape-4.webp",
        "assets/creations/lapin-origami/etape-5.webp"
      ]
    },
    {
      "id": "tulipe-origami",
      "image": "assets/creations/tulipe-origami/resultat.webp",
      "titre": "Tulipe en origami",
      "type": "Origami",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier origami",
        "colle",
        "carton"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une tulipe et sa tige en papier plié, pour un bouquet qui ne fane pas.",
      "etapes": [
        "Plie un carré rose en triangle, pointe vers le haut.",
        "Replie les coins gauche et droit vers le haut en biais : voici la fleur.",
        "Plie un carré vert en losange, puis rabats les côtés vers le centre plusieurs fois pour une tige fine.",
        "Plie la tige en deux dans la longueur et écarte une partie pour faire la feuille.",
        "Colle la fleur en haut de la tige, puis colle ta tulipe sur une carte ou un carton."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Origami tulip",
        "description": "A tulip and stem in folded paper, for a bouquet that never wilts.",
        "etapes": [
          "Fold a pink square into a triangle, point at the top.",
          "Fold the left and right corners up at an angle: that’s the flower.",
          "Fold a green square into a diamond, then fold the sides to the center several times for a thin stem.",
          "Fold the stem in half lengthwise and pull part of it out to make the leaf.",
          "Glue the flower on top of the stem, then glue your tulip onto a card or cardboard."
        ],
        "securite": "No particular hazard."
      },
      "promptImage": "the same three origami tulips in pink, peach and lavender with green stems glued on a cream card standing on a table",
      "promptsEtapes": [
        "hands folding a pink origami square into a triangle",
        "hands folding the corners of the triangle up into a tulip shape",
        "hands folding a green square into a thin stem",
        "hands folding the stem and pulling out a leaf",
        "hands gluing the tulip flower on top of the stem"
      ],
      "imagesEtapes": [
        "assets/creations/tulipe-origami/etape-1.webp",
        "assets/creations/tulipe-origami/etape-2.webp",
        "assets/creations/tulipe-origami/etape-3.webp",
        "assets/creations/tulipe-origami/etape-4.webp",
        "assets/creations/tulipe-origami/etape-5.webp"
      ]
    },
    {
      "id": "oeufs-pixel",
      "image": "assets/creations/oeufs-pixel/resultat.webp",
      "titre": "Œufs de Pâques en pixels",
      "type": "Perles à repasser",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "perles à repasser",
        "plaque à picots",
        "fer à repasser",
        "papier cuisson",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des œufs en perles à repasser, à suspendre ou à offrir.",
      "etapes": [
        "Dessine sur la plaque à picots le contour d’un œuf avec des perles blanches.",
        "Remplis l’œuf de rayures ou de zigzags de couleurs pastel.",
        "Laisse un picot vide en haut si tu veux le suspendre.",
        "Pose le papier cuisson dessus : un adulte repasse doucement jusqu’à ce que les perles fondent ensemble.",
        "Laisse refroidir, retire l’œuf de la plaque et passe un ruban dans le trou du haut."
      ],
      "securite": "Le repassage est fait par un adulte : le fer est très chaud.",
      "en": {
        "titre": "Pixel Easter eggs",
        "description": "Fuse bead eggs to hang up or give away.",
        "etapes": [
          "Make the outline of an egg on the pegboard with white beads.",
          "Fill the egg with stripes or zigzags in pastel colors.",
          "Leave an empty peg at the top if you want to hang it.",
          "Lay baking paper on top: an adult irons gently until the beads fuse together.",
          "Let it cool, take the egg off the pegboard and thread a ribbon through the top hole."
        ],
        "securite": "An adult does the ironing: the iron gets very hot."
      },
      "promptImage": "the same striped pastel fuse bead eggs hanging by ribbons from a small spring branch",
      "promptsEtapes": [
        "hands placing white fuse beads on a pegboard in an egg outline",
        "hands filling the egg shape with pastel bead stripes",
        "a finished bead egg on the pegboard with an empty peg at the top",
        "an adult’s hand ironing baking paper over the bead egg",
        "child hands threading a ribbon through the fused bead egg"
      ],
      "imagesEtapes": [
        "assets/creations/oeufs-pixel/etape-1.webp",
        "assets/creations/oeufs-pixel/etape-2.webp",
        "assets/creations/oeufs-pixel/etape-3.webp",
        "assets/creations/oeufs-pixel/etape-4.webp",
        "assets/creations/oeufs-pixel/etape-5.webp"
      ]
    },
    {
      "id": "coloriage-mandala",
      "image": "assets/creations/coloriage-mandala/resultat.webp",
      "titre": "Coloriage mandala",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "coloriage imprimé",
        "crayons de couleur",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un grand mandala à colorier à ton rythme, pour se poser.",
      "etapes": [
        "Touche « Télécharger le coloriage » et imprime la page.",
        "Choisis trois ou quatre couleurs qui vont bien ensemble.",
        "Commence par le centre et colorie chaque anneau avec la même couleur tout autour.",
        "Fais des alternances : un pétale sur deux, ou du clair au foncé vers l’extérieur.",
        "Termine par les petits ronds des coins et affiche ton mandala."
      ],
      "securite": "Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Mandala coloring page",
        "description": "A big mandala to color at your own pace, to unwind.",
        "etapes": [
          "Tap “Download the coloring page” and print it.",
          "Pick three or four colors that go well together.",
          "Start in the center and color each ring the same color all the way around.",
          "Alternate: every other petal, or light to dark toward the outside.",
          "Finish with the little circles in the corners and display your mandala."
        ],
        "securite": "Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same mandala coloring page fully colored in soft lavender, peach and sage tones, pinned on a wall above a desk",
      "promptsEtapes": [
        "a printer tray with the black and white mandala coloring page just printed, a hand picking it up",
        "hands choosing four colored pencils above the printed mandala page",
        "a hand coloring the small center petals of the mandala in lavender",
        "a hand coloring alternate outer petals in peach, half of the mandala colored",
        "hands holding up the fully colored mandala page"
      ],
      "imagesEtapes": [
        "assets/creations/coloriage-mandala/etape-1.webp",
        "assets/creations/coloriage-mandala/etape-2.webp",
        "assets/creations/coloriage-mandala/etape-3.webp",
        "assets/creations/coloriage-mandala/etape-4.webp",
        "assets/creations/coloriage-mandala/etape-5.webp"
      ],
      "coloriage": "assets/creations/coloriage-mandala/coloriage.pdf"
    },
    {
      "id": "coloriage-numeros",
      "image": "assets/creations/coloriage-numeros/resultat.webp",
      "titre": "Coloriage par numéros : montgolfières",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "coloriage imprimé",
        "crayons de couleur",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des montgolfières à colorier en suivant les numéros, avec tes couleurs.",
      "etapes": [
        "Touche « Télécharger le coloriage » et imprime la page.",
        "Choisis six couleurs et colorie les six ronds de la légende, en bas de la page.",
        "Par exemple : 1 bleu ciel, 2 jaune, 3 corail, 4 vert clair, 5 vert foncé, 6 marron.",
        "Colorie chaque zone avec la couleur de son numéro; les nuages restent blancs.",
        "Termine par le ciel, la plus grande zone, puis admire ton paysage."
      ],
      "securite": "Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Color by number: hot air balloons",
        "description": "Hot air balloons to color by number, with your own colors.",
        "etapes": [
          "Tap “Download the coloring page” and print it.",
          "Pick six colors and color the six circles in the key at the bottom of the page.",
          "For example: 1 sky blue, 2 yellow, 3 coral, 4 light green, 5 dark green, 6 brown.",
          "Color each area with the color of its number; the clouds stay white.",
          "Finish with the sky, the biggest area, then admire your landscape."
        ],
        "securite": "Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same hot air balloon color-by-number page fully colored, pinned on a cork board",
      "promptsEtapes": [
        "a hand picking up the printed black and white hot air balloon color-by-number page from a printer tray",
        "a hand coloring the six key circles at the bottom of the page in different colors",
        "a hand coloring the stripes of the big balloon in coral and yellow",
        "a hand coloring the hills in two greens, the balloon already colored",
        "hands holding the finished colorful balloon page"
      ],
      "imagesEtapes": [
        "assets/creations/coloriage-numeros/etape-1.webp",
        "assets/creations/coloriage-numeros/etape-2.webp",
        "assets/creations/coloriage-numeros/etape-3.webp",
        "assets/creations/coloriage-numeros/etape-4.webp",
        "assets/creations/coloriage-numeros/etape-5.webp"
      ],
      "coloriage": "assets/creations/coloriage-numeros/coloriage.pdf"
    },
    {
      "id": "coloriage-printemps",
      "image": "assets/creations/coloriage-printemps/resultat.webp",
      "titre": "Coloriage du jardin de printemps",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "coloriage imprimé",
        "crayons de couleur",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un jardin plein de fleurs, de papillons et un nichoir à colorier.",
      "etapes": [
        "Touche « Télécharger le coloriage » et imprime la page.",
        "Commence par les grandes zones : le nichoir, le soleil, le cerf-volant.",
        "Colorie les fleurs en variant les couleurs, puis les tiges et les feuilles en vert.",
        "Invente des motifs sur les ailes des papillons : points, rayures, dégradés.",
        "Ajoute un ciel léger au crayon de couleur et signe ton dessin."
      ],
      "securite": "Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Spring garden coloring page",
        "description": "A garden full of flowers and butterflies, with a birdhouse to color.",
        "etapes": [
          "Tap “Download the coloring page” and print it.",
          "Start with the big areas: the birdhouse, the sun, the kite.",
          "Color the flowers in different colors, then the stems and leaves in green.",
          "Invent patterns on the butterfly wings: dots, stripes, shading.",
          "Add a light sky with colored pencil and sign your drawing."
        ],
        "securite": "Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same spring garden coloring page fully colored in fresh pastel colors, displayed on a small easel",
      "promptsEtapes": [
        "a hand picking up the printed black and white spring garden coloring page from a printer tray",
        "a hand coloring the birdhouse roof with a colored pencil",
        "a hand coloring tulips and daisies in pink and yellow",
        "a hand coloring butterfly wings with patterns in lavender",
        "hands holding the finished colored garden page"
      ],
      "imagesEtapes": [
        "assets/creations/coloriage-printemps/etape-1.webp",
        "assets/creations/coloriage-printemps/etape-2.webp",
        "assets/creations/coloriage-printemps/etape-3.webp",
        "assets/creations/coloriage-printemps/etape-4.webp",
        "assets/creations/coloriage-printemps/etape-5.webp"
      ],
      "coloriage": "assets/creations/coloriage-printemps/coloriage.pdf"
    },
    {
      "id": "journee-escape-game",
      "image": "assets/creations/journee-escape-game/resultat.webp",
      "titre": "Journée escape game : 3 épreuves",
      "type": "Jeux",
      "duree": 90,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "modèle imprimé",
        "ciseaux",
        "attache parisienne",
        "citron",
        "coton-tige",
        "sèche-cheveux",
        "boîte à chaussures",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Prépare trois épreuves enchaînées pour ta famille : chacune donne un chiffre du code du trésor.",
      "etapes": [
        "Télécharge le modèle et imprime-le. Cache une surprise dans une boîte, choisis un code à 3 chiffres et ferme la boîte (cadenas à code ou ruban noué avec la carte cadenas).",
        "Épreuve 1, message codé : découpe les deux roues, fixe-les avec l’attache parisienne, et code dans la grille le premier chiffre et la cachette de la carte 2; la grille ira avec la carte 1.",
        "Épreuve 2, encre invisible : écris au jus de citron avec un coton-tige, sur la carte 2, le deuxième chiffre et la cachette de la carte 3. Laisse sécher.",
        "Épreuve 3, puzzle : dessine le troisième chiffre en grand au dos de la carte 3, découpe-la en quatre morceaux et cache-les ensemble.",
        "Cache les cartes, donne la roue et la carte 1 aux joueurs, et regarde-les enchaîner les épreuves jusqu’au trésor. Un adulte chauffe la carte 2 au sèche-cheveux."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Le sèche-cheveux est utilisé par un adulte ou avec lui : pas de flamme ni de fer pour révéler l’encre.",
      "en": {
        "titre": "Escape game day: 3 challenges",
        "description": "Set up three linked challenges for your family: each one gives one digit of the treasure code.",
        "etapes": [
          "Download the template and print it. Hide a surprise in a box, pick a 3-digit code and close the box (a combination lock, or a ribbon tied with the lock card).",
          "Challenge 1, coded message: cut out both wheels, join them with the split pin, and write the first digit and the hiding place of card 2 in code in the grid; the grid goes with card 1.",
          "Challenge 2, invisible ink: with a cotton bud dipped in lemon juice, write the second digit and the hiding place of card 3 on card 2. Let it dry.",
          "Challenge 3, puzzle: draw the third digit large on the back of card 3, cut it into four pieces and hide them together.",
          "Hide the cards, give the wheel and card 1 to the players, and watch them work through the challenges to the treasure. An adult warms card 2 with a hair dryer."
        ],
        "securite": "Use round-tip scissors. The hair dryer is used by an adult or with one: no flame or iron to reveal the ink."
      },
      "promptImage": "the same shoebox treasure chest closed with a ribbon and a small combination lock, the paper cipher wheel and three numbered clue cards laid beside it on a table",
      "promptsEtapes": [
        "hands placing a small wrapped surprise into a shoebox, a printed sheet with two paper cipher wheels beside it",
        "hands joining two cut-out paper cipher wheels with a split pin, a card with coded letter boxes nearby",
        "a hand writing with a cotton bud dipped in lemon juice on a small white card, a halved lemon on a saucer",
        "hands cutting a card with a big hand-drawn digit into four puzzle pieces with round-tip scissors",
        "an adult’s hands warming a white card with a hair dryer as faint brown writing appears, child hands holding the cipher wheel"
      ],
      "imagesEtapes": [
        "assets/creations/journee-escape-game/etape-1.webp",
        "assets/creations/journee-escape-game/etape-2.webp",
        "assets/creations/journee-escape-game/etape-3.webp",
        "assets/creations/journee-escape-game/etape-4.webp",
        "assets/creations/journee-escape-game/etape-5.webp"
      ],
      "modele": "assets/creations/journee-escape-game/modele.pdf"
    },
    {
      "id": "marque-page-pixel",
      "image": "assets/creations/marque-page-pixel/resultat.webp",
      "titre": "Marque-page pixel",
      "type": "Perles à repasser",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "perles à repasser",
        "plaque à picots",
        "fer à repasser",
        "papier cuisson",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un marque-page en perles à repasser, avec un petit motif en pixels.",
      "etapes": [
        "Forme sur la plaque une bande de 5 perles de large et 25 de long.",
        "Dessine un motif simple en pixels : un cœur, un chat, une fraise.",
        "Remplis le reste avec une couleur douce et laisse un picot vide en haut.",
        "Pose le papier cuisson : un adulte repasse les deux faces pour que le marque-page soit solide.",
        "Laisse refroidir sous un livre pour qu’il reste bien plat, puis noue un ruban en haut."
      ],
      "securite": "Le repassage est fait par un adulte : le fer est très chaud.",
      "en": {
        "titre": "Pixel bookmark",
        "description": "A fuse bead bookmark with a little pixel pattern.",
        "etapes": [
          "On the pegboard, make a strip 5 beads wide and 25 long.",
          "Draw a simple pixel pattern: a heart, a cat, a strawberry.",
          "Fill the rest with a soft color and leave an empty peg at the top.",
          "Lay baking paper on top: an adult irons both sides so the bookmark is sturdy.",
          "Let it cool under a book so it stays flat, then tie a ribbon at the top."
        ],
        "securite": "An adult does the ironing: the iron gets very hot."
      },
      "promptImage": "the same lavender fuse bead bookmark with a pixel cat and ribbon tucked into an open book",
      "promptsEtapes": [
        "hands placing lavender fuse beads in a long narrow strip on a pegboard",
        "hands adding a small pixel cat pattern in the bead strip",
        "the full bead bookmark on the pegboard with an empty peg at the top",
        "an adult’s hand ironing baking paper over the bead bookmark",
        "hands tying a ribbon through the top of the bead bookmark"
      ],
      "imagesEtapes": [
        "assets/creations/marque-page-pixel/etape-1.webp",
        "assets/creations/marque-page-pixel/etape-2.webp",
        "assets/creations/marque-page-pixel/etape-3.webp",
        "assets/creations/marque-page-pixel/etape-4.webp",
        "assets/creations/marque-page-pixel/etape-5.webp"
      ]
    },
    {
      "id": "morpion-voyage",
      "image": "assets/creations/morpion-voyage/resultat.webp",
      "titre": "Morpion de voyage",
      "type": "Perles à repasser",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "perles à repasser",
        "plaque à picots",
        "fer à repasser",
        "papier cuisson",
        "sac en tissu"
      ],
      "cout": 0,
      "occasions": [
        "à deux",
        "cadeau"
      ],
      "description": "Une grille et dix pions en perles, à glisser dans une pochette pour jouer partout.",
      "etapes": [
        "Fais une grille de morpion sur la plaque : un carré avec deux lignes dans chaque sens.",
        "Fais cinq pions croix d’une couleur, puis cinq pions ronds d’une autre.",
        "Vérifie que chaque pion tient dans une case de la grille.",
        "Un adulte repasse la grille et les pions sous le papier cuisson.",
        "Range le tout dans une petite pochette en tissu et défie quelqu’un."
      ],
      "securite": "Le repassage est fait par un adulte : le fer est très chaud.",
      "en": {
        "titre": "Travel tic-tac-toe",
        "description": "A grid and ten bead pieces to slip into a pouch and play anywhere.",
        "etapes": [
          "Make a tic-tac-toe grid on the pegboard: a square with two lines each way.",
          "Make five X pieces in one color, then five O pieces in another.",
          "Check that each piece fits inside a square of the grid.",
          "An adult irons the grid and pieces under baking paper.",
          "Put everything in a small fabric pouch and challenge someone."
        ],
        "securite": "An adult does the ironing: the iron gets very hot."
      },
      "promptImage": "the same fuse bead tic-tac-toe grid with peach X and sage O pieces mid-game next to a small fabric pouch",
      "promptsEtapes": [
        "hands placing beads in a tic-tac-toe grid on a square pegboard",
        "hands making small X pieces in peach beads on a pegboard",
        "hands checking a bead O piece fits inside a square of the grid",
        "an adult’s hand ironing the bead pieces under baking paper",
        "hands putting the bead game pieces into a small fabric pouch"
      ],
      "imagesEtapes": [
        "assets/creations/morpion-voyage/etape-1.webp",
        "assets/creations/morpion-voyage/etape-2.webp",
        "assets/creations/morpion-voyage/etape-3.webp",
        "assets/creations/morpion-voyage/etape-4.webp",
        "assets/creations/morpion-voyage/etape-5.webp"
      ]
    },
    {
      "id": "fleurs-quilling",
      "image": "assets/creations/fleurs-quilling/resultat.webp",
      "titre": "Fleurs en quilling",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "papier",
        "règle",
        "ciseaux",
        "cure-dent",
        "colle",
        "carton"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "De délicates fleurs en bandes de papier enroulées.",
      "etapes": [
        "Découpe des bandes de papier de 1 cm de large et d’environ 20 cm de long.",
        "Enroule une bande serrée autour d’un cure-dent, puis laisse-la se desserrer un peu.",
        "Colle le bout et pince un côté pour former une goutte : c’est un pétale.",
        "Fais cinq ou six pétales et colle-les en rond sur un carton, avec un rouleau serré au centre.",
        "Ajoute une tige et des feuilles en bandes vertes pliées."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Quilled paper flowers",
        "description": "Delicate flowers made of coiled paper strips.",
        "etapes": [
          "Cut paper strips 1 cm wide and about 20 cm long.",
          "Roll a strip tightly around a toothpick, then let it loosen a little.",
          "Glue the end and pinch one side to form a teardrop: that’s a petal.",
          "Make five or six petals and glue them in a circle on card, with a tight coil in the center.",
          "Add a stem and leaves from folded green strips."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same quilled paper flowers in pink and lavender glued on a cream card standing on a desk",
      "promptsEtapes": [
        "hands cutting long thin strips of pastel paper along a ruler",
        "hands rolling a paper strip tightly around a toothpick",
        "hands pinching a loose paper coil into a teardrop petal",
        "hands gluing teardrop petals in a circle on a cream card",
        "hands adding a green paper stem and leaves to the quilled flower"
      ],
      "imagesEtapes": [
        "assets/creations/fleurs-quilling/etape-1.webp",
        "assets/creations/fleurs-quilling/etape-2.webp",
        "assets/creations/fleurs-quilling/etape-3.webp",
        "assets/creations/fleurs-quilling/etape-4.webp",
        "assets/creations/fleurs-quilling/etape-5.webp"
      ]
    },
    {
      "id": "papier-marbre",
      "image": "assets/creations/papier-marbre/resultat.webp",
      "titre": "Papier marbré à la mousse à raser",
      "type": "Papier",
      "duree": 25,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "mousse à raser",
        "colorant alimentaire",
        "plat",
        "cure-dent",
        "papier",
        "règle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des tourbillons de couleur uniques, imprimés sur du papier.",
      "etapes": [
        "Étale une couche de mousse à raser dans un plat, sur 2 cm d’épaisseur.",
        "Dépose quelques gouttes de colorant alimentaire de deux ou trois couleurs.",
        "Dessine des tourbillons avec un cure-dent, sans trop mélanger.",
        "Pose une feuille de papier à plat sur la mousse, appuie doucement, puis soulève-la.",
        "Racle la mousse avec une règle : les marbrures apparaissent. Laisse sécher."
      ],
      "securite": "Garde la mousse loin des yeux et de la bouche. Protège la table et tes vêtements.",
      "en": {
        "titre": "Shaving foam marbled paper",
        "description": "Unique swirls of color printed onto paper.",
        "etapes": [
          "Spread a layer of shaving foam in a dish, about 2 cm thick.",
          "Drop a few dots of food coloring in two or three colors.",
          "Draw swirls with a toothpick, without mixing too much.",
          "Lay a sheet of paper flat on the foam, press gently, then lift it.",
          "Scrape the foam off with a ruler: the marbling appears. Let it dry."
        ],
        "securite": "Keep the foam away from your eyes and mouth. Protect the table and your clothes."
      },
      "promptImage": "the same marbled papers with pink, blue and lavender swirls drying side by side on the table",
      "promptsEtapes": [
        "hands spreading white shaving foam in a shallow baking dish",
        "a hand dropping food coloring dots onto the foam",
        "a hand drawing swirls through the colored foam with a toothpick",
        "hands laying a sheet of paper on the swirled foam",
        "hands scraping foam off the paper with a ruler, revealing marbled colors"
      ],
      "imagesEtapes": [
        "assets/creations/papier-marbre/etape-1.webp",
        "assets/creations/papier-marbre/etape-2.webp",
        "assets/creations/papier-marbre/etape-3.webp",
        "assets/creations/papier-marbre/etape-4.webp",
        "assets/creations/papier-marbre/etape-5.webp"
      ]
    },
    {
      "id": "carte-a-secouer",
      "image": "assets/creations/carte-a-secouer/resultat.webp",
      "titre": "Carte à secouer",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
        "ciseaux",
        "plastique transparent",
        "carton",
        "colle",
        "paillettes",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une carte avec une fenêtre où les confettis dansent quand on la secoue.",
      "etapes": [
        "Plie un bristol en deux et découpe une fenêtre en forme de cœur ou de rond sur le devant.",
        "Colle un morceau de plastique transparent derrière la fenêtre.",
        "Colle des petites bandes de carton tout autour de la fenêtre, à l’intérieur, pour faire un cadre épais.",
        "Verse des paillettes et des confettis dans le cadre, puis ferme avec un carré de bristol collé.",
        "Décore le devant et écris ton message à l’intérieur."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Ne mets pas de paillettes près des yeux.",
      "en": {
        "titre": "Shaker card",
        "description": "A card with a window where confetti dances when you shake it.",
        "etapes": [
          "Fold card stock in half and cut a heart- or circle-shaped window in the front.",
          "Glue a piece of clear plastic behind the window.",
          "Glue small cardboard strips all around the window on the inside to make a thick frame.",
          "Pour glitter and confetti into the frame, then close it with a glued square of card stock.",
          "Decorate the front and write your message inside."
        ],
        "securite": "Use round-tip scissors. Keep glitter away from your eyes."
      },
      "promptImage": "the same cream shaker card with a heart window full of pastel confetti standing on a table",
      "promptsEtapes": [
        "hands cutting a heart-shaped window in the front of a folded cream card",
        "hands gluing clear plastic behind the heart window",
        "hands gluing thin cardboard strips around the window on the inside",
        "hands pouring pastel confetti into the cardboard frame",
        "hands decorating the front of the finished shaker card with a marker"
      ],
      "imagesEtapes": [
        "assets/creations/carte-a-secouer/etape-1.webp",
        "assets/creations/carte-a-secouer/etape-2.webp",
        "assets/creations/carte-a-secouer/etape-3.webp",
        "assets/creations/carte-a-secouer/etape-4.webp",
        "assets/creations/carte-a-secouer/etape-5.webp"
      ]
    },
    {
      "id": "dessin-symetrique",
      "image": "assets/creations/dessin-symetrique/resultat.webp",
      "titre": "Dessin symétrique",
      "type": "Dessin",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "crayon",
        "gomme",
        "règle",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Complète la moitié d’un papillon, d’un masque ou d’un visage comme dans un miroir.",
      "etapes": [
        "Plie une feuille en deux et trace la ligne du milieu à la règle.",
        "Dessine la moitié d’un papillon, d’un masque ou d’une maison d’un seul côté.",
        "Complète l’autre moitié en copiant chaque forme à la même distance de la ligne.",
        "Vérifie avec un petit miroir posé sur la ligne, et gomme ce qui ne va pas.",
        "Colorie les deux côtés avec les mêmes couleurs."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Symmetry drawing",
        "description": "Complete half a butterfly, mask or face as if in a mirror.",
        "etapes": [
          "Fold a sheet in half and draw the middle line with a ruler.",
          "Draw half a butterfly, mask or house on one side only.",
          "Complete the other half by copying each shape at the same distance from the line.",
          "Check with a small mirror placed on the line, and erase what doesn’t match.",
          "Color both sides with the same colors."
        ],
        "securite": "No particular hazard."
      },
      "promptImage": "the same symmetrical butterfly drawing colored in pastels on a desk next to a small mirror",
      "promptsEtapes": [
        "hands drawing a straight middle line on a folded sheet with a ruler",
        "a hand drawing half of a butterfly on one side of the line",
        "a hand drawing the matching second half of the butterfly",
        "a small mirror standing on the middle line of the drawing, a hand holding it",
        "a hand coloring both wings of the butterfly in matching colors"
      ],
      "imagesEtapes": [
        "assets/creations/dessin-symetrique/etape-1.webp",
        "assets/creations/dessin-symetrique/etape-2.webp",
        "assets/creations/dessin-symetrique/etape-3.webp",
        "assets/creations/dessin-symetrique/etape-4.webp",
        "assets/creations/dessin-symetrique/etape-5.webp"
      ]
    },
    {
      "id": "animal-geometrique",
      "image": "assets/creations/animal-geometrique/resultat.webp",
      "titre": "Animal géométrique",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "crayon",
        "règle",
        "gomme",
        "crayons de couleur"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un portrait d’animal fait uniquement de triangles, comme une mosaïque.",
      "etapes": [
        "Dessine au crayon la silhouette simple d’un animal : renard, chat ou ours.",
        "Place des points sur le contour et à l’intérieur, plus serrés sur les yeux et le museau.",
        "Relie les points à la règle pour former uniquement des triangles.",
        "Colorie chaque triangle avec une nuance différente de la même famille de couleurs.",
        "Repasse les lignes ou laisse-les fines, et efface les traits de crayon en trop."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Geometric animal",
        "description": "An animal portrait made only of triangles, like a mosaic.",
        "etapes": [
          "Draw the simple outline of an animal in pencil: a fox, cat or bear.",
          "Place dots on the outline and inside, closer together around the eyes and snout.",
          "Join the dots with a ruler to make only triangles.",
          "Color each triangle with a different shade from the same color family.",
          "Go over the lines or leave them fine, and erase extra pencil marks."
        ],
        "securite": "No particular hazard."
      },
      "promptImage": "the same low-poly geometric fox drawing in shades of orange and cream on a desk with colored pencils",
      "promptsEtapes": [
        "a hand drawing the simple outline of a fox head in pencil",
        "a hand placing dots along and inside the fox outline",
        "a hand joining dots with a ruler into triangles",
        "a hand coloring triangles in shades of orange with colored pencils",
        "a hand erasing extra pencil lines around the finished geometric fox"
      ],
      "imagesEtapes": [
        "assets/creations/animal-geometrique/etape-1.webp",
        "assets/creations/animal-geometrique/etape-2.webp",
        "assets/creations/animal-geometrique/etape-3.webp",
        "assets/creations/animal-geometrique/etape-4.webp",
        "assets/creations/animal-geometrique/etape-5.webp"
      ]
    },
    {
      "id": "galaxie-eponge",
      "image": "assets/creations/galaxie-eponge/resultat.webp",
      "titre": "Galaxie à l’éponge",
      "type": "Dessin",
      "duree": 25,
      "attente": 20,
      "difficulte": "Très facile",
      "materiel": [
        "papier noir",
        "gouache",
        "éponge",
        "brosse à dents",
        "pinceau"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une galaxie tourbillonnante tamponnée à l’éponge, pleine d’étoiles.",
      "etapes": [
        "Verse un peu de gouache violette, rose et bleue dans une assiette.",
        "Tamponne l’éponge en spirale au milieu du papier noir, couleur par couleur.",
        "Mélange légèrement les couleurs là où elles se touchent.",
        "Trempe une vieille brosse à dents dans du blanc et fais glisser ton pouce sur les poils pour projeter des étoiles.",
        "Ajoute quelques grosses étoiles au pinceau fin et laisse sécher."
      ],
      "securite": "Projette la peinture vers la feuille, loin de ton visage. Porte un vieux tee-shirt.",
      "en": {
        "titre": "Sponge galaxy",
        "description": "A swirling galaxy sponged onto paper, full of stars.",
        "etapes": [
          "Pour a little purple, pink and blue paint onto a plate.",
          "Dab the sponge in a spiral in the middle of the black paper, one color at a time.",
          "Blend the colors slightly where they meet.",
          "Dip an old toothbrush in white paint and run your thumb over the bristles to flick stars.",
          "Add a few big stars with a fine brush and let it dry."
        ],
        "securite": "Flick the paint toward the paper, away from your face. Wear an old T-shirt."
      },
      "promptImage": "the same purple and pink sponge-painted galaxy with white stars on black paper pinned on a wall",
      "promptsEtapes": [
        "hands pouring purple, pink and blue paint onto a plate",
        "a hand dabbing a sponge in a spiral on black paper",
        "a hand blending sponge-painted colors on the black paper",
        "a thumb flicking white paint from an old toothbrush onto the galaxy",
        "a hand adding big stars with a fine brush on the galaxy painting"
      ],
      "imagesEtapes": [
        "assets/creations/galaxie-eponge/etape-1.webp",
        "assets/creations/galaxie-eponge/etape-2.webp",
        "assets/creations/galaxie-eponge/etape-3.webp",
        "assets/creations/galaxie-eponge/etape-4.webp",
        "assets/creations/galaxie-eponge/etape-5.webp"
      ]
    },
    {
      "id": "briques-canard",
      "image": "assets/creations/briques-canard/resultat.webp",
      "titre": "Briques : petit canard",
      "type": "Construction",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "briques de construction"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un canard tout simple en quelques briques de base.",
      "etapes": [
        "Prends deux briques jaunes 2×4 et pose-les l’une sur l’autre en décalant un peu pour le corps.",
        "Ajoute une brique 2×2 jaune en haut à l’avant pour le cou.",
        "Pose une brique 2×2 jaune pour la tête, un peu en avant.",
        "Ajoute une petite brique orange devant la tête pour le bec.",
        "Mets deux petites briques sur les côtés pour les ailes et pose ton canard sur une brique bleue comme sur l’eau."
      ],
      "securite": "Garde les petites briques loin des petits frères et sœurs.",
      "en": {
        "titre": "Bricks: little duck",
        "description": "A simple duck made of a few basic bricks.",
        "etapes": [
          "Take two yellow 2×4 bricks and stack them slightly offset for the body.",
          "Add a yellow 2×2 brick at the top front for the neck.",
          "Put a yellow 2×2 brick on top for the head, a little forward.",
          "Add a small orange brick on the front of the head for the beak.",
          "Put two small bricks on the sides for wings and set your duck on a blue brick as if on water."
        ],
        "securite": "Keep small bricks away from little brothers and sisters."
      },
      "promptImage": "the same small yellow brick duck with orange beak standing on blue bricks on a desk",
      "promptsEtapes": [
        "hands stacking two yellow plain building bricks slightly offset",
        "hands adding a small yellow brick for the neck",
        "hands adding a yellow brick head",
        "hands clicking a small orange brick on as a beak",
        "hands adding small wing bricks to the brick duck"
      ],
      "imagesEtapes": [
        "assets/creations/briques-canard/etape-1.webp",
        "assets/creations/briques-canard/etape-2.webp",
        "assets/creations/briques-canard/etape-3.webp",
        "assets/creations/briques-canard/etape-4.webp",
        "assets/creations/briques-canard/etape-5.webp"
      ]
    },
    {
      "id": "voiture-ballon",
      "image": "assets/creations/voiture-ballon/resultat.webp",
      "titre": "Voiture à ballon",
      "type": "Construction",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "carton",
        "bouchons",
        "paille",
        "brochettes en bois",
        "ballon de baudruche",
        "ruban adhésif",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une petite voiture qui avance toute seule grâce à l’air d’un ballon.",
      "etapes": [
        "Découpe un rectangle de carton de 10 × 15 cm pour le châssis.",
        "Un adulte perce le centre de quatre bouchons; enfile-les deux par deux sur deux brochettes, les pointes coupées.",
        "Scotche deux morceaux de paille sous le châssis et glisse les essieux dedans pour que les roues tournent.",
        "Fixe un ballon au bout d’une paille avec du ruban adhésif bien serré, et scotche la paille sur le dessus.",
        "Gonfle le ballon par la paille, pince-la, pose la voiture au sol et lâche !"
      ],
      "securite": "L’adulte perce les bouchons et coupe les pointes des brochettes. Ne gonfle pas le ballon trop fort.",
      "en": {
        "titre": "Balloon-powered car",
        "description": "A little car that moves by itself with the air from a balloon.",
        "etapes": [
          "Cut a 10 × 15 cm cardboard rectangle for the chassis.",
          "An adult pokes a hole in the center of four bottle caps; thread them in pairs onto two skewers with the tips cut off.",
          "Tape two pieces of straw under the chassis and slide the axles in so the wheels turn.",
          "Attach a balloon to the end of a straw with tight tape, and tape the straw on top.",
          "Blow up the balloon through the straw, pinch it, put the car on the floor and let go!"
        ],
        "securite": "The adult pokes the caps and cuts the skewer tips. Don’t blow the balloon up too much."
      },
      "promptImage": "the same cardboard balloon car with bottle cap wheels and a pink balloon on a wooden floor",
      "promptsEtapes": [
        "hands cutting a cardboard rectangle with round-tip scissors",
        "hands threading bottle caps onto a wooden skewer axle with blunt cut ends",
        "hands taping straw pieces under the cardboard and sliding the axles in",
        "hands taping a balloon onto a straw on top of the car",
        "a hand letting go of the car as the balloon deflates, the car rolling on the floor"
      ],
      "imagesEtapes": [
        "assets/creations/voiture-ballon/etape-1.webp",
        "assets/creations/voiture-ballon/etape-2.webp",
        "assets/creations/voiture-ballon/etape-3.webp",
        "assets/creations/voiture-ballon/etape-4.webp",
        "assets/creations/voiture-ballon/etape-5.webp"
      ]
    },
    {
      "id": "toupie-carton",
      "image": "assets/creations/toupie-carton/resultat.webp",
      "titre": "Toupie en carton",
      "type": "Jeux",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "carton",
        "verre",
        "crayon",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une toupie dont les couleurs se mélangent en tournant.",
      "etapes": [
        "Trace un rond sur du carton en faisant le tour d’un verre, et découpe-le.",
        "Partage le rond en six parts au crayon, comme un gâteau.",
        "Colorie chaque part d’une couleur différente, ou fais des spirales.",
        "Fais un petit trou au centre avec la pointe d’un crayon, posé sur de la pâte à modeler.",
        "Enfonce un crayon court dans le trou, pointe en bas, et fais tourner : les couleurs se mélangent."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Perce le carton au-dessus de la pâte à modeler, jamais au-dessus de ta main.",
      "en": {
        "titre": "Cardboard spinning top",
        "description": "A spinning top whose colors blend as it spins.",
        "etapes": [
          "Draw a circle on cardboard around a glass and cut it out.",
          "Divide the circle into six parts in pencil, like a cake.",
          "Color each part a different color, or draw spirals.",
          "Make a small hole in the center with a pencil point, over modeling clay.",
          "Push a short pencil into the hole, point down, and spin: the colors blend."
        ],
        "securite": "Use round-tip scissors. Make the hole over modeling clay, never over your hand."
      },
      "promptImage": "the same colorful cardboard spinning top on a short pencil spinning on a table, colors blurred",
      "promptsEtapes": [
        "hands tracing around a glass on cardboard with a pencil",
        "hands dividing the cardboard circle into six parts with a ruler",
        "a hand coloring the parts of the disc in rainbow pastel colors",
        "a hand making a small hole in the center of the disc with a pencil, modeling clay underneath",
        "hands pushing a short pencil through the disc to make a top"
      ],
      "imagesEtapes": [
        "assets/creations/toupie-carton/etape-1.webp",
        "assets/creations/toupie-carton/etape-2.webp",
        "assets/creations/toupie-carton/etape-3.webp",
        "assets/creations/toupie-carton/etape-4.webp",
        "assets/creations/toupie-carton/etape-5.webp"
      ]
    },
    {
      "id": "peche-aimants",
      "image": "assets/creations/peche-aimants/resultat.webp",
      "titre": "Pêche aux aimants",
      "type": "Jeux",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "ciseaux",
        "feutres",
        "trombones",
        "aimants",
        "ficelle",
        "bâton"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des poissons en carton à pêcher avec une canne aimantée.",
      "etapes": [
        "Dessine six à dix poissons sur du carton et découpe-les.",
        "Colorie-les et écris des points au dos : 1, 2 ou 5.",
        "Glisse un trombone sur le nez de chaque poisson.",
        "Noue une ficelle au bout d’un bâton et attache un aimant à l’autre bout.",
        "Étale les poissons dans une boîte ou sur un tapis bleu et pêche à tour de rôle."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Les aimants restent loin des petits enfants et des écrans.",
      "en": {
        "titre": "Magnetic fishing game",
        "description": "Cardboard fish to catch with a magnetic rod.",
        "etapes": [
          "Draw six to ten fish on cardboard and cut them out.",
          "Color them and write points on the back: 1, 2 or 5.",
          "Slide a paper clip onto the nose of each fish.",
          "Tie string to the end of a stick and attach a magnet to the other end.",
          "Spread the fish in a box or on a blue rug and take turns fishing."
        ],
        "securite": "Use round-tip scissors. Keep magnets away from small children and screens."
      },
      "promptImage": "the same colorful cardboard fish with paper clips spread on a blue cloth with a stick fishing rod and magnet",
      "promptsEtapes": [
        "hands cutting fish shapes out of cardboard with round-tip scissors",
        "hands coloring the cardboard fish with markers",
        "hands sliding a paper clip onto the nose of a cardboard fish",
        "hands tying a magnet to a string on a wooden stick",
        "a magnet on a string lifting a cardboard fish by its paper clip"
      ],
      "imagesEtapes": [
        "assets/creations/peche-aimants/etape-1.webp",
        "assets/creations/peche-aimants/etape-2.webp",
        "assets/creations/peche-aimants/etape-3.webp",
        "assets/creations/peche-aimants/etape-4.webp",
        "assets/creations/peche-aimants/etape-5.webp"
      ]
    },
    {
      "id": "carnet-gratitude",
      "image": "assets/creations/carnet-gratitude/resultat.webp",
      "titre": "Carnet de gratitude",
      "type": "Histoires et photos",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "agrafeuse",
        "feutres",
        "gommettes",
        "ruban"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit carnet pour noter chaque jour trois choses qui t’ont fait du bien.",
      "etapes": [
        "Plie cinq feuilles en deux et glisse-les les unes dans les autres.",
        "Agrafe deux fois le long du pli, avec l’aide d’un adulte si besoin.",
        "Décore la couverture avec ton prénom en lettres décorées et des gommettes.",
        "Sur chaque page, trace trois petites lignes et une case pour un dessin.",
        "Chaque soir, écris trois choses qui t’ont fait sourire et ferme le carnet avec un ruban."
      ],
      "securite": "Garde tes doigts loin de la sortie de l’agrafe.",
      "en": {
        "titre": "Gratitude journal",
        "description": "A little notebook to write down three things that made you feel good each day.",
        "etapes": [
          "Fold five sheets in half and nest them inside each other.",
          "Staple twice along the fold, with an adult’s help if needed.",
          "Decorate the cover with your name in fancy letters and stickers.",
          "On each page, draw three short lines and a box for a drawing.",
          "Every evening, write three things that made you smile and tie the notebook shut with a ribbon."
        ],
        "securite": "Keep your fingers away from where the staple comes out."
      },
      "promptImage": "the same small handmade gratitude notebook with a decorated cover and a ribbon on a bedside table",
      "promptsEtapes": [
        "hands folding sheets of paper in half and nesting them",
        "hands stapling the folded sheets along the spine",
        "hands decorating the notebook cover with stickers and abstract marker patterns",
        "hands drawing short lines and a small box on a notebook page",
        "hands tying a ribbon around the closed notebook"
      ],
      "imagesEtapes": [
        "assets/creations/carnet-gratitude/etape-1.webp",
        "assets/creations/carnet-gratitude/etape-2.webp",
        "assets/creations/carnet-gratitude/etape-3.webp",
        "assets/creations/carnet-gratitude/etape-4.webp",
        "assets/creations/carnet-gratitude/etape-5.webp"
      ]
    },
    {
      "id": "carte-monde-imaginaire",
      "image": "assets/creations/carte-monde-imaginaire/resultat.webp",
      "titre": "Carte d’un monde imaginaire",
      "type": "Histoires et photos",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "crayon",
        "gomme",
        "feutres",
        "crayons de couleur"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Invente une île ou un royaume, avec ses montagnes, ses forêts et ses secrets.",
      "etapes": [
        "Dessine au crayon le contour d’une île avec des baies et des caps.",
        "Ajoute des montagnes en petits triangles, des forêts en nuages de petits arbres, et une rivière.",
        "Place des lieux inventés : un village, un château, une grotte, un trésor.",
        "Donne un nom à chaque lieu et dessine une rose des vents dans un coin.",
        "Colorie la mer, la terre et les forêts, puis raconte un voyage sur ta carte."
      ],
      "securite": "Aucun danger particulier.",
      "en": {
        "titre": "Map of an imaginary world",
        "description": "Invent an island or kingdom, with its mountains, forests and secrets.",
        "etapes": [
          "Draw the outline of an island in pencil, with bays and capes.",
          "Add mountains as little triangles, forests as clusters of tiny trees, and a river.",
          "Place invented places: a village, a castle, a cave, a treasure.",
          "Name each place and draw a compass rose in a corner.",
          "Color the sea, land and forests, then tell a journey across your map."
        ],
        "securite": "No particular hazard."
      },
      "promptImage": "the same hand-drawn imaginary island map with mountains, forests and a compass rose, colored in soft tones, on a desk",
      "promptsEtapes": [
        "a hand drawing the outline of an island in pencil on paper",
        "a hand drawing small mountains and trees on the island map",
        "a hand drawing a tiny castle and a cave on the map",
        "a hand drawing a compass rose in the corner of the map, place names as abstract marks",
        "a hand coloring the sea around the island in light blue"
      ],
      "imagesEtapes": [
        "assets/creations/carte-monde-imaginaire/etape-1.webp",
        "assets/creations/carte-monde-imaginaire/etape-2.webp",
        "assets/creations/carte-monde-imaginaire/etape-3.webp",
        "assets/creations/carte-monde-imaginaire/etape-4.webp",
        "assets/creations/carte-monde-imaginaire/etape-5.webp"
      ]
    },
    {
      "id": "pele-mele-pinces",
      "image": "assets/creations/pele-mele-pinces/resultat.webp",
      "titre": "Pêle-mêle à pinces",
      "type": "Histoires et photos",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "ficelle",
        "pinces à linge",
        "photos imprimées",
        "feutres",
        "perforatrice",
        "ruban adhésif"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un cadre où accrocher tes photos et tes dessins préférés avec des pinces.",
      "etapes": [
        "Découpe un grand rectangle de carton et décore le bord avec des motifs au feutre.",
        "Perce deux trous de chaque côté avec la perforatrice, à trois hauteurs.",
        "Passe trois ficelles d’un côté à l’autre et fais un nœud derrière chaque trou.",
        "Décore des pinces à linge avec des feutres ou du ruban adhésif décoré.",
        "Accroche tes photos et dessins sur les ficelles, puis fixe une attache derrière pour le suspendre."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Clothespin photo board",
        "description": "A frame to hang your favorite photos and drawings with clothespins.",
        "etapes": [
          "Cut a large cardboard rectangle and decorate the edges with marker patterns.",
          "Punch two holes on each side with the hole punch, at three heights.",
          "Run three strings from side to side and tie a knot behind each hole.",
          "Decorate clothespins with markers or patterned tape.",
          "Hang your photos and drawings on the strings, then add a loop on the back to hang it up."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same cardboard photo board with three strings, pastel clothespins and photos hanging on a bedroom wall",
      "promptsEtapes": [
        "hands decorating the border of a cardboard rectangle with marker patterns",
        "hands punching holes along the sides of the cardboard with a hole punch",
        "hands threading string across the cardboard through the holes",
        "hands wrapping washi tape around wooden clothespins",
        "hands clipping printed photos onto the strings with decorated clothespins"
      ],
      "imagesEtapes": [
        "assets/creations/pele-mele-pinces/etape-1.webp",
        "assets/creations/pele-mele-pinces/etape-2.webp",
        "assets/creations/pele-mele-pinces/etape-3.webp",
        "assets/creations/pele-mele-pinces/etape-4.webp",
        "assets/creations/pele-mele-pinces/etape-5.webp"
      ]
    },
    {
      "id": "bracelet-macrame",
      "image": "assets/creations/bracelet-macrame/resultat.webp",
      "titre": "Bracelet macramé plat",
      "type": "Bijoux",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "fil de coton",
        "ruban adhésif",
        "perles",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un bracelet tressé au nœud plat, avec une perle au milieu.",
      "etapes": [
        "Coupe deux fils de 30 cm (le cœur) et un fil de 1 m, et noue-les ensemble par le milieu du grand fil.",
        "Scotche le nœud sur la table et place les deux fils du cœur au centre.",
        "Fais le nœud plat : le fil de gauche passe sur le cœur et sous le fil de droite, qui passe derrière le cœur et dans la boucle de gauche.",
        "Recommence en partant de la droite, puis alterne; glisse une perle sur le cœur au milieu du bracelet.",
        "Quand le bracelet fait le tour du poignet, fais un nœud, coupe les fils longs et noue le bracelet."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Flat macramé bracelet",
        "description": "A bracelet braided with the square knot, with a bead in the middle.",
        "etapes": [
          "Cut two 30 cm threads (the core) and one 1 m thread, and tie them together at the middle of the long thread.",
          "Tape the knot to the table and place the two core threads in the middle.",
          "Make the square knot: the left thread goes over the core and under the right thread, which goes behind the core and through the left loop.",
          "Repeat starting from the right, then alternate; slide a bead onto the core in the middle of the bracelet.",
          "When the bracelet goes around your wrist, tie a knot, trim the long threads and tie the bracelet on."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same lavender and peach flat macramé bracelet with a wooden bead lying on a small dish",
      "promptsEtapes": [
        "hands cutting cotton threads with round-tip scissors",
        "hands taping the knotted threads to the table",
        "hands making a square knot around the core threads",
        "hands sliding a wooden bead onto the core threads in the middle of the braid",
        "hands tying the finished macramé bracelet ends"
      ],
      "imagesEtapes": [
        "assets/creations/bracelet-macrame/etape-1.webp",
        "assets/creations/bracelet-macrame/etape-2.webp",
        "assets/creations/bracelet-macrame/etape-3.webp",
        "assets/creations/bracelet-macrame/etape-4.webp",
        "assets/creations/bracelet-macrame/etape-5.webp"
      ]
    },
    {
      "id": "bague-fil-perle",
      "image": "assets/creations/bague-fil-perle/resultat.webp",
      "titre": "Bague en fil et perle",
      "type": "Bijoux",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "fil de fer souple",
        "perles",
        "pince",
        "feutre épais"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une bague toute fine avec une perle, ajustée à ton doigt.",
      "etapes": [
        "Un adulte coupe 20 cm de fil de fer souple avec la pince.",
        "Enfile une perle jusqu’au milieu du fil.",
        "Enroule le fil deux fois autour d’un gros feutre, la perle sur le dessus.",
        "Enroule les deux bouts autour de la base de la perle pour la tenir.",
        "Un adulte coupe les bouts en trop et les replie bien à plat avec la pince."
      ],
      "securite": "L’adulte coupe le fil et replie les bouts pour qu’ils ne griffent pas.",
      "en": {
        "titre": "Wire and bead ring",
        "description": "A dainty ring with a bead, sized to your finger.",
        "etapes": [
          "An adult cuts 20 cm of soft craft wire with pliers.",
          "Thread a bead to the middle of the wire.",
          "Wrap the wire twice around a thick marker, with the bead on top.",
          "Wind both ends around the base of the bead to hold it.",
          "An adult trims the extra ends and presses them flat with the pliers."
        ],
        "securite": "The adult cuts the wire and folds the ends so they don’t scratch."
      },
      "promptImage": "the same thin wire ring with a pastel bead resting on a small ceramic dish",
      "promptsEtapes": [
        "an adult’s hands cutting soft craft wire with pliers",
        "child hands threading a pastel bead onto the middle of the wire",
        "hands wrapping the wire around a thick marker with the bead on top",
        "hands winding the wire ends around the base of the bead",
        "an adult’s hands pressing the wire ends flat with pliers"
      ],
      "imagesEtapes": [
        "assets/creations/bague-fil-perle/etape-1.webp",
        "assets/creations/bague-fil-perle/etape-2.webp",
        "assets/creations/bague-fil-perle/etape-3.webp",
        "assets/creations/bague-fil-perle/etape-4.webp",
        "assets/creations/bague-fil-perle/etape-5.webp"
      ]
    },
    {
      "id": "porte-monnaie-feutrine",
      "image": "assets/creations/porte-monnaie-feutrine/resultat.webp",
      "titre": "Porte-monnaie en feutrine",
      "type": "Couture",
      "duree": 45,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "feutrine",
        "aiguille à bout rond",
        "fil de coton",
        "bouton",
        "ciseaux",
        "crayon"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une petite pochette à rabat, cousue au point avant, avec un bouton.",
      "etapes": [
        "Découpe un rectangle de feutrine de 10 × 22 cm et arrondis un des petits côtés pour le rabat.",
        "Replie le bas sur 8 cm et maintiens avec des pinces.",
        "Couds les deux côtés au point avant, avec des petits points réguliers.",
        "Couds un bouton au milieu du devant.",
        "Fais une petite fente dans le rabat, juste à la taille du bouton, avec l’aide d’un adulte."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. L’aiguille a un bout rond; range-la dans sa boîte après usage.",
      "en": {
        "titre": "Felt coin purse",
        "description": "A little flap pouch sewn with running stitch, with a button.",
        "etapes": [
          "Cut a 10 × 22 cm felt rectangle and round off one short end for the flap.",
          "Fold the bottom up by 8 cm and hold it with clips.",
          "Sew both sides with running stitch, in small even stitches.",
          "Sew a button in the middle of the front.",
          "Make a small slit in the flap, just the size of the button, with an adult’s help."
        ],
        "securite": "Use round-tip scissors. The needle has a rounded tip; put it back in its box afterward."
      },
      "promptImage": "the same sage green felt coin purse with a peach button closed on a table beside a few coins",
      "promptsEtapes": [
        "hands cutting a felt rectangle with a rounded end with round-tip scissors",
        "hands folding the felt and holding it with small clips",
        "hands sewing the side of the felt pouch with running stitch and a blunt needle",
        "hands sewing a button on the front of the felt pouch",
        "hands buttoning the flap of the finished felt purse"
      ],
      "imagesEtapes": [
        "assets/creations/porte-monnaie-feutrine/etape-1.webp",
        "assets/creations/porte-monnaie-feutrine/etape-2.webp",
        "assets/creations/porte-monnaie-feutrine/etape-3.webp",
        "assets/creations/porte-monnaie-feutrine/etape-4.webp",
        "assets/creations/porte-monnaie-feutrine/etape-5.webp"
      ]
    },
    {
      "id": "succulentes-argile",
      "image": "assets/creations/succulentes-argile/resultat.webp",
      "titre": "Succulentes en argile",
      "type": "Modelage",
      "duree": 40,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "argile autodurcissante",
        "cure-dent",
        "pot en terre",
        "peinture acrylique",
        "pinceau"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Des plantes grasses qui n’ont jamais besoin d’eau, dans un mini pot.",
      "etapes": [
        "Remplis un petit pot en terre d’une boule d’argile tassée.",
        "Roule des petites gouttes d’argile et aplatis-les : ce sont les feuilles.",
        "Pose les feuilles en rosace en partant du centre, de plus en plus grandes vers l’extérieur.",
        "Fais une deuxième plante en petits boudins dressés, comme un cactus, et trace des lignes au cure-dent.",
        "Laisse sécher un jour, puis peins en verts tendres avec le bout des feuilles rosé."
      ],
      "securite": "Lave-toi les mains après le modelage et la peinture.",
      "en": {
        "titre": "Clay succulents",
        "description": "Succulents that never need watering, in a mini pot.",
        "etapes": [
          "Fill a small clay pot with a packed ball of clay.",
          "Roll little drops of clay and flatten them: these are the leaves.",
          "Arrange the leaves in a rosette from the center, getting bigger toward the outside.",
          "Make a second plant from small upright rolls, like a cactus, and draw lines with a toothpick.",
          "Let it dry for a day, then paint in soft greens with pink leaf tips."
        ],
        "securite": "Wash your hands after modeling and painting."
      },
      "promptImage": "the same painted clay succulents in a small terracotta pot on a sunny windowsill",
      "promptsEtapes": [
        "hands pressing a ball of white air-dry clay into a small terracotta pot",
        "hands rolling and flattening small drops of clay into leaves",
        "hands arranging clay leaves in a rosette in the pot",
        "hands marking lines on a small clay cactus with a toothpick",
        "hands painting the dried clay succulent in soft green with pink tips"
      ],
      "imagesEtapes": [
        "assets/creations/succulentes-argile/etape-1.webp",
        "assets/creations/succulentes-argile/etape-2.webp",
        "assets/creations/succulentes-argile/etape-3.webp",
        "assets/creations/succulentes-argile/etape-4.webp",
        "assets/creations/succulentes-argile/etape-5.webp"
      ]
    },
    {
      "id": "escargots-argile",
      "image": "assets/creations/escargots-argile/resultat.webp",
      "titre": "Escargots en argile",
      "type": "Modelage",
      "duree": 30,
      "attente": 1440,
      "difficulte": "Très facile",
      "materiel": [
        "argile autodurcissante",
        "cure-dent",
        "peinture acrylique",
        "pinceau"
      ],
      "cout": 1,
      "occasions": [],
      "description": "Des escargots à coquille spirale, à poser sur une étagère ou une plante.",
      "etapes": [
        "Roule un long boudin d’argile, plus épais à un bout.",
        "Enroule la partie fine sur elle-même pour faire la coquille en spirale.",
        "Replie le bout épais vers l’avant pour le corps et relève la tête.",
        "Ajoute deux petites antennes et trace les lignes de la coquille au cure-dent.",
        "Laisse sécher un jour, puis peins la coquille de couleurs douces."
      ],
      "securite": "Lave-toi les mains après le modelage et la peinture.",
      "en": {
        "titre": "Clay snails",
        "description": "Snails with spiral shells to sit on a shelf or a plant pot.",
        "etapes": [
          "Roll a long coil of clay, thicker at one end.",
          "Roll the thin part up on itself to make the spiral shell.",
          "Bend the thick end forward for the body and lift the head.",
          "Add two little antennae and draw the shell lines with a toothpick.",
          "Let it dry for a day, then paint the shell in soft colors."
        ],
        "securite": "Wash your hands after modeling and painting."
      },
      "promptImage": "the same painted clay snails with pastel spiral shells sitting on the rim of a plant pot",
      "promptsEtapes": [
        "hands rolling a long coil of white air-dry clay",
        "hands rolling the thin end of the coil into a spiral shell",
        "hands shaping the snail body and lifting its head",
        "hands adding small antennae with a toothpick",
        "hands painting the dried snail shell in lavender and peach"
      ],
      "imagesEtapes": [
        "assets/creations/escargots-argile/etape-1.webp",
        "assets/creations/escargots-argile/etape-2.webp",
        "assets/creations/escargots-argile/etape-3.webp",
        "assets/creations/escargots-argile/etape-4.webp",
        "assets/creations/escargots-argile/etape-5.webp"
      ]
    },
    {
      "id": "carte-bouquet-3d",
      "image": "assets/creations/carte-bouquet-3d/resultat.webp",
      "titre": "Carte bouquet en relief",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
        "papier",
        "ciseaux",
        "colle",
        "crayon",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une carte qui s’ouvre sur un bouquet de fleurs en relief, pour une personne qui compte.",
      "etapes": [
        "Plie un bristol en deux pour faire la carte.",
        "Au milieu du pli, fais deux entailles parallèles de 2 cm, écartées de 3 cm, puis pousse la languette vers l’intérieur : c’est le support du bouquet.",
        "Découpe cinq ou six fleurs et quelques feuilles dans du papier de couleur.",
        "Colle les fleurs et les feuilles sur une bande de papier, puis colle la bande sur l’avant de la languette.",
        "Écris un mot doux à l’intérieur et décore la couverture."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Pop-up bouquet card",
        "description": "A card that opens onto a pop-up bouquet of flowers, for someone special.",
        "etapes": [
          "Fold a sheet of card stock in half to make the card.",
          "In the middle of the fold, cut two parallel 2 cm slits, 3 cm apart, then push the tab inside: it holds the bouquet.",
          "Cut five or six flowers and a few leaves from colored paper.",
          "Glue the flowers and leaves onto a strip of paper, then glue the strip to the front of the tab.",
          "Write a kind message inside and decorate the cover."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same pastel greeting card standing half open on the table, a paper bouquet of pink, lavender and peach flowers popping up from the fold, next to a small vase",
      "promptsEtapes": [
        "hands folding a sheet of white card stock in half and pressing the crease",
        "hands cutting two short parallel slits in the middle of the fold with round-tip scissors, then pushing the small tab inside the card",
        "hands cutting paper flowers and leaves from pink, lavender, peach and sage paper",
        "hands gluing a strip of paper flowers onto the front of the pop-up tab inside the open card",
        "hands drawing small hearts and dots on the front of the closed card with a marker"
      ],
      "imagesEtapes": [
        "assets/creations/carte-bouquet-3d/etape-1.webp",
        "assets/creations/carte-bouquet-3d/etape-2.webp",
        "assets/creations/carte-bouquet-3d/etape-3.webp",
        "assets/creations/carte-bouquet-3d/etape-4.webp",
        "assets/creations/carte-bouquet-3d/etape-5.webp"
      ]
    },
    {
      "id": "empreinte-main-pate-sel",
      "image": "assets/creations/empreinte-main-pate-sel/resultat.webp",
      "titre": "Empreinte de main en pâte à sel",
      "type": "Modelage",
      "duree": 40,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "farine",
        "sel",
        "eau",
        "saladier",
        "rouleau à pâtisserie",
        "papier cuisson",
        "cure-dent",
        "gouache",
        "pinceau",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Ton empreinte de main dans un médaillon à offrir, avec un ruban pour l’accrocher.",
      "etapes": [
        "Mélange 2 verres de farine, 1 verre de sel et 1 verre d’eau tiède, puis pétris jusqu’à obtenir une pâte lisse.",
        "Étale la pâte sur du papier cuisson en un disque de 1 cm d’épaisseur, un peu plus grand que ta main.",
        "Pose ta main bien à plat, appuie doucement sur chaque doigt, puis retire-la sans glisser.",
        "Perce un trou en haut avec le cure-dent pour le ruban et ajoute de petits motifs autour.",
        "Un adulte la fait cuire au four à 100 °C pendant 2 à 3 heures; le lendemain, peins-la et passe le ruban."
      ],
      "securite": "La cuisson au four est faite par un adulte. Lave-toi les mains après la peinture.",
      "en": {
        "titre": "Salt dough handprint",
        "description": "Your handprint in a keepsake medallion to give, with a ribbon to hang it.",
        "etapes": [
          "Mix 2 glasses of flour, 1 glass of salt and 1 glass of warm water, then knead until the dough is smooth.",
          "Roll the dough out on baking paper into a 1 cm thick disc, a little bigger than your hand.",
          "Lay your hand flat, press gently on each finger, then lift it without sliding.",
          "Make a hole at the top with the toothpick for the ribbon and add little patterns around.",
          "An adult bakes it at 100 °C for 2 to 3 hours; the next day, paint it and thread the ribbon."
        ],
        "securite": "An adult does the oven baking. Wash your hands after painting."
      },
      "promptImage": "the same painted salt dough handprint medallion in soft pastel colors hanging from a ribbon on a wall hook",
      "promptsEtapes": [
        "hands kneading a ball of pale salt dough in a mixing bowl, flour and salt nearby",
        "hands rolling the dough into a thick disc on baking paper with a rolling pin",
        "a child's hand pressing flat into the dough disc, fingers spread",
        "a hand making a hole at the top of the handprint disc with a toothpick and drawing small dots around it",
        "hands painting the baked handprint medallion in lavender and peach, the ribbon ready beside it"
      ],
      "imagesEtapes": [
        "assets/creations/empreinte-main-pate-sel/etape-1.webp",
        "assets/creations/empreinte-main-pate-sel/etape-2.webp",
        "assets/creations/empreinte-main-pate-sel/etape-3.webp",
        "assets/creations/empreinte-main-pate-sel/etape-4.webp",
        "assets/creations/empreinte-main-pate-sel/etape-5.webp"
      ]
    },
    {
      "id": "carnet-bons-pour",
      "image": "assets/creations/carnet-bons-pour/resultat.webp",
      "titre": "Carnet de bons pour",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "modèle imprimé",
        "ciseaux",
        "feutres",
        "bristol",
        "agrafeuse"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des bons à offrir : un petit-déjeuner au lit, un câlin, une table mise sans qu’on le demande…",
      "etapes": [
        "Touche « Télécharger le modèle à imprimer » et imprime la page des huit bons.",
        "Sur les lignes de chaque bon, écris une promesse : « Bon pour un petit-déjeuner au lit », « Bon pour mettre la table »…",
        "Fais un petit dessin dans le rond pointillé, en lien avec la promesse, et colorie les motifs.",
        "Découpe les bons en suivant le pointillé extérieur.",
        "Découpe une couverture dans le bristol, empile les bons dessous et agrafe le côté gauche."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Gift coupon booklet",
        "description": "Coupons to give: breakfast in bed, a hug, setting the table without being asked…",
        "etapes": [
          "Tap “Download the printable template” and print the page of eight coupons.",
          "On the lines of each coupon, write a promise: “Good for one breakfast in bed”, “Good for setting the table”…",
          "Draw a little picture in the dotted circle that goes with the promise, and color the patterns.",
          "Cut out the coupons along the outer dotted line.",
          "Cut a cover from card stock, stack the coupons under it and staple the left side."
        ],
        "securite": "Use round-tip scissors. Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same small stapled coupon booklet with a pastel card cover, a few coupons fanned out showing colored hearts, stars, flowers and suns, tied with a ribbon",
      "promptsEtapes": [
        "a hand picking up the printed black and white sheet of eight dashed coupons from a printer tray",
        "a hand writing on the lines of one coupon with a fine marker, the writing shown as abstract unreadable marks",
        "a hand drawing a small picture in the dotted circle of a coupon and coloring the little heart in pink",
        "hands cutting out a coupon along its outer dashed line with round-tip scissors",
        "hands stapling the stack of coupons under a lavender card cover"
      ],
      "imagesEtapes": [
        "assets/creations/carnet-bons-pour/etape-1.webp",
        "assets/creations/carnet-bons-pour/etape-2.webp",
        "assets/creations/carnet-bons-pour/etape-3.webp",
        "assets/creations/carnet-bons-pour/etape-4.webp",
        "assets/creations/carnet-bons-pour/etape-5.webp"
      ],
      "modele": "assets/creations/carnet-bons-pour/modele.pdf"
    },
    {
      "id": "bouquet-tissu",
      "image": "assets/creations/bouquet-tissu/resultat.webp",
      "titre": "Bouquet de fleurs en tissu",
      "type": "Déco",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "tissu en coton",
        "ciseaux",
        "boutons",
        "colle",
        "cure-pipes",
        "pot en terre",
        "pâte à modeler"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des fleurs en tissu qui ne fanent jamais, piquées dans un petit pot.",
      "etapes": [
        "Découpe trois ronds de tissu de tailles différentes : 8, 6 et 4 cm.",
        "Fais de petites entailles tout autour de chaque rond pour dessiner des pétales.",
        "Empile les trois ronds, du plus grand au plus petit, et colle un bouton au centre.",
        "Enroule le bout d’un cure-pipe derrière la fleur et fixe-le avec un point de colle : c’est la tige.",
        "Fais quatre ou cinq fleurs et pique-les dans une boule de pâte à modeler au fond du pot."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Fabric flower bouquet",
        "description": "Fabric flowers that never wilt, standing in a little pot.",
        "etapes": [
          "Cut three fabric circles of different sizes: 8, 6 and 4 cm.",
          "Snip small cuts all around each circle to shape petals.",
          "Stack the three circles from biggest to smallest and glue a button in the center.",
          "Wrap the end of a pipe cleaner behind the flower and fix it with a dot of glue: that is the stem.",
          "Make four or five flowers and push them into a ball of modeling clay at the bottom of the pot."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same bouquet of five layered fabric flowers with button centers on green pipe cleaner stems, standing in a small terracotta pot by a window",
      "promptsEtapes": [
        "hands cutting three circles of different sizes from floral cotton fabric with round-tip scissors",
        "hands snipping small cuts around the edge of a fabric circle to make petals",
        "hands stacking three fabric circles and gluing a button in the center",
        "hands wrapping the end of a green pipe cleaner behind the fabric flower",
        "hands pushing the fabric flowers into modeling clay inside a small terracotta pot"
      ],
      "imagesEtapes": [
        "assets/creations/bouquet-tissu/etape-1.webp",
        "assets/creations/bouquet-tissu/etape-2.webp",
        "assets/creations/bouquet-tissu/etape-3.webp",
        "assets/creations/bouquet-tissu/etape-4.webp",
        "assets/creations/bouquet-tissu/etape-5.webp"
      ]
    },
    {
      "id": "porte-cles-cravate",
      "image": "assets/creations/porte-cles-cravate/resultat.webp",
      "titre": "Porte-clés cravate en feutrine",
      "type": "Accessoire",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "feutrine",
        "crayon",
        "ciseaux",
        "aiguille à bout rond",
        "fil de coton",
        "ruban",
        "anneau de porte-clé"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une petite cravate cousue main à accrocher aux clés, pour la fête des pères ou un anniversaire.",
      "etapes": [
        "Dessine une cravate de 8 cm de haut sur la feutrine, puis découpe-la deux fois.",
        "Découpe des rayures fines dans une autre couleur et un petit rectangle pour le nœud.",
        "Couds les rayures sur l’une des cravates avec quelques points.",
        "Pose les deux cravates l’une sur l’autre, glisse en haut un bout de ruban plié en boucle, et couds tout le tour à points avant.",
        "Enroule le nœud autour du haut, fixe-le d’un point, puis passe l’anneau dans la boucle de ruban."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Pique l’aiguille loin de tes doigts et range-la dans sa boîte après.",
      "en": {
        "titre": "Felt tie key ring",
        "description": "A little hand-sewn tie for a key ring, for Father’s Day or a birthday.",
        "etapes": [
          "Draw an 8 cm tall tie on the felt, then cut it out twice.",
          "Cut thin stripes from another color and a small rectangle for the knot.",
          "Sew the stripes onto one of the ties with a few stitches.",
          "Lay the two ties together, slip a folded loop of ribbon in at the top, and running-stitch all the way around.",
          "Wrap the knot around the top, fix it with a stitch, then thread the ring through the ribbon loop."
        ],
        "securite": "Use round-tip scissors. Point the needle away from your fingers and put it back in its box afterwards."
      },
      "promptImage": "the same small striped felt tie key ring with a metal ring and a set of keys, lying on the table",
      "promptsEtapes": [
        "hands cutting a small tie shape from navy felt with round-tip scissors, a pencil outline visible",
        "hands cutting thin peach felt stripes and a tiny rectangle",
        "hands sewing the felt stripes onto the navy tie with a blunt needle and cotton thread",
        "hands sewing around the edge of two stacked felt ties with a ribbon loop at the top",
        "hands threading a metal key ring through the ribbon loop of the finished tie"
      ],
      "imagesEtapes": [
        "assets/creations/porte-cles-cravate/etape-1.webp",
        "assets/creations/porte-cles-cravate/etape-2.webp",
        "assets/creations/porte-cles-cravate/etape-3.webp",
        "assets/creations/porte-cles-cravate/etape-4.webp",
        "assets/creations/porte-cles-cravate/etape-5.webp"
      ]
    },
    {
      "id": "trophee-papier-mache",
      "image": "assets/creations/trophee-papier-mache/resultat.webp",
      "titre": "Trophée en papier mâché",
      "type": "Déco",
      "duree": 60,
      "attente": 1440,
      "difficulte": "Moyen",
      "materiel": [
        "rouleau en carton",
        "carton",
        "papier journal",
        "ruban adhésif",
        "colle",
        "eau",
        "bol",
        "peinture acrylique",
        "pinceau"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un trophée maison pour célébrer la personne de ton choix : meilleur cuisinier, champion des blagues…",
      "etapes": [
        "Scotche un rouleau en carton debout sur un carré de carton : c’est le pied.",
        "Froisse du papier journal en boule, aplatis le dessus et scotche-la en haut du rouleau; ajoute deux anses en bandes de carton.",
        "Mélange autant de colle blanche que d’eau dans un bol, trempe des bandes de journal et recouvre tout le trophée de trois couches.",
        "Laisse sécher une nuit, debout, dans un endroit aéré.",
        "Peins le trophée en doré ou en couleur, puis décore le socle d’étoiles."
      ],
      "securite": "Protège la table avec du papier journal. Lave-toi les mains après la colle et la peinture.",
      "en": {
        "titre": "Papier-mâché trophy",
        "description": "A homemade trophy to celebrate whoever you choose: best cook, champion of jokes…",
        "etapes": [
          "Tape a cardboard tube upright onto a square of cardboard: that is the base.",
          "Scrunch newspaper into a ball, flatten the top and tape it to the top of the tube; add two handles made of cardboard strips.",
          "Mix equal amounts of white glue and water in a bowl, dip newspaper strips and cover the whole trophy with three layers.",
          "Let it dry overnight, standing up, somewhere airy.",
          "Paint the trophy gold or in colors, then decorate the base with stars."
        ],
        "securite": "Cover the table with newspaper. Wash your hands after the glue and paint."
      },
      "promptImage": "the same gold painted papier-mache trophy cup with two handles and a star-decorated base, standing on a shelf",
      "promptsEtapes": [
        "hands taping a cardboard tube upright onto a square piece of cardboard",
        "hands taping a flattened ball of scrunched newspaper on top of the tube and adding two cardboard strip handles",
        "hands laying glue-soaked newspaper strips over the trophy shape, a bowl of glue mixture beside it",
        "the newspaper-covered trophy drying on the table, a hand placing it near a window",
        "hands painting the dry trophy gold with a brush and adding small stars on the base"
      ],
      "imagesEtapes": [
        "assets/creations/trophee-papier-mache/etape-1.webp",
        "assets/creations/trophee-papier-mache/etape-2.webp",
        "assets/creations/trophee-papier-mache/etape-3.webp",
        "assets/creations/trophee-papier-mache/etape-4.webp",
        "assets/creations/trophee-papier-mache/etape-5.webp"
      ]
    },
    {
      "id": "marque-page-cravate",
      "image": "assets/creations/marque-page-cravate/resultat.webp",
      "titre": "Marque-page coin chemise et cravate",
      "type": "Papier",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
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
      "description": "Un marque-page qui se glisse sur le coin de la page, habillé d’un col et d’une cravate.",
      "etapes": [
        "Plie un carré de papier de 10 cm en triangle, la pointe vers le haut.",
        "Ramène les deux pointes du bas vers la pointe du haut : tu obtiens un petit carré.",
        "Rouvre ces deux pointes, plie la pointe du haut (une seule couche) vers le bas, puis glisse les deux pointes dans la poche ainsi formée.",
        "Découpe deux petits triangles blancs pour le col et une cravate dans un papier à motifs.",
        "Colle le col et la cravate sur le coin, et dessine des boutons au feutre."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Shirt and tie corner bookmark",
        "description": "A bookmark that slips over the corner of the page, dressed with a collar and a tie.",
        "etapes": [
          "Fold a 10 cm square of paper into a triangle, point up.",
          "Bring the two bottom points up to the top point: you get a small square.",
          "Open those two points again, fold the top point (one layer only) down, then tuck both points into the pocket you made.",
          "Cut two small white triangles for the collar and a tie from patterned paper.",
          "Glue the collar and the tie onto the corner and draw buttons with a marker."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same blue paper corner bookmark with a white collar and a small patterned tie, slipped over the corner of an open book",
      "promptsEtapes": [
        "hands folding a blue paper square into a triangle",
        "hands bringing the two bottom points of the triangle up to the top point",
        "hands tucking the points into the pocket of the folded corner bookmark",
        "hands cutting two small white collar triangles and a patterned paper tie",
        "hands gluing the collar and tie onto the corner bookmark and drawing button dots"
      ],
      "imagesEtapes": [
        "assets/creations/marque-page-cravate/etape-1.webp",
        "assets/creations/marque-page-cravate/etape-2.webp",
        "assets/creations/marque-page-cravate/etape-3.webp",
        "assets/creations/marque-page-cravate/etape-4.webp",
        "assets/creations/marque-page-cravate/etape-5.webp"
      ]
    },
    {
      "id": "pot-crayons-perso",
      "image": "assets/creations/pot-crayons-perso/resultat.webp",
      "titre": "Pot à crayons personnalisé",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "boîte de conserve",
        "ruban adhésif",
        "papier",
        "ciseaux",
        "feutres",
        "colle",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un pot à crayons décoré avec ce que la personne aime : son sport, ses couleurs, ses initiales.",
      "etapes": [
        "Lave une boîte de conserve vide, fais vérifier le bord par un adulte et couvre-le de ruban adhésif.",
        "Découpe une bande de papier à la hauteur de la boîte, assez longue pour en faire le tour.",
        "Décore la bande avec ce que la personne aime : ses initiales, son sport, ses couleurs préférées.",
        "Colle la bande autour de la boîte en serrant bien, le raccord à l’arrière.",
        "Enroule de la ficelle en haut et en bas, fais un nœud, et range quelques crayons dedans."
      ],
      "securite": "Un adulte vérifie que le bord de la boîte ne coupe pas avant de commencer. Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Personalized pencil pot",
        "description": "A pencil pot decorated with what the person loves: their sport, colors, initials.",
        "etapes": [
          "Wash an empty tin can, have an adult check the rim and cover it with tape.",
          "Cut a strip of paper as tall as the can and long enough to go all the way around.",
          "Decorate the strip with what the person loves: their initials, their sport, their favorite colors.",
          "Glue the strip tightly around the can, the join at the back.",
          "Wind string around the top and bottom, tie a knot, and put a few pencils inside."
        ],
        "securite": "An adult checks that the rim of the can is not sharp before you start. Use round-tip scissors."
      },
      "promptImage": "the same tin can pencil pot wrapped in decorated paper with string at top and bottom, filled with colored pencils on a desk",
      "promptsEtapes": [
        "hands covering the rim of a clean empty tin can with a strip of tape",
        "hands cutting a long strip of paper as tall as the can",
        "hands decorating the paper strip with markers, drawing little balls, stars and stripes",
        "hands wrapping and gluing the decorated strip around the can",
        "hands winding string around the top of the pot and placing pencils inside"
      ],
      "imagesEtapes": [
        "assets/creations/pot-crayons-perso/etape-1.webp",
        "assets/creations/pot-crayons-perso/etape-2.webp",
        "assets/creations/pot-crayons-perso/etape-3.webp",
        "assets/creations/pot-crayons-perso/etape-4.webp",
        "assets/creations/pot-crayons-perso/etape-5.webp"
      ]
    },
    {
      "id": "chemise-cravate-origami",
      "image": "assets/creations/chemise-cravate-origami/resultat.webp",
      "titre": "Chemise et cravate en origami",
      "type": "Origami",
      "duree": 25,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "papier",
        "papier origami",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une petite chemise pliée avec sa cravate, à glisser dans une carte.",
      "etapes": [
        "Prends un rectangle de papier deux fois plus long que large, plie-le en deux dans la longueur et rouvre.",
        "Plie les deux grands bords vers le pli du milieu, puis retourne la feuille.",
        "Replie une bande de 1 cm en haut, retourne de nouveau et plie les deux coins du haut vers le centre pour former le col.",
        "Plie le bas vers le haut et glisse-le sous les pointes du col : la chemise est prête.",
        "Découpe une petite cravate dans un papier origami à motifs et glisse-la sous le col."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Origami shirt and tie",
        "description": "A little folded shirt with its tie, to slip into a card.",
        "etapes": [
          "Take a rectangle of paper twice as long as it is wide, fold it in half lengthwise and open it again.",
          "Fold both long edges to the middle crease, then turn the paper over.",
          "Fold a 1 cm strip down at the top, turn it over again and fold the two top corners to the center to make the collar.",
          "Fold the bottom up and tuck it under the points of the collar: the shirt is ready.",
          "Cut a little tie from patterned origami paper and slip it under the collar."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same light blue origami shirt with a small patterned paper tie, lying on a pastel greeting card",
      "promptsEtapes": [
        "hands folding a light blue paper rectangle in half lengthwise",
        "hands folding both long edges of the paper to the middle crease",
        "hands folding the top corners down to form a shirt collar",
        "hands folding the bottom of the paper up and tucking it under the collar points",
        "hands slipping a small patterned paper tie under the collar of the origami shirt"
      ],
      "imagesEtapes": [
        "assets/creations/chemise-cravate-origami/etape-1.webp",
        "assets/creations/chemise-cravate-origami/etape-2.webp",
        "assets/creations/chemise-cravate-origami/etape-3.webp",
        "assets/creations/chemise-cravate-origami/etape-4.webp",
        "assets/creations/chemise-cravate-origami/etape-5.webp"
      ]
    },
    {
      "id": "carte-merci-empreintes",
      "image": "assets/creations/carte-merci-empreintes/resultat.webp",
      "titre": "Carte merci aux empreintes de doigts",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "bristol",
        "gouache",
        "assiette en carton",
        "essuie-tout",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une carte de fin d’année pleine de petits personnages faits avec tes doigts, pour dire merci.",
      "etapes": [
        "Plie un bristol en deux pour faire une carte.",
        "Verse un peu de gouache de trois couleurs sur une assiette en carton.",
        "Pose le bout de ton doigt dans la gouache et imprime des empreintes sur la couverture; essuie ton doigt entre deux couleurs.",
        "Laisse sécher dix minutes, puis transforme les empreintes au feutre fin : ballons, fleurs, coccinelles, petits visages.",
        "À l’intérieur, écris un merci à la personne qui t’a accompagné pendant l’année."
      ],
      "securite": "Lave-toi les mains après la gouache.",
      "en": {
        "titre": "Fingerprint thank-you card",
        "description": "An end-of-year card full of little characters made with your fingers, to say thank you.",
        "etapes": [
          "Fold a sheet of card stock in half to make a card.",
          "Pour a little paint of three colors onto a paper plate.",
          "Dip your fingertip in the paint and print fingerprints on the cover; wipe your finger between colors.",
          "Let it dry for ten minutes, then turn the prints into balloons, flowers, ladybugs or little faces with a fine marker.",
          "Inside, write a thank-you to the person who helped you through the year."
        ],
        "securite": "Wash your hands after painting."
      },
      "promptImage": "the same card standing on a desk, its cover full of fingerprint balloons, ladybugs and flowers drawn with fine lines",
      "promptsEtapes": [
        "hands folding a sheet of white card stock in half",
        "a hand squeezing three dots of pastel paint onto a paper plate",
        "a fingertip pressing paint fingerprints onto the front of the card",
        "a hand drawing balloon strings and ladybug legs around the dry fingerprints with a fine black marker",
        "a hand writing inside the open card, the writing shown as abstract unreadable marks"
      ],
      "imagesEtapes": [
        "assets/creations/carte-merci-empreintes/etape-1.webp",
        "assets/creations/carte-merci-empreintes/etape-2.webp",
        "assets/creations/carte-merci-empreintes/etape-3.webp",
        "assets/creations/carte-merci-empreintes/etape-4.webp",
        "assets/creations/carte-merci-empreintes/etape-5.webp"
      ]
    },
    {
      "id": "medaille-champion",
      "image": "assets/creations/medaille-champion/resultat.webp",
      "titre": "Médailles de champion en carton",
      "type": "Déco",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "verre",
        "crayon",
        "ciseaux",
        "peinture acrylique",
        "pinceau",
        "feutres",
        "perforatrice",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des médailles pour une fête de fin d’année ou des jeux entre amis.",
      "etapes": [
        "Trace des ronds sur le carton autour d’un verre, puis découpe-les.",
        "Peins-les en doré, argenté ou cuivré.",
        "Quand elles sont sèches, dessine au feutre noir une étoile, un chiffre ou un symbole.",
        "Perce un trou en haut de chaque médaille avec la perforatrice.",
        "Passe un ruban de 70 cm dans le trou et fais un nœud : la médaille est prête à remettre."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. La médaille se porte pendant le jeu, jamais pour dormir.",
      "en": {
        "titre": "Cardboard champion medals",
        "description": "Medals for an end-of-year party or games with friends.",
        "etapes": [
          "Draw circles on the cardboard around a glass, then cut them out.",
          "Paint them gold, silver or bronze.",
          "When they are dry, draw a star, a number or a symbol with a black marker.",
          "Punch a hole at the top of each medal.",
          "Thread a 70 cm ribbon through the hole and tie a knot: the medal is ready to award."
        ],
        "securite": "Use round-tip scissors. Wear the medal during the game, never to sleep."
      },
      "promptImage": "the same three cardboard medals painted gold, silver and bronze with stars, on colorful ribbons, laid out on the table",
      "promptsEtapes": [
        "hands tracing circles around a glass on a sheet of cardboard",
        "hands painting cardboard circles gold and silver with a brush",
        "a hand drawing a star on a dry gold cardboard medal with a black marker",
        "hands punching a hole at the top of a cardboard medal",
        "hands threading a lavender ribbon through the medal and tying a knot"
      ],
      "imagesEtapes": [
        "assets/creations/medaille-champion/etape-1.webp",
        "assets/creations/medaille-champion/etape-2.webp",
        "assets/creations/medaille-champion/etape-3.webp",
        "assets/creations/medaille-champion/etape-4.webp",
        "assets/creations/medaille-champion/etape-5.webp"
      ]
    },
    {
      "id": "bateau-bouchons",
      "image": "assets/creations/bateau-bouchons/resultat.webp",
      "titre": "Radeau en bouchons de liège",
      "type": "Construction",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bouchons en liège",
        "élastiques",
        "cure-dent",
        "papier",
        "ciseaux",
        "bassine",
        "eau"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un petit radeau qui flotte vraiment, à faire naviguer dans une bassine.",
      "etapes": [
        "Aligne trois ou quatre bouchons en liège côte à côte.",
        "Serre-les ensemble avec deux élastiques, un près de chaque bout.",
        "Découpe une voile triangulaire en papier.",
        "Enfile la voile sur un cure-dent, en le faisant entrer en haut et ressortir en bas, puis plante-le dans le bouchon du milieu.",
        "Pose ton radeau dans une bassine d’eau et souffle dans la voile pour le faire avancer."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Joue avec l’eau près d’un adulte.",
      "en": {
        "titre": "Cork raft",
        "description": "A little raft that really floats, to sail in a basin.",
        "etapes": [
          "Line up three or four corks side by side.",
          "Hold them together with two rubber bands, one near each end.",
          "Cut a triangular sail from paper.",
          "Thread the sail onto a toothpick, in at the top and out at the bottom, then push it into the middle cork.",
          "Put your raft in a basin of water and blow on the sail to make it move."
        ],
        "securite": "Use round-tip scissors. Play with water with an adult nearby."
      },
      "promptImage": "the same cork raft with a peach paper sail floating in a basin of water on the table",
      "promptsEtapes": [
        "hands lining up four wine corks side by side on the table",
        "hands stretching two rubber bands around the corks",
        "hands cutting a small triangle sail from peach paper with round-tip scissors",
        "hands threading the paper sail onto a toothpick and pushing it into the middle cork",
        "hands placing the cork raft in a basin of water, ripples around it"
      ],
      "imagesEtapes": [
        "assets/creations/bateau-bouchons/etape-1.webp",
        "assets/creations/bateau-bouchons/etape-2.webp",
        "assets/creations/bateau-bouchons/etape-3.webp",
        "assets/creations/bateau-bouchons/etape-4.webp",
        "assets/creations/bateau-bouchons/etape-5.webp"
      ]
    },
    {
      "id": "ombres-jouets",
      "image": "assets/creations/ombres-jouets/resultat.webp",
      "titre": "Dessiner les ombres des jouets",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "crayon",
        "feutres",
        "figurines"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un jour de soleil, les ombres de tes figurines deviennent un dessin… qui change avec l’heure.",
      "etapes": [
        "Un jour de soleil, pose une grande feuille dehors ou près d’une fenêtre ensoleillée.",
        "Place une figurine au bord de la feuille pour que son ombre tombe sur le papier.",
        "Trace le contour de l’ombre au crayon, sans bouger la figurine.",
        "Repasse le contour au feutre et colorie l’ombre ou remplis-la de motifs.",
        "Reviens une heure plus tard : l’ombre a bougé ! Trace-la d’une autre couleur pour comparer."
      ],
      "securite": "Ne regarde jamais le soleil directement.",
      "en": {
        "titre": "Drawing toy shadows",
        "description": "On a sunny day, the shadows of your toy figures turn into a drawing… that changes with the time.",
        "etapes": [
          "On a sunny day, lay a big sheet of paper outside or by a sunny window.",
          "Place a toy figure at the edge of the sheet so its shadow falls on the paper.",
          "Trace the outline of the shadow in pencil without moving the figure.",
          "Go over the outline in marker and color the shadow or fill it with patterns.",
          "Come back an hour later: the shadow has moved! Trace it in another color to compare."
        ],
        "securite": "Never look straight at the sun."
      },
      "promptImage": "the same sheet of paper in sunlight with colorful patterned shadow drawings of toy animal figures, the figures standing at the edge",
      "promptsEtapes": [
        "hands laying a big sheet of white paper on the sunny table by the window",
        "hands placing small toy animal figures at the edge of the paper, their shadows falling across it",
        "a hand tracing the outline of a toy giraffe shadow in pencil",
        "a hand filling the traced shadow shape with stripes and dots in marker",
        "a hand tracing the moved shadow in a second color beside the first drawing"
      ],
      "imagesEtapes": [
        "assets/creations/ombres-jouets/etape-1.webp",
        "assets/creations/ombres-jouets/etape-2.webp",
        "assets/creations/ombres-jouets/etape-3.webp",
        "assets/creations/ombres-jouets/etape-4.webp",
        "assets/creations/ombres-jouets/etape-5.webp"
      ]
    },
    {
      "id": "trou-trompe-oeil-craie",
      "image": "assets/creations/trou-trompe-oeil-craie/resultat.webp",
      "titre": "Trompe-l’œil à la craie",
      "type": "Dessin",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "craies de trottoir"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un faux trou dessiné au sol, si réaliste qu’on croirait tomber dedans sur la photo.",
      "etapes": [
        "Choisis un coin de cour ou de trottoir autorisé par un adulte, loin des voitures.",
        "Dessine un grand ovale irrégulier à la craie blanche : c’est l’ouverture du trou.",
        "Colorie l’intérieur en bleu foncé ou en noir, de plus en plus sombre vers le fond.",
        "Ajoute le bord en terre marron, quelques cailloux, et une ombre grise d’un seul côté.",
        "Allonge-toi au bord, comme si tu t’y accrochais, et demande qu’on te prenne en photo depuis tes pieds."
      ],
      "securite": "Dessine seulement là où un adulte l’autorise, loin des voitures.",
      "en": {
        "titre": "Chalk trompe-l’œil",
        "description": "A fake hole drawn on the ground, so realistic you look like you are falling in on the photo.",
        "etapes": [
          "Choose a spot in a yard or on a sidewalk that an adult allows, away from cars.",
          "Draw a big uneven oval in white chalk: it is the opening of the hole.",
          "Color the inside dark blue or black, darker and darker toward the bottom.",
          "Add a brown earth edge, a few pebbles and a gray shadow on one side only.",
          "Lie down at the edge as if you were holding on, and ask someone to take your photo from your feet."
        ],
        "securite": "Only draw where an adult allows it, away from cars."
      },
      "promptImage": "the same finished chalk drawing of a deep dark hole with a brown earthy rim and pebbles on light gray pavement, seen from above in sunlight",
      "promptsEtapes": [
        "a hand holding a stick of sidewalk chalk above a clean patch of light gray pavement",
        "a hand drawing a big uneven white chalk oval on the pavement",
        "hands coloring the inside of the oval dark blue and black with chalk, darker in the middle",
        "a hand adding a brown chalk rim and small drawn pebbles around the hole",
        "two child's hands gripping the edge of the chalk hole drawing as if holding on, seen from above, only hands and sleeves"
      ],
      "imagesEtapes": [
        "assets/creations/trou-trompe-oeil-craie/etape-1.webp",
        "assets/creations/trou-trompe-oeil-craie/etape-2.webp",
        "assets/creations/trou-trompe-oeil-craie/etape-3.webp",
        "assets/creations/trou-trompe-oeil-craie/etape-4.webp",
        "assets/creations/trou-trompe-oeil-craie/etape-5.webp"
      ]
    },
    {
      "id": "bateau-origami",
      "image": "assets/creations/bateau-origami/resultat.webp",
      "titre": "Bateau en origami",
      "type": "Origami",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Le grand classique : un bateau plié dans une feuille, qui flotte quelques minutes.",
      "etapes": [
        "Plie une feuille A4 en deux dans la largeur, le pli en haut.",
        "Plie les deux coins du haut vers le milieu pour former un triangle.",
        "Replie la bande du bas vers le haut, d’un côté puis de l’autre : tu obtiens un chapeau.",
        "Ouvre le chapeau par le bas et aplatis-le en carré; replie les deux pointes du bas vers le haut et ouvre encore en carré.",
        "Tire doucement les deux pointes du haut vers l’extérieur : le bateau s’ouvre. Décore-le."
      ],
      "securite": "Joue avec l’eau près d’un adulte.",
      "en": {
        "titre": "Origami boat",
        "description": "The great classic: a boat folded from one sheet that floats for a few minutes.",
        "etapes": [
          "Fold an A4 sheet in half across its width, fold at the top.",
          "Fold the two top corners to the middle to make a triangle.",
          "Fold the bottom strip up, one side then the other: you get a hat.",
          "Open the hat from the bottom and flatten it into a square; fold the two bottom points up and open it into a square again.",
          "Gently pull the two top points outward: the boat opens. Decorate it."
        ],
        "securite": "Play with water with an adult nearby."
      },
      "promptImage": "the same paper boat decorated with small waves and dots, floating in a shallow basin of water on the table",
      "promptsEtapes": [
        "hands folding a sheet of pastel paper in half across its width",
        "hands folding the two top corners down to the middle to make a triangle",
        "hands folding the bottom strip up to make a paper hat",
        "hands opening the paper hat into a square and folding the bottom points up",
        "hands pulling the two top points outward as the paper boat opens"
      ],
      "imagesEtapes": [
        "assets/creations/bateau-origami/etape-1.webp",
        "assets/creations/bateau-origami/etape-2.webp",
        "assets/creations/bateau-origami/etape-3.webp",
        "assets/creations/bateau-origami/etape-4.webp",
        "assets/creations/bateau-origami/etape-5.webp"
      ]
    },
    {
      "id": "coloriage-vacances",
      "image": "assets/creations/coloriage-vacances/resultat.webp",
      "titre": "Coloriage des vacances à la plage",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "coloriage imprimé",
        "crayons de couleur",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une plage avec un voilier, un parasol, un château de sable et un crabe à colorier.",
      "etapes": [
        "Touche « Télécharger le coloriage » et imprime la page.",
        "Commence par le ciel et la mer : plusieurs bleus, plus clairs vers l’horizon.",
        "Colorie le sable en beige ou jaune doux, puis le château et le seau.",
        "Donne des couleurs vives au parasol, à la serviette rayée, au ballon et aux tongs.",
        "Termine par le crabe, l’étoile de mer, le coquillage et la glace, puis affiche ta plage."
      ],
      "securite": "Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Beach holiday coloring page",
        "description": "A beach with a sailboat, a parasol, a sandcastle and a crab to color.",
        "etapes": [
          "Tap “Download the coloring page” and print it.",
          "Start with the sky and the sea: several blues, lighter toward the horizon.",
          "Color the sand soft beige or yellow, then the castle and the bucket.",
          "Give bright colors to the parasol, the striped towel, the ball and the flip-flops.",
          "Finish with the crab, the starfish, the shell and the ice cream, then display your beach."
        ],
        "securite": "Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same beach coloring page fully colored in soft blues, sand yellow and bright parasol stripes, pinned on a cork board",
      "promptsEtapes": [
        "a hand picking up the printed black and white beach coloring page from a printer tray",
        "a hand coloring the sky and sea of the beach page in several soft blues",
        "a hand coloring the sand and the sandcastle in pale yellow and beige",
        "a hand coloring the parasol and striped towel in coral, lavender and mint",
        "hands holding up the fully colored beach page"
      ],
      "imagesEtapes": [
        "assets/creations/coloriage-vacances/etape-1.webp",
        "assets/creations/coloriage-vacances/etape-2.webp",
        "assets/creations/coloriage-vacances/etape-3.webp",
        "assets/creations/coloriage-vacances/etape-4.webp",
        "assets/creations/coloriage-vacances/etape-5.webp"
      ],
      "coloriage": "assets/creations/coloriage-vacances/coloriage.pdf"
    },
    {
      "id": "aimants-animaux-perles",
      "image": "assets/creations/aimants-animaux-perles/resultat.webp",
      "titre": "Aimants animaux en perles à repasser",
      "type": "Perles à repasser",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "perles à repasser",
        "plaque à picots",
        "papier cuisson",
        "fer à repasser",
        "livre",
        "aimants",
        "colle forte"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "De petits animaux en perles pour décorer le frigo ou un tableau magnétique.",
      "etapes": [
        "Choisis un petit animal : chat, renard, poisson ou abeille.",
        "Pose les perles sur la plaque à picots, d’abord le contour puis l’intérieur.",
        "Ajoute les yeux et le nez d’une couleur foncée.",
        "Un adulte couvre les perles de papier cuisson et repasse jusqu’à ce qu’elles fondent un peu, puis retourne et repasse l’autre face.",
        "Laisse refroidir sous un livre, puis un adulte colle un aimant au dos."
      ],
      "securite": "Le repassage est fait par un adulte : le fer est très chaud. La colle forte est utilisée par un adulte.",
      "en": {
        "titre": "Fuse bead animal magnets",
        "description": "Little bead animals to decorate the fridge or a magnetic board.",
        "etapes": [
          "Pick a small animal: cat, fox, fish or bee.",
          "Place the beads on the pegboard, outline first, then the inside.",
          "Add the eyes and nose in a dark color.",
          "An adult covers the beads with baking paper and irons until they melt a little, then turns them over and irons the other side.",
          "Let them cool under a book, then an adult glues a magnet on the back."
        ],
        "securite": "An adult does the ironing: the iron gets very hot. An adult uses the strong glue."
      },
      "promptImage": "the same three fuse bead animal magnets, a fox, a cat and a bee, stuck on a white fridge door",
      "promptsEtapes": [
        "hands choosing orange, white and black fuse beads from small pots beside a square pegboard",
        "hands placing fuse beads on the pegboard to outline a small fox",
        "hands adding dark beads for the eyes and nose of the bead fox",
        "an adult's hands ironing baking paper over the bead fox on the pegboard",
        "an adult's hands gluing a small round magnet on the back of the cooled bead fox"
      ],
      "imagesEtapes": [
        "assets/creations/aimants-animaux-perles/etape-1.webp",
        "assets/creations/aimants-animaux-perles/etape-2.webp",
        "assets/creations/aimants-animaux-perles/etape-3.webp",
        "assets/creations/aimants-animaux-perles/etape-4.webp",
        "assets/creations/aimants-animaux-perles/etape-5.webp"
      ]
    },
    {
      "id": "papillon-origami",
      "image": "assets/creations/papillon-origami/resultat.webp",
      "titre": "Papillon en origami",
      "type": "Origami",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier origami"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un papillon plié aux ailes relevées, à poser sur une carte ou un cadeau.",
      "etapes": [
        "Plie un carré en deux dans les deux diagonales et dans les deux sens, puis rouvre.",
        "Rabats en suivant les plis pour obtenir un triangle à deux épaisseurs, la pointe en haut.",
        "Plie les deux pointes de la couche du dessus vers la pointe du haut.",
        "Retourne et plie la pointe du haut vers le bas, pour qu’elle dépasse du bord, puis rabats ce petit bout.",
        "Plie le papillon en deux au milieu, puis rouvre à moitié pour relever les ailes."
      ],
      "securite": "Aucun outil dangereux.",
      "en": {
        "titre": "Origami butterfly",
        "description": "A folded butterfly with raised wings, to put on a card or a gift.",
        "etapes": [
          "Fold a square in half along both diagonals and both ways, then open it.",
          "Collapse along the folds to get a two-layer triangle, point up.",
          "Fold the two points of the top layer up to the top point.",
          "Turn it over and fold the top point down so it sticks out past the edge, then fold that little tip back.",
          "Fold the butterfly in half down the middle, then open it halfway to lift the wings."
        ],
        "securite": "No dangerous tools."
      },
      "promptImage": "the same pink and lavender origami butterfly with raised wings sitting on a wrapped gift box",
      "promptsEtapes": [
        "hands creasing a pink origami paper square along its diagonals",
        "hands collapsing the creased square into a two-layer triangle",
        "hands folding the two top-layer points up to the top of the triangle",
        "hands folding the top point down past the edge and folding the tip back",
        "hands folding the butterfly in half and lifting its wings"
      ],
      "imagesEtapes": [
        "assets/creations/papillon-origami/etape-1.webp",
        "assets/creations/papillon-origami/etape-2.webp",
        "assets/creations/papillon-origami/etape-3.webp",
        "assets/creations/papillon-origami/etape-4.webp",
        "assets/creations/papillon-origami/etape-5.webp"
      ]
    },
    {
      "id": "baleine-origami",
      "image": "assets/creations/baleine-origami/resultat.webp",
      "titre": "Baleine en origami",
      "type": "Origami",
      "duree": 10,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier origami",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une baleine toute simple en cinq plis, pour commencer l’origami.",
      "etapes": [
        "Plie un carré en triangle pour marquer une diagonale, puis rouvre.",
        "Plie deux bords voisins vers la diagonale, comme un cerf-volant.",
        "Rabats la pointe large vers l’arrière, d’environ 3 cm, pour arrondir la tête.",
        "Plie la baleine en deux dans la longueur, les rabats à l’extérieur.",
        "Relève la pointe fine pour faire la queue, puis dessine un œil et un jet d’eau."
      ],
      "securite": "Aucun outil dangereux.",
      "en": {
        "titre": "Origami whale",
        "description": "A very simple whale in five folds, to start origami.",
        "etapes": [
          "Fold a square into a triangle to crease a diagonal, then open it.",
          "Fold two neighboring edges to the diagonal, like a kite.",
          "Fold the wide point back about 3 cm to round the head.",
          "Fold the whale in half lengthwise, flaps on the outside.",
          "Lift the thin point to make the tail, then draw an eye and a water spout."
        ],
        "securite": "No dangerous tools."
      },
      "promptImage": "the same small blue origami whale with a drawn eye and water spout, sitting on the table beside a few shells",
      "promptsEtapes": [
        "hands folding a blue origami square into a triangle and opening it again",
        "hands folding two edges of the square to the diagonal to make a kite shape",
        "hands folding the wide point of the kite backward",
        "hands folding the whale shape in half lengthwise",
        "hands lifting the thin point of the whale to form the tail"
      ],
      "imagesEtapes": [
        "assets/creations/baleine-origami/etape-1.webp",
        "assets/creations/baleine-origami/etape-2.webp",
        "assets/creations/baleine-origami/etape-3.webp",
        "assets/creations/baleine-origami/etape-4.webp",
        "assets/creations/baleine-origami/etape-5.webp"
      ]
    },
    {
      "id": "pompons-papier-soie",
      "image": "assets/creations/pompons-papier-soie/resultat.webp",
      "titre": "Pompons en papier de soie",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier de soie",
        "ciseaux",
        "fil"
      ],
      "cout": 0,
      "occasions": [],
      "description": "De grosses boules légères à suspendre pour une fête ou dans ta chambre.",
      "etapes": [
        "Empile huit feuilles de papier de soie de la même taille.",
        "Plie la pile en accordéon dans la largeur, avec des plis de 3 cm.",
        "Serre le milieu avec un fil noué et garde une longueur pour l’accrocher.",
        "Arrondis les deux bouts aux ciseaux, ou coupe-les en pointe.",
        "Écarte doucement les feuilles une par une, d’un côté puis de l’autre, jusqu’à former une boule."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Écarte les feuilles doucement : le papier de soie se déchire facilement.",
      "en": {
        "titre": "Tissue paper pom-poms",
        "description": "Big light balls to hang for a party or in your room.",
        "etapes": [
          "Stack eight sheets of tissue paper of the same size.",
          "Fold the stack accordion-style across its width, with 3 cm folds.",
          "Tie the middle tightly with thread and keep a length to hang it.",
          "Round off both ends with scissors, or cut them into points.",
          "Gently pull the sheets apart one by one, on one side then the other, until it becomes a ball."
        ],
        "securite": "Use round-tip scissors. Separate the sheets gently: tissue paper tears easily."
      },
      "promptImage": "the same three fluffy tissue paper pom-poms in peach, lavender and mint hanging from the ceiling by a window",
      "promptsEtapes": [
        "hands stacking sheets of peach tissue paper on the table",
        "hands folding the stack of tissue paper into an accordion",
        "hands tying a thread tightly around the middle of the folded stack",
        "hands rounding the ends of the folded tissue paper with round-tip scissors",
        "hands gently separating the tissue paper layers into a fluffy pom-pom"
      ],
      "imagesEtapes": [
        "assets/creations/pompons-papier-soie/etape-1.webp",
        "assets/creations/pompons-papier-soie/etape-2.webp",
        "assets/creations/pompons-papier-soie/etape-3.webp",
        "assets/creations/pompons-papier-soie/etape-4.webp",
        "assets/creations/pompons-papier-soie/etape-5.webp"
      ]
    },
    {
      "id": "attrape-soleil-vitrail",
      "image": "assets/creations/attrape-soleil-vitrail/resultat.webp",
      "titre": "Attrape-soleil façon vitrail",
      "type": "Déco",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier noir",
        "crayon",
        "ciseaux",
        "papier adhésif transparent",
        "papier de soie",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un vitrail en papier qui s’illumine de couleurs quand on le colle à la fenêtre.",
      "etapes": [
        "Dessine une grande forme sur le papier noir, un cercle, un papillon ou un poisson, avec des fenêtres à l’intérieur.",
        "Découpe le contour, puis les fenêtres, en pliant le papier pour commencer chaque fenêtre; garde un cadre noir de 1 cm partout.",
        "Pose le cadre sur la face collante d’une feuille adhésive transparente.",
        "Remplis les fenêtres de petits morceaux de papier de soie, en les faisant un peu se chevaucher.",
        "Couvre d’une seconde feuille adhésive, découpe le tour et accroche-le à une fenêtre avec une ficelle."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Stained glass suncatcher",
        "description": "A paper stained glass that glows with colors when you put it on the window.",
        "etapes": [
          "Draw a big shape on the black paper, a circle, a butterfly or a fish, with windows inside.",
          "Cut out the outline, then the windows, folding the paper to start each window; keep a 1 cm black frame everywhere.",
          "Lay the frame on the sticky side of a sheet of clear contact paper.",
          "Fill the windows with small pieces of tissue paper, overlapping them a little.",
          "Cover with a second sheet of contact paper, cut around it and hang it in a window with string."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same black-framed butterfly suncatcher filled with pastel tissue paper glowing in a sunny window",
      "promptsEtapes": [
        "a hand drawing a butterfly with inner windows on black paper with a white pencil",
        "hands cutting out the windows of the black paper butterfly with round-tip scissors",
        "hands laying the black butterfly frame on the sticky side of clear contact paper",
        "hands filling the windows with small pieces of pink, lavender and mint tissue paper",
        "hands hanging the finished suncatcher in a window with a string"
      ],
      "imagesEtapes": [
        "assets/creations/attrape-soleil-vitrail/etape-1.webp",
        "assets/creations/attrape-soleil-vitrail/etape-2.webp",
        "assets/creations/attrape-soleil-vitrail/etape-3.webp",
        "assets/creations/attrape-soleil-vitrail/etape-4.webp",
        "assets/creations/attrape-soleil-vitrail/etape-5.webp"
      ]
    },
    {
      "id": "chaine-personnages",
      "image": "assets/creations/chaine-personnages/resultat.webp",
      "titre": "Guirlande de personnages en papier",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "crayon",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une ribambelle de personnages qui se tiennent la main, chacun avec sa tenue.",
      "etapes": [
        "Coupe une longue bande de papier de 10 cm de haut.",
        "Plie-la en accordéon, chaque pli de la largeur d’un personnage, environ 6 cm.",
        "Dessine un personnage sur le dessus, les mains et les pieds touchant les deux bords pliés.",
        "Découpe le contour, sans couper les mains ni les pieds aux plis.",
        "Déplie la guirlande et donne à chaque personnage sa tenue et son visage."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Paper doll chain",
        "description": "A row of characters holding hands, each with their own outfit.",
        "etapes": [
          "Cut a long strip of paper 10 cm tall.",
          "Fold it accordion-style, each fold as wide as one character, about 6 cm.",
          "Draw a character on top, hands and feet touching both folded edges.",
          "Cut around the outline without cutting the hands or feet at the folds.",
          "Unfold the chain and give each character an outfit and a face."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same paper doll chain of six colorful characters holding hands, standing in a zigzag on a shelf",
      "promptsEtapes": [
        "hands cutting a long strip of cream paper",
        "hands folding the paper strip into an accordion",
        "a hand drawing a simple character on the folded paper, hands and feet touching the edges",
        "hands cutting around the character outline through all layers with round-tip scissors",
        "hands coloring the outfits of the unfolded paper doll chain"
      ],
      "imagesEtapes": [
        "assets/creations/chaine-personnages/etape-1.webp",
        "assets/creations/chaine-personnages/etape-2.webp",
        "assets/creations/chaine-personnages/etape-3.webp",
        "assets/creations/chaine-personnages/etape-4.webp",
        "assets/creations/chaine-personnages/etape-5.webp"
      ]
    },
    {
      "id": "invitation-cinema",
      "image": "assets/creations/invitation-cinema/resultat.webp",
      "titre": "Invitation pour une soirée cinéma",
      "type": "Papier",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
        "règle",
        "crayon",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des invitations en forme de tickets de cinéma pour une séance à la maison.",
      "etapes": [
        "Découpe des rectangles de bristol de 15 × 7 cm : ce seront les tickets.",
        "Découpe un petit demi-cercle à chaque coin pour la forme de ticket.",
        "Trace une ligne pointillée près d’un bout : c’est la partie qu’on détache à l’entrée.",
        "Écris le film, la date, l’heure, la salle (ton salon) et un numéro de siège.",
        "Décore avec du pop-corn et des étoiles, et prépare un ticket par invité."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Movie night invitation",
        "description": "Invitations shaped like movie tickets for a show at home.",
        "etapes": [
          "Cut 15 × 7 cm rectangles of card stock: they will be the tickets.",
          "Cut a small half circle at each corner for the ticket shape.",
          "Draw a dotted line near one end: that is the stub torn off at the door.",
          "Write the movie, the date, the time, the theater (your living room) and a seat number.",
          "Decorate with popcorn and stars, and make one ticket per guest."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same pastel movie-ticket invitations fanned out next to a striped paper bowl of popcorn",
      "promptsEtapes": [
        "hands cutting rectangles from peach card stock with round-tip scissors",
        "hands cutting small half circles at the corners of a card rectangle",
        "a hand drawing a dotted line near one end of the ticket with a ruler",
        "a hand writing on the ticket with a marker, the writing shown as abstract unreadable marks",
        "a hand drawing little popcorn and stars on the ticket invitations"
      ],
      "imagesEtapes": [
        "assets/creations/invitation-cinema/etape-1.webp",
        "assets/creations/invitation-cinema/etape-2.webp",
        "assets/creations/invitation-cinema/etape-3.webp",
        "assets/creations/invitation-cinema/etape-4.webp",
        "assets/creations/invitation-cinema/etape-5.webp"
      ]
    },
    {
      "id": "main-3d",
      "image": "assets/creations/main-3d/resultat.webp",
      "titre": "Main en relief, illusion d’optique",
      "type": "Dessin",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "crayon",
        "règle",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des lignes qui se courbent et ta main semble sortir de la feuille.",
      "etapes": [
        "Pose ta main sur la feuille, doigts écartés, et trace son contour au crayon.",
        "Avec la règle, trace au feutre des lignes horizontales d’un bord de la feuille jusqu’au contour.",
        "Dans la main, relie chaque ligne par une courbe qui monte comme une bosse.",
        "Continue les lignes droites de l’autre côté de la main, jusqu’au bord.",
        "Recommence sur toute la hauteur, en changeant de couleur une ligne sur deux, et regarde ta main en relief."
      ],
      "securite": "Aucun outil dangereux.",
      "en": {
        "titre": "3D hand optical illusion",
        "description": "Lines that curve, and your hand seems to rise off the page.",
        "etapes": [
          "Lay your hand on the paper, fingers apart, and trace around it in pencil.",
          "With the ruler, draw horizontal lines in marker from one edge of the paper to the outline.",
          "Inside the hand, join each line with a curve that rises like a bump.",
          "Continue the straight lines on the other side of the hand to the edge.",
          "Repeat down the whole page, switching color every other line, and watch your hand pop out."
        ],
        "securite": "No dangerous tools."
      },
      "promptImage": "the same optical illusion drawing of a hand made of colorful curved lines that appears 3D, lying on the table",
      "promptsEtapes": [
        "a child's hand flat on white paper while the other hand traces around it in pencil",
        "a hand drawing a straight horizontal line with a ruler and marker up to the hand outline",
        "a hand drawing a curved arch inside the hand outline, joining two straight lines",
        "a hand continuing the straight line on the other side of the hand outline",
        "a hand drawing the last colored lines, the hand now looking 3D on the page"
      ],
      "imagesEtapes": [
        "assets/creations/main-3d/etape-1.webp",
        "assets/creations/main-3d/etape-2.webp",
        "assets/creations/main-3d/etape-3.webp",
        "assets/creations/main-3d/etape-4.webp",
        "assets/creations/main-3d/etape-5.webp"
      ]
    },
    {
      "id": "personnage-manga",
      "image": "assets/creations/personnage-manga/resultat.webp",
      "titre": "Dessiner un personnage manga",
      "type": "Dessin",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "papier",
        "crayon",
        "gomme",
        "feutres",
        "crayons de couleur"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Les étapes pour dessiner un visage manga : grands yeux, mèches pointues et expression.",
      "etapes": [
        "Dessine un cercle léger au crayon, puis ajoute un menton en pointe douce dessous.",
        "Trace une croix légère : la ligne horizontale, à mi-hauteur, indique où vont les yeux.",
        "Dessine de grands yeux sur la ligne, avec deux reflets blancs, puis un petit nez et une bouche.",
        "Ajoute les cheveux en grandes mèches pointues, par-dessus le haut de la tête.",
        "Repasse les traits au feutre fin, gomme le crayon et mets en couleur."
      ],
      "securite": "Aucun outil dangereux.",
      "en": {
        "titre": "Drawing a manga character",
        "description": "The steps to draw a manga face: big eyes, spiky locks and an expression.",
        "etapes": [
          "Draw a light circle in pencil, then add a softly pointed chin below.",
          "Draw a light cross: the horizontal line, halfway down, shows where the eyes go.",
          "Draw big eyes on the line with two white highlights, then a small nose and a mouth.",
          "Add the hair in big spiky locks over the top of the head.",
          "Go over the lines with a fine marker, erase the pencil and add color."
        ],
        "securite": "No dangerous tools."
      },
      "promptImage": "the same finished colored drawing of a friendly manga-style face with big shiny eyes and lavender spiky hair, on a sketchbook page",
      "promptsEtapes": [
        "a hand drawing a light pencil circle with a soft pointed chin on white paper",
        "a hand drawing a light guide cross on the face shape",
        "a hand drawing big manga eyes with white highlights on the guide line",
        "a hand drawing big spiky locks of hair over the head",
        "a hand coloring the inked manga face with colored pencils, an eraser beside the paper"
      ],
      "imagesEtapes": [
        "assets/creations/personnage-manga/etape-1.webp",
        "assets/creations/personnage-manga/etape-2.webp",
        "assets/creations/personnage-manga/etape-3.webp",
        "assets/creations/personnage-manga/etape-4.webp",
        "assets/creations/personnage-manga/etape-5.webp"
      ]
    },
    {
      "id": "aquarelle-sel",
      "image": "assets/creations/aquarelle-sel/resultat.webp",
      "titre": "Aquarelle au sel",
      "type": "Dessin",
      "duree": 25,
      "attente": 60,
      "difficulte": "Très facile",
      "materiel": [
        "bristol",
        "peinture aquarelle",
        "pinceau",
        "eau",
        "sel"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un ciel ou une mer à l’aquarelle, où le sel fait apparaître des étoiles.",
      "etapes": [
        "Peins une grande zone bien mouillée sur le bristol : un ciel, une mer ou une galaxie.",
        "Ajoute une deuxième couleur qui se mélange à la première.",
        "Pendant que c’est encore très mouillé, saupoudre une pincée de sel.",
        "Laisse sécher complètement, à plat, environ une heure.",
        "Frotte doucement avec la main pour faire tomber le sel : des étoiles et des cristaux apparaissent."
      ],
      "securite": "Le sel ne se met ni dans les yeux ni dans la bouche. Lave-toi les mains après.",
      "en": {
        "titre": "Salt watercolor",
        "description": "A watercolor sky or sea where salt makes stars appear.",
        "etapes": [
          "Paint a big, very wet area on the card stock: a sky, a sea or a galaxy.",
          "Add a second color that blends into the first.",
          "While it is still very wet, sprinkle a pinch of salt.",
          "Let it dry completely, lying flat, for about an hour.",
          "Gently rub with your hand to brush off the salt: stars and crystals appear."
        ],
        "securite": "Keep salt away from your eyes and mouth. Wash your hands afterwards."
      },
      "promptImage": "the same watercolor painting of a deep blue and violet sky with star-like salt crystal textures, propped against a wall",
      "promptsEtapes": [
        "a hand painting a wide wet wash of blue watercolor on white card stock",
        "a hand adding violet watercolor that blends into the wet blue",
        "fingers sprinkling a pinch of salt over the wet watercolor",
        "the painting drying flat on the table beside the paints, salt grains visible",
        "a hand gently brushing the dry salt off the painting, star patterns appearing"
      ],
      "imagesEtapes": [
        "assets/creations/aquarelle-sel/etape-1.webp",
        "assets/creations/aquarelle-sel/etape-2.webp",
        "assets/creations/aquarelle-sel/etape-3.webp",
        "assets/creations/aquarelle-sel/etape-4.webp",
        "assets/creations/aquarelle-sel/etape-5.webp"
      ]
    },
    {
      "id": "tampons-pomme-de-terre",
      "image": "assets/creations/tampons-pomme-de-terre/resultat.webp",
      "titre": "Tampons en pomme de terre",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "pomme de terre",
        "emporte-pièces",
        "essuie-tout",
        "gouache",
        "pinceau",
        "papier"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des tampons faits maison pour imprimer un papier cadeau ou des cartes.",
      "etapes": [
        "Un adulte coupe une pomme de terre en deux, bien droit.",
        "Enfonce un emporte-pièce dans la face coupée, sur 1 cm.",
        "Un adulte enlève au couteau la chair autour de l’emporte-pièce, puis tu le retires : la forme ressort.",
        "Sèche le tampon sur un essuie-tout et mets de la gouache dessus au pinceau.",
        "Appuie le tampon sur le papier, en alternant les couleurs, pour faire un papier cadeau ou des cartes."
      ],
      "securite": "Le couteau est utilisé par un adulte. Lave-toi les mains après la gouache.",
      "en": {
        "titre": "Potato stamps",
        "description": "Homemade stamps to print wrapping paper or cards.",
        "etapes": [
          "An adult cuts a potato in half, nice and straight.",
          "Push a cookie cutter 1 cm into the cut side.",
          "An adult cuts away the potato around the cutter with a knife, then you pull it out: the shape stands out.",
          "Dry the stamp on a paper towel and brush paint onto it.",
          "Press the stamp onto the paper, switching colors, to make wrapping paper or cards."
        ],
        "securite": "An adult uses the knife. Wash your hands after painting."
      },
      "promptImage": "the same sheet of kraft paper printed with rows of pastel heart and star potato stamps, the stamps resting beside it",
      "promptsEtapes": [
        "an adult's hands cutting a potato in half on a cutting board",
        "hands pressing a heart cookie cutter into the cut side of the potato",
        "an adult's hands trimming the potato around the cookie cutter with a knife",
        "a hand brushing peach paint onto the potato heart stamp",
        "hands pressing the potato stamp onto kraft paper, a row of printed hearts visible"
      ],
      "imagesEtapes": [
        "assets/creations/tampons-pomme-de-terre/etape-1.webp",
        "assets/creations/tampons-pomme-de-terre/etape-2.webp",
        "assets/creations/tampons-pomme-de-terre/etape-3.webp",
        "assets/creations/tampons-pomme-de-terre/etape-4.webp",
        "assets/creations/tampons-pomme-de-terre/etape-5.webp"
      ]
    },
    {
      "id": "briques-robot",
      "image": "assets/creations/briques-robot/resultat.webp",
      "titre": "Robot en briques",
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
      "description": "Un robot à ton style, avec antenne, écran et propulseurs.",
      "etapes": [
        "Choisis une couleur principale pour ton robot et mets de côté les briques dont tu as besoin.",
        "Monte deux jambes de quatre briques sur la plaque.",
        "Ajoute un corps plus large et deux bras sur les côtés.",
        "Pose une tête carrée avec deux yeux ronds et une antenne.",
        "Ajoute des détails : un écran sur le ventre, des propulseurs dans le dos."
      ],
      "securite": "Range les petites briques loin des tout-petits.",
      "en": {
        "titre": "Brick robot",
        "description": "A robot in your own style, with an antenna, a screen and boosters.",
        "etapes": [
          "Pick a main color for your robot and set aside the bricks you need.",
          "Build two legs four bricks tall on the baseplate.",
          "Add a wider body and two arms on the sides.",
          "Put on a square head with two round eyes and an antenna.",
          "Add details: a screen on the belly, boosters on the back."
        ],
        "securite": "Keep small bricks away from little children."
      },
      "promptImage": "the same small mint and white brick robot with an antenna and round eyes standing on a baseplate",
      "promptsEtapes": [
        "hands sorting mint and white plain building bricks on the table",
        "hands building two short brick legs on a baseplate",
        "hands adding a wider brick body and arms to the legs",
        "hands placing a square brick head with round eyes and an antenna",
        "hands adding a small screen tile and boosters to the robot"
      ],
      "imagesEtapes": [
        "assets/creations/briques-robot/etape-1.webp",
        "assets/creations/briques-robot/etape-2.webp",
        "assets/creations/briques-robot/etape-3.webp",
        "assets/creations/briques-robot/etape-4.webp",
        "assets/creations/briques-robot/etape-5.webp"
      ]
    },
    {
      "id": "pantin-articule",
      "image": "assets/creations/pantin-articule/resultat.webp",
      "titre": "Pantin articulé en carton",
      "type": "Papier",
      "duree": 45,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "bristol",
        "crayon",
        "feutres",
        "ciseaux",
        "pâte à modeler",
        "cure-dent",
        "attache parisienne",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un pantin qui lève les bras et les jambes quand on tire sur sa ficelle.",
      "etapes": [
        "Dessine sur le bristol un corps avec la tête, deux bras et deux jambes, en pièces séparées.",
        "Colorie chaque pièce avant de la découper.",
        "Découpe les pièces et perce un trou à chaque articulation avec le cure-dent, sur une boule de pâte à modeler.",
        "Assemble bras et jambes au corps avec des attaches parisiennes, sans trop serrer.",
        "Derrière, relie les deux bras par une ficelle, puis les deux jambes, et noue une ficelle qui pend au milieu : tire dessus pour le faire bouger."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Perce toujours en appuyant sur la pâte à modeler, jamais sur ta main.",
      "en": {
        "titre": "Jointed cardboard puppet",
        "description": "A puppet that lifts its arms and legs when you pull its string.",
        "etapes": [
          "Draw on the card stock a body with the head, two arms and two legs, as separate pieces.",
          "Color each piece before cutting it out.",
          "Cut out the pieces and make a hole at each joint with the toothpick, over a ball of modeling clay.",
          "Attach the arms and legs to the body with split pins, not too tight.",
          "At the back, link the two arms with string, then the two legs, and tie a string hanging down the middle: pull it to make it move."
        ],
        "securite": "Use round-tip scissors. Always pierce over the modeling clay, never over your hand."
      },
      "promptImage": "the same colorful cardboard jumping jack puppet with split pin joints, arms and legs raised, hanging on a wall",
      "promptsEtapes": [
        "a hand drawing the separate body, arm and leg pieces of a puppet on white card stock",
        "a hand coloring the puppet pieces in pastel markers",
        "hands piercing a hole in a puppet arm with a toothpick over a ball of modeling clay",
        "hands joining an arm to the body with a split pin",
        "hands tying strings behind the puppet, then pulling the middle string as the arms lift"
      ],
      "imagesEtapes": [
        "assets/creations/pantin-articule/etape-1.webp",
        "assets/creations/pantin-articule/etape-2.webp",
        "assets/creations/pantin-articule/etape-3.webp",
        "assets/creations/pantin-articule/etape-4.webp",
        "assets/creations/pantin-articule/etape-5.webp"
      ]
    },
    {
      "id": "bilboquet",
      "image": "assets/creations/bilboquet/resultat.webp",
      "titre": "Bilboquet en gobelet",
      "type": "Jeux",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "gobelet en carton",
        "feutres",
        "pâte à modeler",
        "cure-dent",
        "ficelle",
        "pompons"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un jeu d’adresse : lancer le pompon et le rattraper dans le gobelet.",
      "etapes": [
        "Décore un gobelet en carton avec tes feutres.",
        "Perce un petit trou au fond du gobelet avec le cure-dent, en appuyant sur de la pâte à modeler.",
        "Coupe une ficelle de 40 cm, fais un gros nœud à un bout et passe l’autre bout dans le trou, de l’intérieur vers l’extérieur.",
        "Noue solidement l’autre bout de la ficelle autour d’un gros pompon.",
        "Tiens le gobelet, lance le pompon vers le haut et essaie de le rattraper dedans."
      ],
      "securite": "Perce toujours en appuyant sur la pâte à modeler, jamais sur ta main. Joue loin des visages et des objets fragiles.",
      "en": {
        "titre": "Cup and ball game",
        "description": "A game of skill: toss the pom-pom and catch it in the cup.",
        "etapes": [
          "Decorate a paper cup with your markers.",
          "Pierce a small hole in the bottom of the cup with the toothpick, pressing on modeling clay.",
          "Cut 40 cm of string, tie a big knot at one end and thread the other end through the hole from the inside out.",
          "Tie the other end of the string firmly around a big pom-pom.",
          "Hold the cup, toss the pom-pom up and try to catch it inside."
        ],
        "securite": "Always pierce over the modeling clay, never over your hand. Play away from faces and breakable things."
      },
      "promptImage": "the same decorated paper cup with a big peach pom-pom on a string, lying on the table",
      "promptsEtapes": [
        "a hand decorating a white paper cup with colored stripes and dots",
        "hands piercing a small hole in the bottom of the cup with a toothpick over modeling clay",
        "hands threading a knotted string through the hole in the cup",
        "hands tying the end of the string around a big peach pom-pom",
        "a hand holding the cup with the pom-pom flying up above it"
      ],
      "imagesEtapes": [
        "assets/creations/bilboquet/etape-1.webp",
        "assets/creations/bilboquet/etape-2.webp",
        "assets/creations/bilboquet/etape-3.webp",
        "assets/creations/bilboquet/etape-4.webp",
        "assets/creations/bilboquet/etape-5.webp"
      ]
    },
    {
      "id": "theatre-ombres",
      "image": "assets/creations/theatre-ombres/resultat.webp",
      "titre": "Théâtre d’ombres",
      "type": "Jeux",
      "duree": 50,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "boîte à chaussures",
        "ciseaux",
        "papier calque",
        "ruban adhésif",
        "papier noir",
        "crayon",
        "bâtonnets en bois",
        "lampe de poche"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un petit théâtre dans une boîte, avec des personnages en ombre chinoise.",
      "etapes": [
        "Avec l’aide d’un adulte, découpe un grand rectangle dans le fond de la boîte, en laissant un cadre de 2 cm.",
        "Scotche une feuille de papier calque bien tendue sur l’ouverture : c’est l’écran.",
        "Dessine des personnages et un décor sur le papier noir, puis découpe-les.",
        "Scotche chaque personnage au bout d’un bâtonnet en bois.",
        "Éteins la lumière, éclaire l’écran par derrière avec une lampe et raconte ton histoire."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Le carton épais est découpé avec un adulte.",
      "en": {
        "titre": "Shadow theater",
        "description": "A little theater in a box, with shadow puppet characters.",
        "etapes": [
          "With an adult’s help, cut a big rectangle out of the bottom of the box, leaving a 2 cm frame.",
          "Tape a sheet of tracing paper tightly over the opening: it is the screen.",
          "Draw characters and scenery on the black paper, then cut them out.",
          "Tape each character to the end of a wooden stick.",
          "Turn off the light, shine a flashlight on the screen from behind and tell your story."
        ],
        "securite": "Use round-tip scissors. Thick cardboard is cut with an adult."
      },
      "promptImage": "the same shoebox shadow theater standing on its side, a glowing tracing paper screen showing the shadows of a cat and a tree",
      "promptsEtapes": [
        "an adult's and a child's hands cutting a rectangle out of the bottom of a shoebox",
        "hands taping tracing paper tightly over the opening of the box",
        "hands cutting a cat silhouette out of black paper with round-tip scissors",
        "hands taping the black paper cat to a wooden craft stick",
        "hands holding the stick puppet behind the glowing screen, a flashlight shining from behind"
      ],
      "imagesEtapes": [
        "assets/creations/theatre-ombres/etape-1.webp",
        "assets/creations/theatre-ombres/etape-2.webp",
        "assets/creations/theatre-ombres/etape-3.webp",
        "assets/creations/theatre-ombres/etape-4.webp",
        "assets/creations/theatre-ombres/etape-5.webp"
      ]
    },
    {
      "id": "fanzine",
      "image": "assets/creations/fanzine/resultat.webp",
      "titre": "Mini fanzine en une feuille",
      "type": "Histoires et photos",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "ciseaux",
        "crayon",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit livret de huit pages plié dans une seule feuille, sur le sujet de ton choix.",
      "etapes": [
        "Plie une feuille A4 en deux, puis en quatre, puis en huit, et rouvre : tu vois huit cases.",
        "Replie-la en deux dans la largeur et coupe au milieu du pli, du bord jusqu’à la moitié seulement.",
        "Rouvre, replie dans la longueur et pousse les deux bouts vers le centre : la fente s’ouvre, puis aplatis en livret.",
        "Choisis un sujet : ton animal, une recette, un guide de ta ville ou une histoire.",
        "Remplis la couverture et les sept pages de dessins et de textes courts."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "One-sheet mini zine",
        "description": "A little eight-page booklet folded from a single sheet, on the topic of your choice.",
        "etapes": [
          "Fold an A4 sheet in half, then in four, then in eight, and open it: you see eight boxes.",
          "Fold it in half across its width again and cut in the middle of the fold, from the edge to halfway only.",
          "Open it, fold it lengthwise and push both ends toward the center: the slit opens, then flatten it into a booklet.",
          "Choose a topic: your pet, a recipe, a guide to your town or a story.",
          "Fill the cover and the seven pages with drawings and short texts."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same small folded zine booklet with a doodled cover, standing slightly open on the table beside markers",
      "promptsEtapes": [
        "hands folding a sheet of white paper into eighths and creasing it",
        "hands cutting a slit in the middle of the folded paper with round-tip scissors",
        "hands pushing the ends of the paper together so the slit opens into a booklet",
        "hands flattening the folded paper into a small eight-page zine",
        "a hand drawing doodles on the pages of the zine, any writing shown as abstract unreadable marks"
      ],
      "imagesEtapes": [
        "assets/creations/fanzine/etape-1.webp",
        "assets/creations/fanzine/etape-2.webp",
        "assets/creations/fanzine/etape-3.webp",
        "assets/creations/fanzine/etape-4.webp",
        "assets/creations/fanzine/etape-5.webp"
      ]
    },
    {
      "id": "faux-instantanes",
      "image": "assets/creations/faux-instantanes/resultat.webp",
      "titre": "Cadres façon photo instantanée",
      "type": "Histoires et photos",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "bristol",
        "règle",
        "crayon",
        "ciseaux",
        "photos imprimées",
        "colle",
        "feutres",
        "ficelle",
        "pinces à linge"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Tes photos préférées dans des cadres blancs avec une bande pour écrire un souvenir.",
      "etapes": [
        "Découpe des rectangles de bristol blanc de 9 × 11 cm.",
        "Colle une photo carrée de 7,5 cm en haut, avec la même marge sur les côtés.",
        "Laisse la grande bande blanche du bas libre pour écrire.",
        "Écris un mot, une date ou un lieu sur la bande, et ajoute un petit dessin.",
        "Accroche tes cadres sur une ficelle avec des pinces à linge."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Instant photo frames",
        "description": "Your favorite photos in white frames with a strip to write a memory.",
        "etapes": [
          "Cut 9 × 11 cm rectangles of white card stock.",
          "Glue a 7.5 cm square photo at the top, with the same margin on each side.",
          "Leave the wide white strip at the bottom free for writing.",
          "Write a word, a date or a place on the strip and add a little drawing.",
          "Hang your frames on a string with clothespins."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same row of white instant-photo style frames with colorful landscape photos, hanging on a string with wooden clothespins above a desk",
      "promptsEtapes": [
        "hands cutting white card stock rectangles with round-tip scissors, a ruler beside them",
        "hands gluing a square printed photo of a beach near the top of a white card frame",
        "a hand smoothing the photo, the wide white strip left free at the bottom",
        "a hand writing on the bottom strip with a marker, the writing shown as abstract unreadable marks",
        "hands clipping the photo frames onto a string with wooden clothespins"
      ],
      "imagesEtapes": [
        "assets/creations/faux-instantanes/etape-1.webp",
        "assets/creations/faux-instantanes/etape-2.webp",
        "assets/creations/faux-instantanes/etape-3.webp",
        "assets/creations/faux-instantanes/etape-4.webp",
        "assets/creations/faux-instantanes/etape-5.webp"
      ]
    },
    {
      "id": "bracelet-morse",
      "image": "assets/creations/bracelet-morse/resultat.webp",
      "titre": "Bracelet message en morse",
      "type": "Bijoux",
      "duree": 25,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "fil élastique",
        "perles",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un bracelet qui cache un mot secret, écrit en perles avec l’alphabet morse.",
      "etapes": [
        "Choisis un mot court, comme un prénom ou « ami ».",
        "Cherche chaque lettre en morse : un point est une petite perle ronde, un trait une perle longue. Exemple : AMI = ·– / –– / ··",
        "Enfile les perles lettre par lettre, avec une perle d’une autre couleur entre deux lettres.",
        "Complète des deux côtés avec des perles neutres jusqu’à la taille de ton poignet.",
        "Fais un double nœud serré et cache-le dans une perle."
      ],
      "securite": "Range les perles loin des tout-petits.",
      "en": {
        "titre": "Morse code message bracelet",
        "description": "A bracelet that hides a secret word, written in beads with Morse code.",
        "etapes": [
          "Choose a short word, like a name or “friend”.",
          "Look up each letter in Morse code: a dot is a small round bead, a dash a long bead. Example: AMI = ·– / –– / ··",
          "Thread the beads letter by letter, with a bead of another color between two letters.",
          "Fill both sides with plain beads up to the size of your wrist.",
          "Tie a tight double knot and hide it inside a bead."
        ],
        "securite": "Keep beads away from little children."
      },
      "promptImage": "the same elastic bracelet of small round and long tube beads with colored separator beads, lying in a coil on the table",
      "promptsEtapes": [
        "hands choosing small round beads and long tube beads in separate little pots",
        "hands threading a small round bead and a long tube bead onto elastic cord",
        "hands adding a coral separator bead between two bead letters",
        "hands adding plain beads on both sides and measuring the bracelet around a wrist",
        "hands tying a double knot in the elastic bracelet"
      ],
      "imagesEtapes": [
        "assets/creations/bracelet-morse/etape-1.webp",
        "assets/creations/bracelet-morse/etape-2.webp",
        "assets/creations/bracelet-morse/etape-3.webp",
        "assets/creations/bracelet-morse/etape-4.webp",
        "assets/creations/bracelet-morse/etape-5.webp"
      ]
    },
    {
      "id": "coussin-sans-couture",
      "image": "assets/creations/coussin-sans-couture/resultat.webp",
      "titre": "Coussin noué sans couture",
      "type": "Couture",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "tissu polaire",
        "règle",
        "ciseaux",
        "rembourrage"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un coussin tout doux fait de franges nouées, sans aiguille ni fil.",
      "etapes": [
        "Superpose deux carrés de tissu polaire de 40 cm.",
        "Découpe un carré de 8 cm dans chaque coin, à travers les deux épaisseurs.",
        "Coupe des franges de 8 cm de long tout autour, tous les 2,5 cm.",
        "Noue chaque frange du dessus avec celle du dessous, en double nœud, sur trois côtés.",
        "Remplis de rembourrage, puis noue les franges du dernier côté."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "No-sew knotted cushion",
        "description": "A soft cushion made of knotted fringes, with no needle or thread.",
        "etapes": [
          "Stack two 40 cm squares of fleece fabric.",
          "Cut an 8 cm square out of each corner, through both layers.",
          "Cut 8 cm long fringes all around, every 2.5 cm.",
          "Tie each top fringe to the one below it with a double knot, on three sides.",
          "Fill with stuffing, then knot the fringes on the last side."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same soft lavender and peach fleece knotted cushion with fringes all around, sitting on a bed",
      "promptsEtapes": [
        "hands smoothing two stacked squares of lavender and peach fleece fabric on the table",
        "hands cutting a small square out of the corner of the stacked fleece with round-tip scissors",
        "hands cutting fringes along the edge of the fleece",
        "hands tying the top and bottom fleece fringes together in double knots",
        "hands pushing stuffing into the open side of the knotted cushion"
      ],
      "imagesEtapes": [
        "assets/creations/coussin-sans-couture/etape-1.webp",
        "assets/creations/coussin-sans-couture/etape-2.webp",
        "assets/creations/coussin-sans-couture/etape-3.webp",
        "assets/creations/coussin-sans-couture/etape-4.webp",
        "assets/creations/coussin-sans-couture/etape-5.webp"
      ]
    },
    {
      "id": "sachet-lavande",
      "image": "assets/creations/sachet-lavande/resultat.webp",
      "titre": "Sachet de lavande",
      "type": "Couture",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "tissu en coton",
        "ciseaux",
        "aiguille à bout rond",
        "fil de coton",
        "lavande séchée",
        "ruban"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un petit sachet parfumé à glisser dans un tiroir ou sous un oreiller.",
      "etapes": [
        "Découpe deux carrés de tissu de 12 cm.",
        "Pose-les endroit contre endroit et couds trois côtés à points avant, à 1 cm du bord.",
        "Retourne le sachet sur l’endroit en poussant bien les coins.",
        "Remplis-le à moitié de lavande séchée.",
        "Ferme le haut en le serrant avec un ruban noué en joli nœud."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Pique l’aiguille loin de tes doigts et range-la dans sa boîte après. La lavande ne se mange pas.",
      "en": {
        "titre": "Lavender sachet",
        "description": "A little scented sachet to slip into a drawer or under a pillow.",
        "etapes": [
          "Cut two 12 cm squares of fabric.",
          "Place them right sides together and running-stitch three sides, 1 cm from the edge.",
          "Turn the sachet right side out, pushing out the corners.",
          "Fill it halfway with dried lavender.",
          "Close the top by gathering it with a ribbon tied in a pretty bow."
        ],
        "securite": "Use round-tip scissors. Point the needle away from your fingers and put it back in its box afterwards. Lavender is not for eating."
      },
      "promptImage": "the same small floral cotton lavender sachet tied with a lavender ribbon bow, resting on folded towels beside lavender sprigs",
      "promptsEtapes": [
        "hands cutting two squares of small floral cotton fabric with round-tip scissors",
        "hands sewing around three sides of the stacked fabric squares with a blunt needle",
        "hands turning the little fabric pouch right side out",
        "hands spooning dried lavender buds into the pouch",
        "hands tying a lavender ribbon bow around the top of the sachet"
      ],
      "imagesEtapes": [
        "assets/creations/sachet-lavande/etape-1.webp",
        "assets/creations/sachet-lavande/etape-2.webp",
        "assets/creations/sachet-lavande/etape-3.webp",
        "assets/creations/sachet-lavande/etape-4.webp",
        "assets/creations/sachet-lavande/etape-5.webp"
      ]
    },
    {
      "id": "jardin-zen",
      "image": "assets/creations/jardin-zen/resultat.webp",
      "titre": "Mini jardin zen",
      "type": "Déco",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "plateau",
        "sable",
        "galets",
        "bâtonnets en bois",
        "cure-dent",
        "colle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit jardin de sable où tracer des vagues pour se poser.",
      "etapes": [
        "Choisis un petit plateau ou un couvercle avec des bords.",
        "Verse 2 cm de sable fin et lisse-le avec la main.",
        "Fabrique un râteau : colle quatre cure-dents côte à côte au bout d’un bâtonnet, pointes vers le bas, et laisse sécher.",
        "Pose trois galets et trace autour des lignes droites ou des vagues avec le râteau.",
        "Lisse et change le dessin quand tu veux, pour te détendre."
      ],
      "securite": "Garde le sable loin des yeux. Lave-toi les mains après.",
      "en": {
        "titre": "Mini zen garden",
        "description": "A little sand garden to draw waves in and unwind.",
        "etapes": [
          "Choose a small tray or a lid with edges.",
          "Pour in 2 cm of fine sand and smooth it with your hand.",
          "Make a rake: glue four toothpicks side by side at the end of a craft stick, points down, and let it dry.",
          "Place three pebbles and draw straight lines or waves around them with the rake.",
          "Smooth it and change the pattern whenever you like, to relax."
        ],
        "securite": "Keep sand away from your eyes. Wash your hands afterwards."
      },
      "promptImage": "the same small wooden tray zen garden with raked wave patterns around three smooth gray pebbles and a tiny rake beside it",
      "promptsEtapes": [
        "hands placing a small wooden tray with edges on the table",
        "hands pouring fine pale sand into the tray and smoothing it",
        "hands gluing four toothpicks side by side to the end of a wooden craft stick",
        "hands placing three smooth pebbles in the sand and raking wavy lines around them",
        "a hand smoothing part of the sand to draw a new pattern"
      ],
      "imagesEtapes": [
        "assets/creations/jardin-zen/etape-1.webp",
        "assets/creations/jardin-zen/etape-2.webp",
        "assets/creations/jardin-zen/etape-3.webp",
        "assets/creations/jardin-zen/etape-4.webp",
        "assets/creations/jardin-zen/etape-5.webp"
      ]
    },
    {
      "id": "mini-gateaux-argile",
      "image": "assets/creations/mini-gateaux-argile/resultat.webp",
      "titre": "Mini pâtisseries en argile",
      "type": "Modelage",
      "duree": 40,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "argile autodurcissante",
        "cure-dent",
        "peinture acrylique",
        "pinceau"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "De petits gâteaux et macarons en argile, pour une dînette ou une étagère.",
      "etapes": [
        "Forme un petit cylindre d’argile de 2 cm pour le gâteau, et un disque plus fin pour la crème.",
        "Ondule le bord du disque avec le cure-dent et pose-le sur le cylindre, comme un glaçage qui coule.",
        "Roule une petite boule pour la cerise et de minuscules bâtonnets pour les vermicelles.",
        "Fais aussi un macaron : deux petits disques et un boudin fin entre les deux.",
        "Laisse sécher un jour, puis peins tes pâtisseries aux couleurs pastel."
      ],
      "securite": "Ces pâtisseries ne se mangent pas : garde-les loin des tout-petits. Lave-toi les mains après le modelage.",
      "en": {
        "titre": "Mini clay pastries",
        "description": "Little clay cakes and macarons, for a play kitchen or a shelf.",
        "etapes": [
          "Shape a small 2 cm clay cylinder for the cake and a thinner disc for the frosting.",
          "Make the edge of the disc wavy with the toothpick and lay it on the cylinder, like dripping frosting.",
          "Roll a little ball for the cherry and tiny sticks for the sprinkles.",
          "Make a macaron too: two small discs with a thin coil between them.",
          "Let them dry for a day, then paint your pastries in pastel colors."
        ],
        "securite": "These pastries are not for eating: keep them away from little children. Wash your hands after modeling."
      },
      "promptImage": "the same tiny painted clay cupcakes and pastel macarons arranged on a small plate on a shelf",
      "promptsEtapes": [
        "hands shaping a small cylinder of white air-dry clay",
        "hands laying a wavy clay frosting disc on top of the little cake",
        "hands rolling a tiny ball of clay for the cherry",
        "hands assembling a mini clay macaron from two discs and a thin coil",
        "hands painting the dry mini pastries in pink, mint and lavender"
      ],
      "imagesEtapes": [
        "assets/creations/mini-gateaux-argile/etape-1.webp",
        "assets/creations/mini-gateaux-argile/etape-2.webp",
        "assets/creations/mini-gateaux-argile/etape-3.webp",
        "assets/creations/mini-gateaux-argile/etape-4.webp",
        "assets/creations/mini-gateaux-argile/etape-5.webp"
      ]
    },
    {
      "id": "baton-de-pluie",
      "image": "assets/creations/baton-de-pluie/resultat.webp",
      "titre": "Bâton de pluie",
      "type": "Déco",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "rouleau en carton",
        "carton",
        "ruban adhésif",
        "papier aluminium",
        "riz",
        "papier",
        "feutres",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un instrument qui imite le bruit de la pluie quand on le retourne doucement.",
      "etapes": [
        "Prends un long rouleau en carton et ferme un bout avec un rond de carton scotché.",
        "Froisse une longue bande de papier aluminium en boudin et tords-la en spirale, comme un ressort.",
        "Glisse la spirale dans le rouleau : elle ralentira la chute des grains.",
        "Verse deux poignées de riz, puis ferme l’autre bout avec un second rond de carton et beaucoup de ruban adhésif.",
        "Habille le rouleau de papier décoré, puis retourne-le lentement pour écouter la pluie."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Vérifie que les deux bouts sont bien fermés avant de secouer.",
      "en": {
        "titre": "Rain stick",
        "description": "An instrument that sounds like rain when you turn it over slowly.",
        "etapes": [
          "Take a long cardboard tube and close one end with a taped cardboard circle.",
          "Scrunch a long strip of aluminum foil into a rope and twist it into a spiral, like a spring.",
          "Slide the spiral into the tube: it will slow the falling grains.",
          "Pour in two handfuls of rice, then close the other end with a second cardboard circle and lots of tape.",
          "Cover the tube with decorated paper, then turn it over slowly to listen to the rain."
        ],
        "securite": "Use round-tip scissors. Check that both ends are firmly closed before shaking."
      },
      "promptImage": "the same decorated cardboard rain stick wrapped in pastel patterned paper, lying on the table beside a few grains of rice",
      "promptsEtapes": [
        "hands taping a cardboard circle over one end of a long cardboard tube",
        "hands twisting a long rope of aluminum foil into a spiral",
        "hands sliding the foil spiral into the cardboard tube",
        "hands pouring rice into the tube from a small bowl",
        "hands wrapping the tube in pastel patterned paper"
      ],
      "imagesEtapes": [
        "assets/creations/baton-de-pluie/etape-1.webp",
        "assets/creations/baton-de-pluie/etape-2.webp",
        "assets/creations/baton-de-pluie/etape-3.webp",
        "assets/creations/baton-de-pluie/etape-4.webp",
        "assets/creations/baton-de-pluie/etape-5.webp"
      ]
    },
    {
      "id": "feux-artifice-rouleau",
      "image": "assets/creations/feux-artifice-rouleau/resultat.webp",
      "titre": "Feu d’artifice au rouleau",
      "type": "Dessin",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "rouleau en carton",
        "ciseaux",
        "gouache",
        "assiette en carton",
        "papier noir",
        "pinceau",
        "paillettes",
        "papier journal"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des bouquets de feu d’artifice tamponnés avec un rouleau en franges, pour le 14 Juillet ou un soir d’été.",
      "etapes": [
        "Découpe des franges de 3 cm tout autour d’un bout du rouleau, puis écarte-les vers l’extérieur comme une fleur.",
        "Verse un peu de gouache de deux ou trois couleurs vives dans une assiette en carton.",
        "Trempe les franges dans une couleur et tamponne sur le papier noir : chaque tampon fait une explosion.",
        "Tamponne d’autres couleurs à côté et par-dessus, puis trace de fines traînées vers le bas avec le pinceau.",
        "Saupoudre un peu de paillettes sur la peinture encore fraîche et laisse sécher à plat."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Protège la table avec du papier journal.",
      "en": {
        "titre": "Cardboard tube fireworks",
        "description": "Fireworks stamped with a fringed cardboard tube, for Bastille Day or a summer night.",
        "etapes": [
          "Cut 3 cm fringes all around one end of the tube, then spread them outward like a flower.",
          "Pour a little gouache in two or three bright colors onto a paper plate.",
          "Dip the fringes in one color and stamp on the black paper: each print is a burst.",
          "Stamp other colors next to and over it, then paint thin trails downward with the brush.",
          "Sprinkle a little glitter on the wet paint and leave it to dry flat."
        ],
        "securite": "Use round-tip scissors. Cover the table with newspaper."
      },
      "promptImage": "the same black paper sheet covered with colorful stamped firework bursts in pink, gold, lavender and turquoise, sparkling with glitter, propped against a vase on a shelf",
      "promptsEtapes": [
        "hands cutting 3 cm fringes all around one end of a cardboard tube with round-tip scissors, then spreading them out like a flower",
        "hands pouring small puddles of pink, gold and turquoise gouache onto a paper plate",
        "hands pressing the fringed tube end dipped in pink paint onto black paper, leaving a round burst print",
        "hands stamping more bursts in gold and turquoise next to the first one, then painting thin trails downward with a fine brush",
        "a hand sprinkling glitter over the wet painted fireworks on the black sheet"
      ],
      "imagesEtapes": [
        "assets/creations/feux-artifice-rouleau/etape-1.webp",
        "assets/creations/feux-artifice-rouleau/etape-2.webp",
        "assets/creations/feux-artifice-rouleau/etape-3.webp",
        "assets/creations/feux-artifice-rouleau/etape-4.webp",
        "assets/creations/feux-artifice-rouleau/etape-5.webp"
      ]
    },
    {
      "id": "peinture-coulee",
      "image": "assets/creations/peinture-coulee/resultat.webp",
      "titre": "Tableau en peinture coulée",
      "type": "Dessin",
      "duree": 30,
      "attente": 1440,
      "difficulte": "Facile",
      "materiel": [
        "peinture acrylique",
        "gobelet en carton",
        "eau",
        "carton",
        "bâtonnets en bois",
        "plateau",
        "papier journal"
      ],
      "cout": 1,
      "occasions": [],
      "description": "Des couleurs qui glissent et se mélangent toutes seules sur un carton : chaque tableau est unique.",
      "etapes": [
        "Couvre la table de papier journal, pose un gobelet retourné sur un plateau et un carré de carton de 15 cm dessus.",
        "Dans trois ou quatre gobelets, mélange chaque couleur d’acrylique avec un peu d’eau, jusqu’à ce qu’elle coule comme un yaourt à boire.",
        "Verse les couleurs l’une après l’autre dans un même gobelet, sans mélanger.",
        "Retourne vite ce gobelet au centre du carton, attends dix secondes, puis soulève-le : la peinture s’étale en cercles.",
        "Penche doucement le carton dans tous les sens pour que la peinture couvre les bords, puis laisse sécher une journée à plat."
      ],
      "securite": "Porte un vieux tee-shirt : l’acrylique ne part plus une fois sèche. Lave les gobelets et tes mains à l’eau tout de suite.",
      "en": {
        "titre": "Poured paint picture",
        "description": "Colors that slide and blend on their own over a piece of cardboard: every picture is unique.",
        "etapes": [
          "Cover the table with newspaper, set an upside-down cup on a tray and a 15 cm square of cardboard on top.",
          "In three or four cups, mix each acrylic color with a little water until it pours like drinkable yogurt.",
          "Pour the colors one after another into a single cup, without stirring.",
          "Quickly flip that cup onto the center of the cardboard, wait ten seconds, then lift it: the paint spreads in rings.",
          "Gently tilt the cardboard in every direction so the paint covers the edges, then leave it to dry flat for a day."
        ],
        "securite": "Wear an old T-shirt: acrylic paint will not wash out once dry. Rinse the cups and your hands with water straight away."
      },
      "promptImage": "the same square cardboard picture covered with swirling poured paint cells in lavender, peach, sage and white, standing on a small wooden easel on a shelf",
      "promptsEtapes": [
        "hands placing a square of cardboard on an upside-down paper cup set on a tray, newspaper covering the table",
        "hands stirring lavender acrylic paint with a little water in a paper cup with a wooden stick, cups of peach, sage and white paint nearby",
        "hands pouring peach, lavender, sage and white paints one after another into a single paper cup",
        "hands lifting the overturned cup from the center of the cardboard, layered paint spreading out in rings",
        "hands gently tilting the cardboard so the swirling paint flows to the edges and drips onto the tray"
      ],
      "imagesEtapes": [
        "assets/creations/peinture-coulee/etape-1.webp",
        "assets/creations/peinture-coulee/etape-2.webp",
        "assets/creations/peinture-coulee/etape-3.webp",
        "assets/creations/peinture-coulee/etape-4.webp",
        "assets/creations/peinture-coulee/etape-5.webp"
      ]
    },
    {
      "id": "carte-postale-aquarelle",
      "image": "assets/creations/carte-postale-aquarelle/resultat.webp",
      "titre": "Carte postale à l’aquarelle",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
        "ciseaux",
        "règle",
        "crayon",
        "ruban adhésif",
        "peinture aquarelle",
        "pinceau",
        "eau",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Peins un paysage de vacances et envoie-le pour de vrai à quelqu’un qui compte.",
      "etapes": [
        "Découpe un rectangle de bristol de 10 × 15 cm et scotche ses quatre bords sur la table.",
        "Trace au crayon, très légèrement, la ligne d’horizon et quelques formes : mer, plage, montagne ou ville.",
        "Mouille le ciel au pinceau, puis pose du bleu et du rose clair : laisse les couleurs se mélanger toutes seules.",
        "Quand c’est presque sec, peins la mer, le sable ou les collines, puis les petits détails : bateau, parasol, arbres.",
        "Retire doucement le ruban adhésif : un bord blanc net apparaît. Au dos, écris ton message à gauche et l’adresse à droite; un adulte t’aide pour le timbre."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Watercolor postcard",
        "description": "Paint a holiday landscape and really mail it to someone special.",
        "etapes": [
          "Cut a 10 × 15 cm rectangle of card stock and tape its four edges to the table.",
          "Very lightly pencil the horizon and a few shapes: sea, beach, mountain or town.",
          "Wet the sky with the brush, then add blue and pale pink: let the colors blend on their own.",
          "When it is almost dry, paint the sea, sand or hills, then small details: a boat, a parasol, trees.",
          "Gently peel off the tape: a crisp white border appears. On the back, write your message on the left and the address on the right; an adult helps with the stamp."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same small watercolor postcard of a pastel seaside landscape with a crisp white border, leaning against a seashell and a pair of sunglasses on a windowsill",
      "promptsEtapes": [
        "hands taping the four edges of a small rectangle of white card stock onto the table with tape",
        "a hand lightly sketching a horizon line and a small sailboat in pencil on the taped card",
        "a hand brushing wet pale blue and pink watercolor across the sky area, colors blending softly",
        "a hand painting a turquoise sea, a sandy beach and a tiny striped parasol on the postcard",
        "hands slowly peeling the tape off the painted postcard, revealing a clean white border"
      ],
      "imagesEtapes": [
        "assets/creations/carte-postale-aquarelle/etape-1.webp",
        "assets/creations/carte-postale-aquarelle/etape-2.webp",
        "assets/creations/carte-postale-aquarelle/etape-3.webp",
        "assets/creations/carte-postale-aquarelle/etape-4.webp",
        "assets/creations/carte-postale-aquarelle/etape-5.webp"
      ]
    },
    {
      "id": "album-vacances-accordeon",
      "image": "assets/creations/album-vacances-accordeon/resultat.webp",
      "titre": "Album de vacances en accordéon",
      "type": "Histoires et photos",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "bristol",
        "ciseaux",
        "règle",
        "colle",
        "ruban",
        "photos imprimées",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit album qui se déplie pour garder les photos, les tickets et les dessins de ton été.",
      "etapes": [
        "Découpe une longue bande de papier épais de 10 cm de haut (ou colle deux bandes bout à bout).",
        "Plie-la en accordéon tous les 10 cm, en marquant bien chaque pli.",
        "Découpe deux carrés de bristol un peu plus grands pour la couverture, et colle-les sur la première et la dernière page, un ruban pris dessous au dos.",
        "Colle une photo, un ticket ou un petit dessin sur chaque page, et ajoute un mot ou une date.",
        "Décore la couverture, replie l’album et ferme-le avec le ruban."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Accordion holiday album",
        "description": "A little fold-out album to keep the photos, tickets and drawings of your summer.",
        "etapes": [
          "Cut a long strip of thick paper 10 cm high (or glue two strips end to end).",
          "Fold it back and forth into an accordion every 10 cm, pressing each crease well.",
          "Cut two slightly bigger card squares for the cover and glue them onto the first and last pages, with a ribbon caught underneath at the back.",
          "Glue a photo, a ticket or a small drawing on each page, and add a word or a date.",
          "Decorate the cover, fold the album up and tie it closed with the ribbon."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same small accordion album standing open in a zigzag on a shelf, its pages showing landscape photos without people, tickets and little drawings, a ribbon trailing from the lavender cover",
      "promptsEtapes": [
        "hands cutting a long strip of thick cream paper 10 cm high with round-tip scissors",
        "hands folding the strip back and forth into an accordion, pressing each crease",
        "hands gluing a lavender card square onto the first page of the folded strip, a ribbon laid underneath",
        "hands gluing a small printed beach landscape photo without people and a ticket onto one of the accordion pages",
        "hands drawing small suns and waves on the album cover with a marker"
      ],
      "imagesEtapes": [
        "assets/creations/album-vacances-accordeon/etape-1.webp",
        "assets/creations/album-vacances-accordeon/etape-2.webp",
        "assets/creations/album-vacances-accordeon/etape-3.webp",
        "assets/creations/album-vacances-accordeon/etape-4.webp",
        "assets/creations/album-vacances-accordeon/etape-5.webp"
      ]
    },
    {
      "id": "coloriage-fonds-marins",
      "image": "assets/creations/coloriage-fonds-marins/resultat.webp",
      "titre": "Coloriage des fonds marins",
      "type": "Dessin",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "coloriage imprimé",
        "crayons de couleur",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un récif plein de poissons, de coraux, une tortue et une méduse à colorier.",
      "etapes": [
        "Touche « Télécharger le coloriage » et imprime la page.",
        "Commence par l’eau : un bleu clair en haut, un bleu plus profond vers le bas.",
        "Colorie le sable, les rochers et les algues, puis les coraux en roses et orangés.",
        "Donne des couleurs vives aux poissons, à la tortue et à la méduse, avec des dégradés sur les écailles.",
        "Laisse les bulles blanches, ajoute des petits points de lumière, puis affiche ton récif."
      ],
      "securite": "Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Under the sea coloring page",
        "description": "A reef full of fish and corals, with a turtle and a jellyfish to color.",
        "etapes": [
          "Tap “Download the coloring page” and print it.",
          "Start with the water: light blue at the top, deeper blue toward the bottom.",
          "Color the sand, rocks and seaweed, then the corals in pinks and oranges.",
          "Give bright colors to the fish, the turtle and the jellyfish, with shading on the scales.",
          "Leave the bubbles white, add little dots of light, then put your reef on display."
        ],
        "securite": "Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same underwater coloring page fully colored in soft blues, coral pinks and sage greens, pinned on a cork board",
      "promptsEtapes": [
        "a hand picking up the printed black and white underwater coloring page from a printer tray",
        "a hand coloring the water of the page in light and deeper blues with colored pencils",
        "a hand coloring the seaweed in green and the corals in pink and orange",
        "a hand coloring the sea turtle and the striped fish in turquoise and coral",
        "hands holding up the fully colored underwater page"
      ],
      "imagesEtapes": [
        "assets/creations/coloriage-fonds-marins/etape-1.webp",
        "assets/creations/coloriage-fonds-marins/etape-2.webp",
        "assets/creations/coloriage-fonds-marins/etape-3.webp",
        "assets/creations/coloriage-fonds-marins/etape-4.webp",
        "assets/creations/coloriage-fonds-marins/etape-5.webp"
      ],
      "coloriage": "assets/creations/coloriage-fonds-marins/coloriage.pdf"
    },
    {
      "id": "bateau-bois-flotte",
      "image": "assets/creations/bateau-bois-flotte/resultat.webp",
      "titre": "Bateau en bois flotté",
      "type": "Construction",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bois flotté",
        "ficelle",
        "bâton",
        "tissu en coton",
        "ciseaux",
        "colle",
        "pâte à modeler",
        "bassine"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit radeau à voile fait de bois ramassé sur la plage ou au bord de la rivière, qui flotte pour de vrai.",
      "etapes": [
        "Choisis trois ou quatre morceaux de bois flotté bien secs, à peu près de la même longueur.",
        "Pose-les côte à côte et attache-les ensemble aux deux bouts en passant la ficelle en huit entre les morceaux; termine par un double nœud.",
        "Découpe une voile en triangle dans le tissu et colle son grand côté le long d’un bâton bien droit : c’est le mât.",
        "Écrase une boule de pâte à modeler entre les deux morceaux du milieu et plante le mât dedans.",
        "Fais flotter ton bateau dans une bassine, ou au bord de l’eau avec un adulte."
      ],
      "securite": "Près de la mer ou d’une rivière, reste toujours avec un adulte. Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Driftwood boat",
        "description": "A little sailing raft made of wood picked up on the beach or by the river, which really floats.",
        "etapes": [
          "Choose three or four dry pieces of driftwood of roughly the same length.",
          "Lay them side by side and tie them together at both ends, weaving the string in figure eights between the pieces; finish with a double knot.",
          "Cut a triangular sail from the fabric and glue its long side along a straight stick: that is the mast.",
          "Squash a ball of modeling clay between the two middle pieces and push the mast into it.",
          "Float your boat in a basin, or at the water’s edge with an adult."
        ],
        "securite": "Near the sea or a river, always stay with an adult. Use round-tip scissors."
      },
      "promptImage": "the same little driftwood raft with a white and peach striped cloth sail floating in a shallow basin of water on the table, a few shells beside it",
      "promptsEtapes": [
        "hands laying out four pieces of pale driftwood of similar length side by side on the table",
        "hands tying the driftwood pieces together with string in figure-eight loops at one end",
        "hands gluing the long edge of a triangular peach striped cloth sail along a straight stick",
        "hands pushing the stick mast into a ball of modeling clay pressed between the middle driftwood pieces",
        "hands lowering the driftwood boat into a shallow basin of water"
      ],
      "imagesEtapes": [
        "assets/creations/bateau-bois-flotte/etape-1.webp",
        "assets/creations/bateau-bois-flotte/etape-2.webp",
        "assets/creations/bateau-bois-flotte/etape-3.webp",
        "assets/creations/bateau-bois-flotte/etape-4.webp",
        "assets/creations/bateau-bois-flotte/etape-5.webp"
      ]
    },
    {
      "id": "mobile-bois-flotte",
      "image": "assets/creations/mobile-bois-flotte/resultat.webp",
      "titre": "Mobile en bois flotté et coquillages",
      "type": "Déco",
      "duree": 45,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "bois flotté",
        "ficelle",
        "ciseaux",
        "perles",
        "coquillages"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un mobile qui bouge au vent, avec les trésors ramassés pendant les vacances.",
      "etapes": [
        "Choisis un long bâton de bois flotté pour le haut et attache une ficelle à ses deux bouts pour l’accrocher.",
        "Coupe quatre ou cinq ficelles de longueurs différentes, entre 20 et 40 cm.",
        "Sur chaque ficelle, enfile des perles et attache de petits morceaux de bois flotté ou des coquillages déjà percés, avec un double nœud.",
        "Noue les ficelles le long du bâton, en alternant les courtes et les longues.",
        "Suspends le mobile et fais glisser les nœuds jusqu’à ce qu’il tienne bien droit."
      ],
      "securite": "Utilise seulement des coquillages déjà percés, ou demande à un adulte de les percer. Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Driftwood and shell mobile",
        "description": "A mobile that sways in the breeze, with the treasures you collected on holiday.",
        "etapes": [
          "Choose a long driftwood stick for the top and tie a string to both ends to hang it.",
          "Cut four or five strings of different lengths, between 20 and 40 cm.",
          "On each string, thread beads and tie small driftwood pieces or shells that already have a hole, with a double knot.",
          "Knot the strings along the stick, alternating short and long ones.",
          "Hang the mobile and slide the knots until it hangs level."
        ],
        "securite": "Only use shells that already have a hole, or ask an adult to pierce them. Use round-tip scissors."
      },
      "promptImage": "the same driftwood mobile hanging by a bright window, strings of pastel beads, small pierced shells and driftwood pieces at different heights",
      "promptsEtapes": [
        "hands tying a string to both ends of a long pale driftwood stick",
        "hands cutting several pieces of string of different lengths with round-tip scissors",
        "hands threading pastel beads and a small pierced shell onto a string and tying a knot",
        "hands knotting the decorated strings along the driftwood stick, alternating short and long",
        "hands holding up the driftwood mobile by its hanging string and sliding a knot to balance it"
      ],
      "imagesEtapes": [
        "assets/creations/mobile-bois-flotte/etape-1.webp",
        "assets/creations/mobile-bois-flotte/etape-2.webp",
        "assets/creations/mobile-bois-flotte/etape-3.webp",
        "assets/creations/mobile-bois-flotte/etape-4.webp",
        "assets/creations/mobile-bois-flotte/etape-5.webp"
      ]
    },
    {
      "id": "tableau-sable-colore",
      "image": "assets/creations/tableau-sable-colore/resultat.webp",
      "titre": "Tableau en sable coloré",
      "type": "Déco",
      "duree": 40,
      "attente": 60,
      "difficulte": "Facile",
      "materiel": [
        "sable",
        "colorant alimentaire",
        "bol",
        "cuillère en plastique",
        "carton",
        "crayon",
        "colle",
        "papier journal"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un dessin tout en sable de couleur, qui brille un peu à la lumière.",
      "etapes": [
        "Dans des bols, mélange du sable fin avec quelques gouttes de colorant, une couleur par bol, puis étale-le sur du papier journal pour qu’il sèche une heure.",
        "Dessine une forme simple au crayon sur le carton : un poisson, un soleil, un coquillage.",
        "Étale de la colle sur une seule zone du dessin à la fois.",
        "Saupoudre le sable d’une couleur avec la cuillère, appuie doucement, puis penche le carton pour faire tomber le surplus sur le journal.",
        "Recommence zone par zone avec les autres couleurs, puis laisse sécher à plat."
      ],
      "securite": "Le colorant tache : mets un vieux tee-shirt et lave-toi les mains après. Protège la table avec du papier journal.",
      "en": {
        "titre": "Colored sand picture",
        "description": "A drawing made entirely of colored sand, which glitters a little in the light.",
        "etapes": [
          "In bowls, mix fine sand with a few drops of food coloring, one color per bowl, then spread it on newspaper to dry for an hour.",
          "Pencil a simple shape on the cardboard: a fish, a sun, a shell.",
          "Spread glue over just one area of the drawing at a time.",
          "Sprinkle one color of sand with the spoon, press gently, then tilt the card so the extra sand falls onto the newspaper.",
          "Repeat area by area with the other colors, then leave it to dry flat."
        ],
        "securite": "Food coloring stains: wear an old T-shirt and wash your hands afterwards. Cover the table with newspaper."
      },
      "promptImage": "the same cardboard picture of a fish made of colored sand in turquoise, coral and yellow, propped against a wall on a shelf next to a small bowl of leftover sand",
      "promptsEtapes": [
        "hands stirring fine sand with a few drops of blue food coloring in a small bowl, bowls of pink and yellow sand drying on newspaper nearby",
        "a hand drawing a simple fish outline in pencil on a piece of cardboard",
        "a hand spreading white glue inside the tail of the drawn fish",
        "a hand sprinkling turquoise sand with a plastic spoon over the glued tail, then tilting the card so the extra sand falls onto newspaper",
        "hands sprinkling coral sand on the fish body, the tail already turquoise"
      ],
      "imagesEtapes": [
        "assets/creations/tableau-sable-colore/etape-1.webp",
        "assets/creations/tableau-sable-colore/etape-2.webp",
        "assets/creations/tableau-sable-colore/etape-3.webp",
        "assets/creations/tableau-sable-colore/etape-4.webp",
        "assets/creations/tableau-sable-colore/etape-5.webp"
      ]
    },
    {
      "id": "chasse-au-tresor",
      "image": "assets/creations/chasse-au-tresor/resultat.webp",
      "titre": "Chasse au trésor à la maison",
      "type": "Jeux",
      "duree": 45,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "feutres",
        "ciseaux",
        "boîte à chaussures",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une carte, des indices dessinés et un trésor caché : prépare une chasse pour tes amis ou ta famille.",
      "etapes": [
        "Choisis cinq cachettes dans la maison ou le jardin et note-les dans l’ordre sur une feuille.",
        "Pour chaque cachette, dessine un indice sur un petit papier : un rébus, une devinette ou un dessin de l’endroit.",
        "Plie chaque indice et cache-le dans la cachette précédente; garde le premier pour le donner au départ.",
        "Décore une petite boîte, mets-y le trésor (un dessin, un petit objet, une surprise) et cache-la au dernier endroit.",
        "Dessine une carte façon vieux parchemin pour annoncer la chasse, puis lance le jeu !"
      ],
      "securite": "Choisis des cachettes sans danger : pas en hauteur, pas près du four ni des prises électriques.",
      "en": {
        "titre": "Treasure hunt at home",
        "description": "A map, picture clues and a hidden treasure: set up a hunt for your friends or family.",
        "etapes": [
          "Choose five hiding places in the house or garden and list them in order on a sheet.",
          "For each hiding place, draw a clue on a small piece of paper: a rebus, a riddle or a drawing of the spot.",
          "Fold each clue and hide it in the previous hiding place; keep the first one to hand out at the start.",
          "Decorate a small box, put the treasure inside (a drawing, a small object, a surprise) and hide it in the last spot.",
          "Draw an old-parchment-style map to announce the hunt, then start the game!"
        ],
        "securite": "Pick safe hiding places: nothing high up, nowhere near the oven or electrical outlets."
      },
      "promptImage": "the same small decorated treasure box tied with a ribbon, open to show little wrapped surprises, next to a hand-drawn treasure map and folded clue papers on a rug",
      "promptsEtapes": [
        "a hand writing a short list as unreadable marks on a sheet of paper, a pencil case nearby",
        "hands drawing small picture clues on little squares of paper with markers",
        "hands slipping a folded paper clue under a flowerpot on a shelf",
        "hands placing small wrapped surprises into a decorated shoebox",
        "hands drawing a treasure map with a dotted path and a cross on paper with tea-colored edges"
      ],
      "imagesEtapes": [
        "assets/creations/chasse-au-tresor/etape-1.webp",
        "assets/creations/chasse-au-tresor/etape-2.webp",
        "assets/creations/chasse-au-tresor/etape-3.webp",
        "assets/creations/chasse-au-tresor/etape-4.webp",
        "assets/creations/chasse-au-tresor/etape-5.webp"
      ]
    },
    {
      "id": "bracelet-amitie-double",
      "image": "assets/creations/bracelet-amitie-double/resultat.webp",
      "titre": "Bracelets de l’amitié en double",
      "type": "Bijoux",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "fil de coton",
        "ciseaux",
        "ruban adhésif",
        "règle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Deux bracelets tressés aux mêmes couleurs : un pour toi, un pour ton ami.",
      "etapes": [
        "Choisis trois couleurs de fil et coupe, pour chaque bracelet, deux brins de 60 cm de chaque couleur.",
        "Réunis les six brins d’un bracelet, fais un nœud à 8 cm du bout et scotche ce bout sur la table.",
        "Groupe les brins par couleur et tresse : le groupe de gauche passe au milieu, puis celui de droite, et ainsi de suite, en serrant bien.",
        "Quand la tresse fait le tour du poignet, fais un nœud et coupe en laissant 8 cm de fils.",
        "Fais le deuxième bracelet avec les mêmes couleurs, puis attachez-vous vos bracelets l’un à l’autre."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Matching friendship bracelets",
        "description": "Two braided bracelets in the same colors: one for you, one for your friend.",
        "etapes": [
          "Choose three thread colors and, for each bracelet, cut two 60 cm strands of each color.",
          "Gather the six strands of one bracelet, tie a knot 8 cm from the end and tape that end to the table.",
          "Group the strands by color and braid: the left group goes to the middle, then the right one, and so on, pulling tight.",
          "When the braid goes around a wrist, tie a knot and cut, leaving 8 cm of thread.",
          "Make the second bracelet in the same colors, then tie your bracelets on each other."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same two matching braided friendship bracelets in lavender, peach and sage thread lying side by side on a folded cotton napkin",
      "promptsEtapes": [
        "hands measuring and cutting lengths of lavender, peach and sage cotton thread with round-tip scissors",
        "hands tying a knot at the top of six threads and taping it to the table",
        "hands braiding three colored groups of threads, the braid already a few centimeters long",
        "hands tying a knot at the end of the finished braid and trimming the threads",
        "hands holding two matching braided bracelets side by side"
      ],
      "imagesEtapes": [
        "assets/creations/bracelet-amitie-double/etape-1.webp",
        "assets/creations/bracelet-amitie-double/etape-2.webp",
        "assets/creations/bracelet-amitie-double/etape-3.webp",
        "assets/creations/bracelet-amitie-double/etape-4.webp",
        "assets/creations/bracelet-amitie-double/etape-5.webp"
      ]
    },
    {
      "id": "poisson-origami",
      "image": "assets/creations/poisson-origami/resultat.webp",
      "titre": "Poisson en origami",
      "type": "Origami",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier origami",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit poisson plié en quelques minutes, à faire nager sur une carte ou une guirlande.",
      "etapes": [
        "Pose le carré en losange, couleur dessous, plie-le en deux de gauche à droite pour marquer le milieu, puis déplie.",
        "Plie les deux bords du haut vers la ligne du milieu : tu obtiens une forme de cerf-volant.",
        "Plie la grande pointe du bas vers le haut, jusqu’au sommet : c’est le corps du poisson.",
        "Replie cette pointe vers le bas, en la laissant dépasser de 3 cm sous le bord : c’est la queue.",
        "Retourne le poisson, tourne-le sur le côté, puis dessine un œil, des écailles et des bulles."
      ],
      "securite": "Aucun danger particulier : plie sur une table bien plate.",
      "en": {
        "titre": "Origami fish",
        "description": "A little fish folded in a few minutes, to swim across a card or a garland.",
        "etapes": [
          "Place the square as a diamond, colored side down, fold it in half left to right to mark the middle, then unfold.",
          "Fold the two top edges to the middle line: you get a kite shape.",
          "Fold the long bottom point up to the top: that is the fish’s body.",
          "Fold that point back down so it sticks out 3 cm below the edge: that is the tail.",
          "Turn the fish over, turn it on its side, then draw an eye, scales and bubbles."
        ],
        "securite": "No particular danger: fold on a flat table."
      },
      "promptImage": "the same three small turquoise, coral and lavender origami fish swimming across a pale blue card propped on a shelf, little drawn bubbles around them",
      "promptsEtapes": [
        "hands folding a square of turquoise origami paper in half along the diagonal to mark the middle crease, then unfolding it",
        "hands folding the two top edges of the paper diamond to the center line, making a kite shape",
        "hands folding the long bottom point of the kite up to the top",
        "hands folding the point back down so it sticks out below the edge as a tail",
        "a hand drawing an eye and scales on the finished paper fish with a marker"
      ],
      "imagesEtapes": [
        "assets/creations/poisson-origami/etape-1.webp",
        "assets/creations/poisson-origami/etape-2.webp",
        "assets/creations/poisson-origami/etape-3.webp",
        "assets/creations/poisson-origami/etape-4.webp",
        "assets/creations/poisson-origami/etape-5.webp"
      ]
    },
    {
      "id": "fleur-lotus-origami",
      "image": "assets/creations/fleur-lotus-origami/resultat.webp",
      "titre": "Fleur de lotus en origami",
      "type": "Origami",
      "duree": 25,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "papier origami"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une fleur aux pétales en couronne qui s’ouvre comme par magie quand on tire dessous.",
      "etapes": [
        "Prends un grand carré (20 cm) et plie les quatre coins vers le centre.",
        "Recommence avec le nouveau carré : plie encore les quatre coins vers le centre.",
        "Une troisième fois, plie les quatre coins vers le centre et appuie bien sur les plis.",
        "Retourne le carré et plie encore les quatre coins vers le centre, en le tenant avec un doigt.",
        "Par-dessous, tire doucement chaque pointe vers l’extérieur et vers le haut : les pétales s’ouvrent, rangée par rangée."
      ],
      "securite": "Aucun danger particulier : prends ton temps pour bien marquer chaque pli.",
      "en": {
        "titre": "Origami lotus flower",
        "description": "A flower with a crown of petals that opens as if by magic when you pull underneath.",
        "etapes": [
          "Take a large 20 cm square and fold the four corners to the center.",
          "Do it again with the new square: fold the four corners to the center again.",
          "A third time, fold the four corners to the center and press the creases firmly.",
          "Turn the square over and fold the four corners to the center once more, holding it with one finger.",
          "From underneath, gently pull each point outward and upward: the petals open, row by row."
        ],
        "securite": "No particular danger: take your time to crease each fold well."
      },
      "promptImage": "the same pink and lavender origami lotus flower with open layered petals sitting in a shallow ceramic dish on a bedside table",
      "promptsEtapes": [
        "hands folding the four corners of a large pink paper square to the center",
        "hands folding the four corners of the smaller square to the center a second time",
        "hands pressing the creases after folding the corners to the center a third time",
        "hands folding the four corners to the center on the back of the square, a finger holding the middle",
        "hands pulling a pointed flap from underneath outward, the first lotus petals opening"
      ],
      "imagesEtapes": [
        "assets/creations/fleur-lotus-origami/etape-1.webp",
        "assets/creations/fleur-lotus-origami/etape-2.webp",
        "assets/creations/fleur-lotus-origami/etape-3.webp",
        "assets/creations/fleur-lotus-origami/etape-4.webp",
        "assets/creations/fleur-lotus-origami/etape-5.webp"
      ]
    },
    {
      "id": "chat-origami",
      "image": "assets/creations/chat-origami/resultat.webp",
      "titre": "Tête de chat en origami",
      "type": "Origami",
      "duree": 10,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier origami",
        "feutres",
        "colle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une petite tête de chat aux grandes oreilles, à coller sur une carte ou un marque-page.",
      "etapes": [
        "Plie le carré en deux en diagonale pour faire un triangle, puis pose-le pointe vers le haut.",
        "Plie-le en deux de gauche à droite pour marquer le milieu, puis déplie.",
        "Plie les deux coins du bas vers le haut, en biais, pour qu’ils dépassent au-dessus de chaque côté de la pointe : ce sont les oreilles.",
        "Rabats la pointe du haut vers l’arrière pour que le dessus de la tête soit droit, puis la pointe du bas un peu vers l’arrière pour le menton.",
        "Dessine les yeux, le nez, la bouche et les moustaches, et colle ta tête de chat sur une carte ou un marque-page."
      ],
      "securite": "Aucun danger particulier : rebouche bien les feutres.",
      "en": {
        "titre": "Origami cat face",
        "description": "A little cat face with big ears, to glue on a card or a bookmark.",
        "etapes": [
          "Fold the square in half diagonally to make a triangle, then lay it point up.",
          "Fold it in half left to right to mark the middle, then unfold.",
          "Fold the two bottom corners up at an angle so they stick out above, on each side of the point: these are the ears.",
          "Fold the top point back so the top of the head is straight, then fold the bottom point back a little for the chin.",
          "Draw the eyes, nose, mouth and whiskers, and glue your cat face on a card or a bookmark."
        ],
        "securite": "No particular danger: put the caps back on the markers."
      },
      "promptImage": "the same peach origami cat face with drawn eyes and whiskers glued on a lavender greeting card standing open on a desk",
      "promptsEtapes": [
        "hands folding a square of peach origami paper in half diagonally into a triangle",
        "hands folding the triangle in half and unfolding it to mark the middle crease",
        "hands folding the two bottom corners up at an angle so they stick out like ears above the top",
        "hands folding the top point and the bottom point backward to shape the cat head",
        "a hand drawing eyes and whiskers on the paper cat face with a fine marker"
      ],
      "imagesEtapes": [
        "assets/creations/chat-origami/etape-1.webp",
        "assets/creations/chat-origami/etape-2.webp",
        "assets/creations/chat-origami/etape-3.webp",
        "assets/creations/chat-origami/etape-4.webp",
        "assets/creations/chat-origami/etape-5.webp"
      ]
    },
    {
      "id": "tee-shirt-pochoir",
      "image": "assets/creations/tee-shirt-pochoir/resultat.webp",
      "titre": "Tee-shirt au pochoir",
      "type": "Couture",
      "duree": 45,
      "attente": 1440,
      "difficulte": "Moyen",
      "materiel": [
        "tee-shirt",
        "carton",
        "papier",
        "crayon",
        "ciseaux",
        "peinture textile",
        "éponge",
        "fer à repasser"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un tee-shirt décoré d’une étoile, d’un cœur ou d’une feuille, tamponné à l’éponge.",
      "etapes": [
        "Lave et sèche le tee-shirt, puis glisse un carton à l’intérieur pour que la peinture ne traverse pas.",
        "Plie un papier épais en deux et dessine la moitié d’une forme contre le pli : une étoile, un cœur, une feuille.",
        "Découpe la forme en partant du pli, puis déplie : le trou au milieu du papier est ton pochoir.",
        "Pose le pochoir sur le tee-shirt, tiens-le bien et tamponne la peinture textile avec un morceau d’éponge, du bord vers le centre, sans frotter.",
        "Retire le pochoir doucement, laisse sécher une journée, puis un adulte repasse l’envers pour fixer la peinture."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Le repassage est fait par un adulte.",
      "en": {
        "titre": "Stenciled T-shirt",
        "description": "A T-shirt decorated with a star, a heart or a leaf, dabbed on with a sponge.",
        "etapes": [
          "Wash and dry the T-shirt, then slide a piece of cardboard inside so the paint does not go through.",
          "Fold a sheet of thick paper in half and draw half a shape against the fold: a star, a heart, a leaf.",
          "Cut out the shape starting from the fold, then unfold: the hole in the middle of the paper is your stencil.",
          "Lay the stencil on the T-shirt, hold it firmly and dab fabric paint with a piece of sponge, from the edge toward the center, without rubbing.",
          "Lift the stencil off gently, leave it to dry for a day, then an adult irons the back to set the paint."
        ],
        "securite": "Use round-tip scissors. An adult does the ironing."
      },
      "promptImage": "the same white T-shirt hanging on a wooden hanger against a pale wall, a lavender sponge-printed star on the chest",
      "promptsEtapes": [
        "hands sliding a piece of cardboard inside a flat white T-shirt on the table",
        "a hand drawing half a star against the fold of a folded sheet of thick paper",
        "hands unfolding the paper after cutting, showing a star-shaped hole in the middle",
        "a hand dabbing lavender fabric paint with a small sponge through the paper stencil laid on the T-shirt",
        "hands lifting the paper stencil off the T-shirt, revealing a crisp lavender star"
      ],
      "imagesEtapes": [
        "assets/creations/tee-shirt-pochoir/etape-1.webp",
        "assets/creations/tee-shirt-pochoir/etape-2.webp",
        "assets/creations/tee-shirt-pochoir/etape-3.webp",
        "assets/creations/tee-shirt-pochoir/etape-4.webp",
        "assets/creations/tee-shirt-pochoir/etape-5.webp"
      ]
    },
    {
      "id": "serre-tete-fleuri",
      "image": "assets/creations/serre-tete-fleuri/resultat.webp",
      "titre": "Serre-tête fleuri",
      "type": "Accessoire",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "serre-tête",
        "ruban",
        "colle",
        "papier de soie",
        "fil de fer souple",
        "ciseaux"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Un serre-tête entouré de ruban et décoré de fleurs en papier de soie, pour une fête d’été.",
      "etapes": [
        "Enroule le ruban autour du serre-tête en serrant bien, et colle le bout à chaque extrémité.",
        "Pour une fleur, empile quatre carrés de papier de soie de 10 cm et plie-les ensemble en accordéon.",
        "Serre le milieu avec un petit fil de fer souple, arrondis les deux bouts aux ciseaux, puis écarte les couches une à une.",
        "Fabrique trois à cinq fleurs de couleurs et de tailles différentes.",
        "Attache les fleurs sur le côté du serre-tête en enroulant leur fil de fer autour, et cache les fils sous un petit bout de ruban collé."
      ],
      "securite": "Replie bien les bouts du fil de fer pour qu’ils ne piquent pas. Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Flower headband",
        "description": "A ribbon-wrapped headband decorated with tissue paper flowers, for a summer party.",
        "etapes": [
          "Wrap the ribbon tightly around the headband and glue the end at each tip.",
          "For one flower, stack four 10 cm squares of tissue paper and fold them together into an accordion.",
          "Tie the middle with a small piece of soft wire, round both ends with scissors, then pull the layers apart one by one.",
          "Make three to five flowers in different colors and sizes.",
          "Attach the flowers on one side of the headband by twisting their wire around it, and hide the wires under a small piece of glued ribbon."
        ],
        "securite": "Fold the wire ends in well so they do not poke. Use round-tip scissors."
      },
      "promptImage": "the same lavender ribbon-wrapped headband with a cluster of pink, peach and cream tissue paper flowers on one side, resting on a folded scarf on a dresser",
      "promptsEtapes": [
        "hands wrapping a lavender ribbon tightly around a plain headband",
        "hands folding a stack of pink tissue paper squares together into an accordion",
        "hands fluffing the layers of a tissue paper flower apart, a small wire twisted around its middle",
        "several finished tissue paper flowers in pink, peach and cream lined up on the table next to the headband",
        "hands twisting the wire of a tissue flower around the side of the headband"
      ],
      "imagesEtapes": [
        "assets/creations/serre-tete-fleuri/etape-1.webp",
        "assets/creations/serre-tete-fleuri/etape-2.webp",
        "assets/creations/serre-tete-fleuri/etape-3.webp",
        "assets/creations/serre-tete-fleuri/etape-4.webp",
        "assets/creations/serre-tete-fleuri/etape-5.webp"
      ]
    },
    {
      "id": "bijou-de-sac",
      "image": "assets/creations/bijou-de-sac/resultat.webp",
      "titre": "Bijou de sac en perles et pompons",
      "type": "Bijoux",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "anneau de porte-clé",
        "ruban",
        "fil de coton",
        "perles",
        "pompons",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une breloque colorée à accrocher à ton sac, ta trousse ou ta valise de vacances.",
      "etapes": [
        "Coupe trois rubans ou fils de 30 cm et plie-les en deux.",
        "Passe la boucle dans l’anneau, glisse les bouts dans la boucle et serre : c’est un nœud en tête d’alouette.",
        "Enfile des perles sur chaque brin, et fais un nœud sous la dernière perle pour qu’elles tiennent.",
        "Noue un pompon au bout d’un brin et une perle plus grosse au bout d’un autre.",
        "Coupe les bouts qui dépassent et accroche le bijou à la fermeture de ton sac."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Garde les petites perles loin des tout-petits.",
      "en": {
        "titre": "Bead and pompom bag charm",
        "description": "A colorful charm to hang on your bag, pencil case or holiday suitcase.",
        "etapes": [
          "Cut three 30 cm ribbons or threads and fold them in half.",
          "Pass the loop through the ring, slip the ends through the loop and pull: that is a lark’s head knot.",
          "Thread beads onto each strand and tie a knot under the last bead so they stay on.",
          "Tie a pompom to the end of one strand and a bigger bead to the end of another.",
          "Trim the loose ends and hang the charm on your bag’s zipper."
        ],
        "securite": "Use round-tip scissors. Keep small beads away from toddlers."
      },
      "promptImage": "the same bag charm with a key ring, pastel ribbons, beads and a fluffy peach pompom hanging from the zipper of a canvas backpack",
      "promptsEtapes": [
        "hands cutting three lengths of pastel ribbon with round-tip scissors",
        "hands pulling ribbons through a key ring in a lark's head knot",
        "hands threading pastel beads onto one of the ribbon strands",
        "hands tying a fluffy peach pompom to the end of a strand",
        "hands clipping the finished bag charm onto the zipper of a canvas backpack"
      ],
      "imagesEtapes": [
        "assets/creations/bijou-de-sac/etape-1.webp",
        "assets/creations/bijou-de-sac/etape-2.webp",
        "assets/creations/bijou-de-sac/etape-3.webp",
        "assets/creations/bijou-de-sac/etape-4.webp",
        "assets/creations/bijou-de-sac/etape-5.webp"
      ]
    },
    {
      "id": "portrait-aveugle",
      "image": "assets/creations/portrait-aveugle/resultat.webp",
      "titre": "Portraits à l’aveugle",
      "type": "Dessin",
      "duree": 15,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "feutres",
        "crayons de couleur"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Dessine ton ami sans regarder ta feuille : des portraits étonnants et des fous rires garantis.",
      "etapes": [
        "Installez-vous face à face, chacun avec une feuille et un feutre.",
        "Lancez un minuteur d’une minute.",
        "Regarde seulement le visage de ton ami et dessine-le sans jamais regarder ta feuille ni lever le feutre.",
        "Quand le temps est fini, montrez vos dessins et cherchez ce qui ressemble le plus !",
        "Recommencez avec deux minutes, avec l’autre main ou les yeux fermés, puis colorie ton portrait préféré."
      ],
      "securite": "Aucun danger : rebouche bien les feutres.",
      "en": {
        "titre": "Blind contour portraits",
        "description": "Draw your friend without looking at your paper: surprising portraits and plenty of giggles.",
        "etapes": [
          "Sit face to face, each with a sheet of paper and a marker.",
          "Start a one-minute timer.",
          "Look only at your friend’s face and draw it without ever looking at your paper or lifting the marker.",
          "When time is up, show your drawings and find what looks most alike!",
          "Go again with two minutes, with your other hand or with your eyes closed, then color your favorite portrait."
        ],
        "securite": "No danger: put the caps back on the markers."
      },
      "promptImage": "the same two funny one-line blind contour portrait drawings, one colored with pencils, pinned side by side on a cork board",
      "promptsEtapes": [
        "two sheets of paper and two markers laid out on opposite sides of the table, two hands ready",
        "a hand starting a small kitchen timer on the table next to a sheet of paper",
        "a hand drawing a continuous wobbly line portrait on paper, the marker never lifting",
        "two hands holding up their funny one-line portrait drawings side by side",
        "a hand coloring one of the line portraits with colored pencils"
      ],
      "imagesEtapes": [
        "assets/creations/portrait-aveugle/etape-1.webp",
        "assets/creations/portrait-aveugle/etape-2.webp",
        "assets/creations/portrait-aveugle/etape-3.webp",
        "assets/creations/portrait-aveugle/etape-4.webp",
        "assets/creations/portrait-aveugle/etape-5.webp"
      ]
    },
    {
      "id": "invitation-pyjama",
      "image": "assets/creations/invitation-pyjama/resultat.webp",
      "titre": "Invitation pyjama party",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
        "crayon",
        "ciseaux",
        "papier",
        "colle",
        "feutres",
        "enveloppe"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des cartes en forme de haut de pyjama pour inviter tes amis à dormir à la maison.",
      "etapes": [
        "Plie un bristol en deux; dessine un haut de pyjama avec ses manches, les épaules sur le pli, puis découpe sans couper le pli.",
        "Découpe un petit col dans du papier et colle-le en haut.",
        "Dessine des boutons, une poche et des motifs : étoiles, lunes, rayures.",
        "À l’intérieur, écris le jour, l’heure, l’adresse et ce qu’il faut apporter : sac de couchage, oreiller, doudou.",
        "Fais une invitation par ami et glisse chacune dans une enveloppe décorée d’une lune."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Demande d’abord l’accord des adultes avant d’inviter.",
      "en": {
        "titre": "Pajama party invitation",
        "description": "Cards shaped like pajama tops to invite your friends for a sleepover.",
        "etapes": [
          "Fold a sheet of card stock in half; draw a pajama top with sleeves, shoulders on the fold, then cut without cutting the fold.",
          "Cut a small collar from paper and glue it at the top.",
          "Draw buttons, a pocket and patterns: stars, moons, stripes.",
          "Inside, write the day, the time, the address and what to bring: sleeping bag, pillow, cuddly toy.",
          "Make one invitation per friend and slip each into an envelope decorated with a moon."
        ],
        "securite": "Use round-tip scissors. Ask the adults first before inviting anyone."
      },
      "promptImage": "the same pajama-top shaped invitation cards in lavender and pale blue with drawn stars and moons, one standing half open next to an envelope decorated with a moon",
      "promptsEtapes": [
        "hands cutting a pajama top shape from folded lavender card stock, the shoulders on the fold",
        "hands gluing a small white paper collar at the top of the pajama-shaped card",
        "a hand drawing buttons, a pocket and little stars on the card with markers",
        "a hand writing unreadable marks inside the opened pajama card",
        "hands slipping the folded invitation into an envelope decorated with a drawn moon"
      ],
      "imagesEtapes": [
        "assets/creations/invitation-pyjama/etape-1.webp",
        "assets/creations/invitation-pyjama/etape-2.webp",
        "assets/creations/invitation-pyjama/etape-3.webp",
        "assets/creations/invitation-pyjama/etape-4.webp",
        "assets/creations/invitation-pyjama/etape-5.webp"
      ]
    },
    {
      "id": "ville-kirigami",
      "image": "assets/creations/ville-kirigami/resultat.webp",
      "titre": "Ville en kirigami",
      "type": "Papier",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "bristol",
        "règle",
        "crayon",
        "ciseaux",
        "feutres",
        "papier",
        "colle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une carte qui s’ouvre sur une rangée d’immeubles en relief, découpée sans rien coller.",
      "etapes": [
        "Plie un bristol en deux.",
        "Sur le pli, trace des paires de traits parallèles de hauteurs différentes (2 à 5 cm), écartées de 1 à 3 cm : ce seront les immeubles.",
        "Coupe chaque trait aux ciseaux en partant du pli.",
        "Ouvre la carte à moitié et pousse chaque bande vers l’intérieur en marquant les nouveaux plis : les immeubles se lèvent.",
        "Dessine des fenêtres et des portes, et colle une lune ou un soleil en papier dans le ciel."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Kirigami city",
        "description": "A card that opens onto a row of pop-up buildings, cut without any glue.",
        "etapes": [
          "Fold a sheet of card stock in half.",
          "On the fold, draw pairs of parallel lines of different heights (2 to 5 cm), 1 to 3 cm apart: these will be the buildings.",
          "Cut each line with scissors, starting from the fold.",
          "Open the card halfway and push each strip inward, creasing the new folds: the buildings stand up.",
          "Draw windows and doors, and glue a paper moon or sun in the sky."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same white kirigami pop-up city card standing half open on a desk, a row of buildings of different heights with drawn windows and a yellow paper moon",
      "promptsEtapes": [
        "hands folding a sheet of white card stock in half",
        "a hand drawing pairs of parallel lines of different heights along the fold with a ruler and pencil",
        "hands cutting along the drawn lines from the fold with round-tip scissors",
        "hands pushing the cut strips inside the half-open card, little buildings popping up",
        "a hand drawing small windows on the pop-up buildings with a fine marker"
      ],
      "imagesEtapes": [
        "assets/creations/ville-kirigami/etape-1.webp",
        "assets/creations/ville-kirigami/etape-2.webp",
        "assets/creations/ville-kirigami/etape-3.webp",
        "assets/creations/ville-kirigami/etape-4.webp",
        "assets/creations/ville-kirigami/etape-5.webp"
      ]
    },
    {
      "id": "fleur-geante-crepon",
      "image": "assets/creations/fleur-geante-crepon/resultat.webp",
      "titre": "Fleur géante en papier crépon",
      "type": "Déco",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier crépon",
        "ciseaux",
        "crayon",
        "bâton",
        "ruban adhésif"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une grosse fleur aux pétales bombés, aussi grande qu’une main ouverte, pour décorer ta chambre.",
      "etapes": [
        "Découpe huit pétales de 15 cm de haut dans le papier crépon, avec les rayures du papier dans la hauteur.",
        "Étire doucement le milieu de chaque pétale avec tes pouces pour le creuser, et enroule le haut autour d’un crayon pour le recourber.",
        "Pour le cœur, découpe une bande de franges dans du crépon jaune et enroule-la au bout du bâton; scotche-la.",
        "Scotche les pétales un par un autour du cœur, en les décalant pour faire une fleur bien ronde.",
        "Entoure la base et le bâton d’une bande de crépon vert, ajoute une ou deux feuilles, et mets ta fleur dans un vase."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Giant crepe paper flower",
        "description": "A big flower with cupped petals, as large as an open hand, to decorate your room.",
        "etapes": [
          "Cut eight 15 cm tall petals from the crepe paper, with the paper’s ridges running top to bottom.",
          "Gently stretch the middle of each petal with your thumbs to cup it, and roll the top around a pencil to curl it.",
          "For the center, cut a fringed strip of yellow crepe paper, roll it around the end of the stick and tape it.",
          "Tape the petals one by one around the center, overlapping them to make a nice round flower.",
          "Wrap the base and the stick in a strip of green crepe paper, add one or two leaves, and put your flower in a vase."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same giant peach crepe paper flower with cupped curled petals and a yellow fringed center standing in a tall vase on a dresser",
      "promptsEtapes": [
        "hands cutting petal shapes from peach crepe paper with round-tip scissors",
        "hands stretching the middle of a crepe paper petal with the thumbs and curling its top around a pencil",
        "hands rolling a fringed strip of yellow crepe paper around the end of a stick",
        "hands taping peach petals one by one around the yellow center",
        "hands wrapping a strip of green crepe paper around the base of the flower and the stick"
      ],
      "imagesEtapes": [
        "assets/creations/fleur-geante-crepon/etape-1.webp",
        "assets/creations/fleur-geante-crepon/etape-2.webp",
        "assets/creations/fleur-geante-crepon/etape-3.webp",
        "assets/creations/fleur-geante-crepon/etape-4.webp",
        "assets/creations/fleur-geante-crepon/etape-5.webp"
      ]
    },
    {
      "id": "peinture-ficelle",
      "image": "assets/creations/peinture-ficelle/resultat.webp",
      "titre": "Peinture à la ficelle pliée",
      "type": "Dessin",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "ficelle",
        "gouache",
        "assiette en carton",
        "livre",
        "papier journal"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une ficelle pleine de peinture glisse entre deux pages et dessine une forme symétrique surprenante.",
      "etapes": [
        "Plie une feuille en deux, puis ouvre-la à plat.",
        "Trempe un morceau de ficelle de 40 cm dans la gouache, en gardant un bout propre de 5 cm.",
        "Dépose la ficelle en boucles sur une moitié de la feuille, le bout propre dépassant en bas.",
        "Referme la feuille, pose un livre dessus et appuie, puis tire la ficelle d’un coup en tenant le livre.",
        "Ouvre la feuille : une forme symétrique apparaît ! Recommence avec une autre couleur, puis laisse sécher."
      ],
      "securite": "Protège la table avec du papier journal. Glisse la feuille dans une pochette plastique avant de poser le livre.",
      "en": {
        "titre": "Pulled string painting",
        "description": "A paint-soaked string slides between two pages and draws a surprising symmetrical shape.",
        "etapes": [
          "Fold a sheet in half, then open it flat.",
          "Dip a 40 cm piece of string in gouache, keeping a 5 cm end clean.",
          "Lay the string in loops on one half of the sheet, the clean end sticking out at the bottom.",
          "Close the sheet, put a book on top and press, then pull the string out in one go while holding the book.",
          "Open the sheet: a symmetrical shape appears! Try again with another color, then leave it to dry."
        ],
        "securite": "Cover the table with newspaper. Slip the sheet into a plastic sleeve before putting the book on it."
      },
      "promptImage": "the same white sheet with a symmetrical feathery pulled-string painting in lavender and coral, pinned on a cork board",
      "promptsEtapes": [
        "hands folding a white sheet of paper in half and opening it flat",
        "hands dipping a piece of string into lavender gouache on a paper plate, one end held clean",
        "hands laying the painted string in loops on one half of the sheet, the clean end sticking out",
        "hands pressing a book on the closed sheet while pulling the string out from the bottom",
        "hands opening the sheet to reveal a symmetrical feathery lavender pattern"
      ],
      "imagesEtapes": [
        "assets/creations/peinture-ficelle/etape-1.webp",
        "assets/creations/peinture-ficelle/etape-2.webp",
        "assets/creations/peinture-ficelle/etape-3.webp",
        "assets/creations/peinture-ficelle/etape-4.webp",
        "assets/creations/peinture-ficelle/etape-5.webp"
      ]
    },
    {
      "id": "arbres-paille",
      "image": "assets/creations/arbres-paille/resultat.webp",
      "titre": "Arbres soufflés à la paille",
      "type": "Dessin",
      "duree": 20,
      "attente": 30,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "gouache",
        "eau",
        "pinceau",
        "paille",
        "coton-tige"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Souffle dans une paille pour faire pousser un arbre aux branches folles, puis fais-le fleurir.",
      "etapes": [
        "Dilue un peu de gouache marron dans de l’eau pour qu’elle soit bien liquide.",
        "Dépose une grosse goutte en bas de la feuille avec le pinceau.",
        "Souffle dans la paille vers la goutte pour la faire courir vers le haut : c’est le tronc; tourne la feuille pour faire des branches.",
        "Laisse sécher une demi-heure.",
        "Trempe un coton-tige dans du rose ou du vert et tamponne des fleurs ou des feuilles sur les branches."
      ],
      "securite": "Souffle seulement, n’aspire jamais par la paille. Fais une pause si la tête te tourne.",
      "en": {
        "titre": "Straw-blown trees",
        "description": "Blow through a straw to grow a tree with wild branches, then make it blossom.",
        "etapes": [
          "Dilute a little brown gouache in water so it is very runny.",
          "Drop a big blob at the bottom of the sheet with the brush.",
          "Blow through the straw toward the blob to make it run upward: that is the trunk; turn the sheet to make branches.",
          "Let it dry for half an hour.",
          "Dip a cotton swab in pink or green and dab blossoms or leaves on the branches."
        ],
        "securite": "Only blow, never suck through the straw. Take a break if you feel dizzy."
      },
      "promptImage": "the same white sheet with a straw-blown brown tree covered in dabbed pink blossoms, in a simple wooden frame on a shelf",
      "promptsEtapes": [
        "a hand stirring brown gouache with water in a small cup with a brush",
        "a hand dropping a big blob of runny brown paint at the bottom of a white sheet",
        "a paper straw blowing the brown paint upward into thin branching lines on the sheet, only the hands holding the straw and the sheet visible",
        "the sheet drying flat on the table with a finished brown straw-blown tree",
        "a hand dabbing pink blossoms on the branches with a cotton swab"
      ],
      "imagesEtapes": [
        "assets/creations/arbres-paille/etape-1.webp",
        "assets/creations/arbres-paille/etape-2.webp",
        "assets/creations/arbres-paille/etape-3.webp",
        "assets/creations/arbres-paille/etape-4.webp",
        "assets/creations/arbres-paille/etape-5.webp"
      ]
    },
    {
      "id": "tableau-ruban-masquage",
      "image": "assets/creations/tableau-ruban-masquage/resultat.webp",
      "titre": "Tableau au ruban de masquage",
      "type": "Dessin",
      "duree": 30,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
        "ruban de masquage",
        "gouache",
        "pinceau",
        "eau"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des bandes de ruban posées avant de peindre laissent, une fois retirées, des lignes blanches bien nettes.",
      "etapes": [
        "Colle des bandes de ruban de masquage sur un bristol, en lignes qui se croisent, comme un vitrail.",
        "Appuie bien sur les bords du ruban avec l’ongle pour que la peinture ne passe pas dessous.",
        "Peins chaque zone d’une couleur différente, sans souci si tu dépasses sur le ruban.",
        "Laisse sécher complètement.",
        "Retire doucement le ruban en le tirant vers toi : des lignes blanches bien nettes apparaissent."
      ],
      "securite": "Protège la table avec du papier journal.",
      "en": {
        "titre": "Masking tape painting",
        "description": "Strips of tape laid down before painting leave crisp white lines once they are peeled off.",
        "etapes": [
          "Stick strips of masking tape on a sheet of card stock in crossing lines, like a stained-glass window.",
          "Press the edges of the tape down with your fingernail so the paint does not seep underneath.",
          "Paint each area a different color, no worries if you go over the tape.",
          "Let it dry completely.",
          "Slowly peel the tape off toward you: crisp white lines appear."
        ],
        "securite": "Cover the table with newspaper."
      },
      "promptImage": "the same card stock painting with crisp white crossing lines between bright patches of lavender, peach, coral, sage and yellow, displayed on a small easel",
      "promptsEtapes": [
        "hands sticking strips of masking tape across a white card in crossing lines",
        "a fingernail pressing down the edge of a masking tape strip on the card",
        "a hand painting the areas between the tape strips in lavender, peach and coral gouache",
        "the painted card drying flat on the table, tape still on it",
        "hands peeling a strip of masking tape off the dry painting, revealing a crisp white line"
      ],
      "imagesEtapes": [
        "assets/creations/tableau-ruban-masquage/etape-1.webp",
        "assets/creations/tableau-ruban-masquage/etape-2.webp",
        "assets/creations/tableau-ruban-masquage/etape-3.webp",
        "assets/creations/tableau-ruban-masquage/etape-4.webp",
        "assets/creations/tableau-ruban-masquage/etape-5.webp"
      ]
    },
    {
      "id": "pont-spaghettis",
      "image": "assets/creations/pont-spaghettis/resultat.webp",
      "titre": "Pont en spaghettis",
      "type": "Construction",
      "duree": 40,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "spaghettis",
        "pâte à modeler",
        "livre",
        "pièces de monnaie",
        "règle"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un vrai défi d’ingénieur : un pont en pâtes crues qui doit porter le plus de pièces possible.",
      "etapes": [
        "Pose deux piles de livres à 15 cm l’une de l’autre : c’est la rivière à franchir.",
        "Fais une vingtaine de petites boules de pâte à modeler : elles servent à assembler les spaghettis.",
        "Construis deux côtés en triangles : relie trois spaghettis par leurs bouts avec les boules, puis ajoute des triangles côte à côte sur 20 cm.",
        "Relie les deux côtés par des spaghettis en travers, en haut et en bas, pour faire un pont solide.",
        "Pose le pont sur les livres et charge le milieu pièce par pièce : combien en tient-il ? Renforce-le et recommence !"
      ],
      "securite": "Les spaghettis crus cassent en petits éclats pointus : ne les mets pas à la bouche et ramasse les morceaux.",
      "en": {
        "titre": "Spaghetti bridge",
        "description": "A real engineering challenge: a bridge of dry pasta that must hold as many coins as possible.",
        "etapes": [
          "Make two stacks of books 15 cm apart: that is the river to cross.",
          "Roll about twenty small balls of modeling clay: they join the spaghetti together.",
          "Build two sides out of triangles: join three spaghetti strands at their ends with the balls, then add triangles side by side over 20 cm.",
          "Connect the two sides with crosswise spaghetti, top and bottom, to make a strong bridge.",
          "Lay the bridge across the books and load the middle coin by coin: how many does it hold? Strengthen it and try again!"
        ],
        "securite": "Dry spaghetti snaps into small sharp splinters: do not put it in your mouth and pick up the pieces."
      },
      "promptImage": "the same spaghetti and clay truss bridge spanning two stacks of books, a small pile of coins resting in the middle of the deck",
      "promptsEtapes": [
        "hands setting two stacks of books 15 cm apart on the table, measured with a ruler",
        "hands rolling small balls of pastel modeling clay, dry spaghetti laid beside them",
        "hands joining spaghetti strands into triangles with small clay balls, a flat triangle truss growing on the table",
        "hands connecting two spaghetti trusses with crosswise strands, forming a 3D bridge",
        "a hand placing coins one by one in the middle of the spaghetti bridge resting on the books"
      ],
      "imagesEtapes": [
        "assets/creations/pont-spaghettis/etape-1.webp",
        "assets/creations/pont-spaghettis/etape-2.webp",
        "assets/creations/pont-spaghettis/etape-3.webp",
        "assets/creations/pont-spaghettis/etape-4.webp",
        "assets/creations/pont-spaghettis/etape-5.webp"
      ]
    },
    {
      "id": "tour-papier",
      "image": "assets/creations/tour-papier/resultat.webp",
      "titre": "Défi : la plus haute tour en papier",
      "type": "Construction",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "ruban adhésif",
        "ciseaux",
        "règle"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Avec seulement dix feuilles et un peu de ruban adhésif, qui construira la tour la plus haute ?",
      "etapes": [
        "Prends dix feuilles et un mètre de ruban adhésif : c’est tout ce que tu as le droit d’utiliser.",
        "Roule des feuilles en tubes serrés et scotche-les : ils sont bien plus solides que des feuilles à plat.",
        "Fais une base large avec trois ou quatre tubes debout, reliés par des bandes de papier.",
        "Monte étage par étage, en vérifiant que la tour reste bien droite.",
        "Mesure ta tour, puis lance le défi à quelqu’un : qui fera plus haut en 20 minutes ?"
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Challenge: the tallest paper tower",
        "description": "With just ten sheets and a little tape, who can build the tallest tower?",
        "etapes": [
          "Take ten sheets of paper and one meter of tape: that is all you are allowed to use.",
          "Roll sheets into tight tubes and tape them: they are much stronger than flat sheets.",
          "Make a wide base with three or four standing tubes, linked with strips of paper.",
          "Build up floor by floor, checking that the tower stays straight.",
          "Measure your tower, then challenge someone: who can build higher in 20 minutes?"
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same tall white paper tower made of rolled tubes and paper strips standing on the floor next to a ruler laid against it",
      "promptsEtapes": [
        "hands counting a stack of ten white sheets next to a roll of tape",
        "hands rolling a sheet of paper into a tight tube and taping it closed",
        "hands linking three standing paper tubes with strips of paper to make a wide base",
        "hands adding a second floor of rolled tubes on top of the paper tower",
        "a hand holding a ruler against the side of the tall paper tower"
      ],
      "imagesEtapes": [
        "assets/creations/tour-papier/etape-1.webp",
        "assets/creations/tour-papier/etape-2.webp",
        "assets/creations/tour-papier/etape-3.webp",
        "assets/creations/tour-papier/etape-4.webp",
        "assets/creations/tour-papier/etape-5.webp"
      ]
    },
    {
      "id": "periscope",
      "image": "assets/creations/periscope/resultat.webp",
      "titre": "Périscope en briques de lait",
      "type": "Construction",
      "duree": 45,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "brique de lait",
        "ciseaux",
        "ruban adhésif",
        "carton",
        "papier miroir",
        "colle",
        "règle",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un tube avec deux miroirs pour voir par-dessus une table, un muret ou le coin d’une porte.",
      "etapes": [
        "Rince deux briques de lait vides, coupe leur haut et scotche-les bout à bout pour faire un long tube.",
        "Découpe une fenêtre carrée de 5 cm en bas d’une face, et une autre en haut de la face opposée.",
        "Colle du papier miroir sur deux carrés de carton un peu plus larges que le tube.",
        "Glisse un miroir en bas et un en haut, en biais à 45°, face brillante vers les fenêtres, et scotche-les quand tu vois bien à travers.",
        "Ferme les bouts, décore ton périscope, puis regarde par la fenêtre du bas pour voir par-dessus les obstacles !"
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Un adulte commence les fenêtres par une petite entaille. Ne regarde jamais le soleil dans le périscope.",
      "en": {
        "titre": "Milk carton periscope",
        "description": "A tube with two mirrors to see over a table, a low wall or around a door.",
        "etapes": [
          "Rinse two empty milk cartons, cut off their tops and tape them end to end to make a long tube.",
          "Cut a 5 cm square window at the bottom of one side, and another at the top of the opposite side.",
          "Glue mirror paper onto two cardboard squares a little wider than the tube.",
          "Slide one mirror in at the bottom and one at the top, slanted at 45°, shiny side facing the windows, and tape them once you can see through clearly.",
          "Close the ends, decorate your periscope, then look through the bottom window to see over obstacles!"
        ],
        "securite": "Use round-tip scissors. An adult starts the windows with a small slit. Never look at the sun through the periscope."
      },
      "promptImage": "the same tall periscope made of two milk cartons covered in lavender paper with drawn stars, standing upright on a desk, a square window at the top and one at the bottom on opposite sides",
      "promptsEtapes": [
        "hands taping two rinsed milk cartons end to end to make a long tube",
        "hands cutting a square window near the bottom of the carton tube with round-tip scissors",
        "hands gluing shiny mirror paper onto a cardboard square",
        "hands sliding a slanted mirror card into the top of the tube through the open end",
        "hands drawing stars on the lavender paper covering the finished periscope"
      ],
      "imagesEtapes": [
        "assets/creations/periscope/etape-1.webp",
        "assets/creations/periscope/etape-2.webp",
        "assets/creations/periscope/etape-3.webp",
        "assets/creations/periscope/etape-4.webp",
        "assets/creations/periscope/etape-5.webp"
      ]
    },
    {
      "id": "maracas-recup",
      "image": "assets/creations/maracas-recup/resultat.webp",
      "titre": "Maracas de récup",
      "type": "Construction",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "rouleau en carton",
        "papier",
        "ciseaux",
        "colle",
        "riz",
        "ruban adhésif",
        "feutres",
        "ruban"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Deux maracas faites avec des rouleaux et du riz, pour jouer en rythme sur ta musique préférée.",
      "etapes": [
        "Ferme un bout du rouleau : trace un rond plus grand sur un papier, découpe-le avec des languettes tout autour et colle-le.",
        "Verse deux cuillerées de riz à l’intérieur.",
        "Ferme l’autre bout de la même façon et scotche bien tout le tour.",
        "Recouvre le rouleau de papier de couleur et décore-le de motifs.",
        "Noue des rubans aux deux bouts, fabrique une deuxième maraca et joue en rythme !"
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Recycled maracas",
        "description": "Two maracas made from tubes and rice, to shake along to your favorite music.",
        "etapes": [
          "Close one end of the tube: draw a bigger circle on paper, cut it out with tabs all around and glue it on.",
          "Pour two spoonfuls of rice inside.",
          "Close the other end the same way and tape all the way around.",
          "Cover the tube with colored paper and decorate it with patterns.",
          "Tie ribbons at both ends, make a second maraca and play in rhythm!"
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same pair of maracas made from cardboard tubes covered in peach and lavender patterned paper with ribbons at the ends, lying crossed on a wooden table next to a small speaker",
      "promptsEtapes": [
        "hands gluing a paper circle with cut tabs over one end of a cardboard tube",
        "hands pouring a spoonful of rice into the open cardboard tube",
        "hands taping a paper circle tightly over the other end of the tube",
        "hands wrapping peach patterned paper around the closed tube",
        "hands tying a lavender ribbon to the end of the finished maraca"
      ],
      "imagesEtapes": [
        "assets/creations/maracas-recup/etape-1.webp",
        "assets/creations/maracas-recup/etape-2.webp",
        "assets/creations/maracas-recup/etape-3.webp",
        "assets/creations/maracas-recup/etape-4.webp",
        "assets/creations/maracas-recup/etape-5.webp"
      ]
    },
    {
      "id": "circuit-billes-mural",
      "image": "assets/creations/circuit-billes-mural/resultat.webp",
      "titre": "Circuit à billes en rouleaux",
      "type": "Construction",
      "duree": 45,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "rouleau en carton",
        "ciseaux",
        "carton",
        "ruban adhésif",
        "gobelet en carton",
        "bille",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des gouttières en rouleaux scotchées sur un grand carton : la bille zigzague de haut en bas.",
      "etapes": [
        "Coupe des rouleaux en deux dans la longueur pour faire des gouttières, et garde-en deux entiers pour les tunnels.",
        "Pose un grand carton debout contre un mur ou le dossier d’une chaise.",
        "Scotche une gouttière en pente en haut du carton, puis une autre en dessous, en pente dans l’autre sens, pour que la bille tombe de l’une à l’autre.",
        "Continue jusqu’en bas en ajoutant un tunnel, et scotche un gobelet tout en bas pour l’arrivée.",
        "Lâche une bille en haut, regarde où elle sort, et ajuste les pentes jusqu’à ce qu’elle arrive dans le gobelet."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Les billes ne vont pas à la bouche : range-les loin des tout-petits.",
      "en": {
        "titre": "Cardboard tube marble run",
        "description": "Tube gutters taped to a big piece of cardboard: the marble zigzags from top to bottom.",
        "etapes": [
          "Cut tubes in half lengthwise to make gutters, and keep two whole ones for tunnels.",
          "Stand a large piece of cardboard against a wall or the back of a chair.",
          "Tape one sloping gutter at the top of the cardboard, then another below it sloping the other way, so the marble drops from one to the next.",
          "Carry on to the bottom, adding a tunnel, and tape a cup at the very bottom as the finish.",
          "Drop a marble at the top, watch where it comes out, and adjust the slopes until it lands in the cup."
        ],
        "securite": "Use round-tip scissors. Marbles do not go in your mouth: keep them away from toddlers."
      },
      "promptImage": "the same marble run of zigzagging cardboard tube gutters taped to a large cardboard panel leaning against a wall, a paper cup at the bottom with a glass marble in it",
      "promptsEtapes": [
        "hands cutting a cardboard tube in half lengthwise with round-tip scissors",
        "hands standing a large cardboard panel against a wall",
        "hands taping a sloping half-tube gutter near the top of the cardboard panel",
        "hands taping a whole tube as a tunnel and a paper cup at the bottom of the zigzag run",
        "a hand dropping a glass marble into the top gutter of the finished run"
      ],
      "imagesEtapes": [
        "assets/creations/circuit-billes-mural/etape-1.webp",
        "assets/creations/circuit-billes-mural/etape-2.webp",
        "assets/creations/circuit-billes-mural/etape-3.webp",
        "assets/creations/circuit-billes-mural/etape-4.webp",
        "assets/creations/circuit-billes-mural/etape-5.webp"
      ]
    },
    {
      "id": "dominos-illustres",
      "image": "assets/creations/dominos-illustres/resultat.webp",
      "titre": "Dominos illustrés",
      "type": "Jeux",
      "duree": 50,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "modèle imprimé",
        "feutres",
        "crayons de couleur",
        "bristol",
        "colle",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "à deux",
        "cadeau"
      ],
      "description": "Un vrai jeu de 28 dominos où tes dessins remplacent les points.",
      "etapes": [
        "Touche « Télécharger le modèle à imprimer » et imprime la page des 28 dominos.",
        "En haut, la légende montre les points de 0 à 6 : à côté de chacun, dessine une image simple (un soleil, un poisson, une fleur…).",
        "Sur chaque moitié de domino, dessine l’image qui correspond à ses points gris, puis colorie.",
        "Colle la feuille sur un bristol, laisse sécher, puis découpe les dominos le long des traits.",
        "Distribuez sept dominos chacun et posez-les à tour de rôle, en accolant les mêmes images !"
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Picture dominoes",
        "description": "A real set of 28 dominoes where your drawings replace the dots.",
        "etapes": [
          "Tap “Download the printable template” and print the page of 28 dominoes.",
          "At the top, the key shows the dots from 0 to 6: next to each one, draw a simple picture (a sun, a fish, a flower…).",
          "On each half of a domino, draw the picture that matches its gray dots, then color it.",
          "Glue the sheet onto card stock, let it dry, then cut out the dominoes along the lines.",
          "Deal seven dominoes each and take turns laying them down, matching the same pictures!"
        ],
        "securite": "Use round-tip scissors. Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same set of handmade picture dominoes with small colorful drawings of suns, fish and flowers laid out in a winding line on a table, a few spare tiles stacked beside",
      "promptsEtapes": [
        "a hand picking up the printed black and white domino template page from a printer tray",
        "a hand drawing a small sun next to the dots in the key at the top of the printed page",
        "a hand drawing small fish and flowers on the domino halves following the light gray dots",
        "hands cutting out a strip of dominoes from the sheet glued on card stock",
        "two hands laying picture dominoes end to end, matching the same pictures"
      ],
      "imagesEtapes": [
        "assets/creations/dominos-illustres/etape-1.webp",
        "assets/creations/dominos-illustres/etape-2.webp",
        "assets/creations/dominos-illustres/etape-3.webp",
        "assets/creations/dominos-illustres/etape-4.webp",
        "assets/creations/dominos-illustres/etape-5.webp"
      ],
      "modele": "assets/creations/dominos-illustres/modele.pdf"
    },
    {
      "id": "roue-des-defis",
      "image": "assets/creations/roue-des-defis/resultat.webp",
      "titre": "Roue des défis",
      "type": "Jeux",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "assiette en carton",
        "règle",
        "crayon",
        "feutres",
        "carton",
        "ciseaux",
        "attache parisienne"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une roue à faire tourner : elle s’arrête sur un défi rigolo à relever tout de suite.",
      "etapes": [
        "Trace six parts sur l’assiette en carton avec la règle, comme une pizza.",
        "Dans chaque part, dessine un défi : sauter à cloche-pied, chanter, imiter un animal, faire une grimace, dire un compliment, danser.",
        "Colorie chaque part d’une couleur différente.",
        "Découpe une flèche dans le carton et fixe-la au centre avec l’attache parisienne; un adulte perce le trou.",
        "Chacun son tour, fais tourner la flèche et relève le défi !"
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Le trou au centre est percé par un adulte.",
      "en": {
        "titre": "Challenge wheel",
        "description": "A wheel to spin: it stops on a funny challenge to do right away.",
        "etapes": [
          "Draw six slices on the paper plate with the ruler, like a pizza.",
          "In each slice, draw a challenge: hop on one foot, sing, act like an animal, pull a funny face, give a compliment, dance.",
          "Color each slice a different color.",
          "Cut an arrow from the cardboard and fix it in the center with the split pin; an adult makes the hole.",
          "Take turns spinning the arrow and do the challenge!"
        ],
        "securite": "Use round-tip scissors. An adult makes the hole in the center."
      },
      "promptImage": "the same paper plate challenge wheel with six colorful slices of little pictograms and a cardboard arrow fixed in the center, lying on a play mat",
      "promptsEtapes": [
        "a hand drawing lines across a paper plate with a ruler to divide it into six slices",
        "a hand drawing small pictograms of a hopping foot, a music note and an animal in the slices",
        "a hand coloring the slices of the plate in different pastel colors",
        "hands fixing a cardboard arrow in the center of the plate with a split pin",
        "a finger spinning the arrow on the finished challenge wheel"
      ],
      "imagesEtapes": [
        "assets/creations/roue-des-defis/etape-1.webp",
        "assets/creations/roue-des-defis/etape-2.webp",
        "assets/creations/roue-des-defis/etape-3.webp",
        "assets/creations/roue-des-defis/etape-4.webp",
        "assets/creations/roue-des-defis/etape-5.webp"
      ]
    },
    {
      "id": "des-a-raconter",
      "image": "assets/creations/des-a-raconter/resultat.webp",
      "titre": "Dés à raconter des histoires",
      "type": "Histoires et photos",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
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
      "description": "Trois dés en papier, un personnage, un lieu et un objet : lance-les et invente une histoire.",
      "etapes": [
        "Sur le bristol, trace une croix de six carrés de 4 cm (quatre en colonne, un de chaque côté du deuxième) et ajoute de petites languettes sur les bords.",
        "Fais trois dés : sur le premier, dessine six personnages; sur le deuxième, six lieux; sur le troisième, six objets.",
        "Découpe les patrons, plie toutes les lignes et colle les languettes pour fermer chaque cube.",
        "Lance les trois dés et invente une histoire avec le personnage, le lieu et l’objet tirés.",
        "À plusieurs, racontez chacun un bout de l’histoire à votre tour en relançant un dé."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Story dice",
        "description": "Three paper dice, a character, a place and an object: roll them and make up a story.",
        "etapes": [
          "On the card stock, draw a cross of six 4 cm squares (four in a column, one on each side of the second) and add small tabs on the edges.",
          "Make three dice: on the first, draw six characters; on the second, six places; on the third, six objects.",
          "Cut out the nets, fold every line and glue the tabs to close each cube.",
          "Roll the three dice and make up a story with the character, place and object you get.",
          "With friends, take turns telling a piece of the story, rolling one die again each time."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same three handmade paper story dice covered in small colorful drawings of characters, places and objects, rolled on a table",
      "promptsEtapes": [
        "a hand drawing a cross-shaped cube net of six squares with tabs on card stock with a ruler",
        "a hand drawing a small castle, a dragon and a key in the squares of the nets",
        "hands folding the cut-out net along its lines and gluing a tab to close the cube",
        "a hand rolling three paper dice onto the table",
        "three paper dice lying on the table showing a character, a place and an object, a hand pointing at them"
      ],
      "imagesEtapes": [
        "assets/creations/des-a-raconter/etape-1.webp",
        "assets/creations/des-a-raconter/etape-2.webp",
        "assets/creations/des-a-raconter/etape-3.webp",
        "assets/creations/des-a-raconter/etape-4.webp",
        "assets/creations/des-a-raconter/etape-5.webp"
      ]
    },
    {
      "id": "recette-illustree",
      "image": "assets/creations/recette-illustree/resultat.webp",
      "titre": "Recette illustrée",
      "type": "Histoires et photos",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "crayon",
        "règle",
        "feutres",
        "crayons de couleur"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Ta recette préférée dessinée comme une page de livre de cuisine, à garder ou à offrir.",
      "etapes": [
        "Choisis une recette simple que tu aimes (salade de fruits, crêpes, gâteau au yaourt) et demande-la à quelqu’un de ta famille.",
        "En haut de la feuille, écris le nom de la recette et dessine le plat terminé en grand.",
        "Sur le côté, fais la liste des ingrédients avec un petit dessin pour chacun.",
        "En dessous, dessine les étapes dans des cases numérotées, avec une phrase courte pour chacune.",
        "Colorie, puis range ta recette dans un classeur ou offre-la; tu pourras la préparer avec un adulte."
      ],
      "securite": "Pour préparer la recette, demande toujours à un adulte pour le four, les plaques et les couteaux.",
      "en": {
        "titre": "Illustrated recipe",
        "description": "Your favorite recipe drawn like a cookbook page, to keep or to give.",
        "etapes": [
          "Choose a simple recipe you love (fruit salad, pancakes, yogurt cake) and ask someone in your family for it.",
          "At the top of the sheet, write the recipe’s name and draw the finished dish big.",
          "Down the side, list the ingredients with a little drawing for each one.",
          "Below, draw the steps in numbered boxes, with a short sentence for each.",
          "Color it in, then keep your recipe in a binder or give it away; you can make it with an adult."
        ],
        "securite": "To cook the recipe, always ask an adult for the oven, the stove and knives."
      },
      "promptImage": "the same illustrated recipe page with a big drawing of a colorful fruit salad at the top, little ingredient drawings down the side and boxed step drawings, with unreadable handwriting, pinned on a kitchen cork board",
      "promptsEtapes": [
        "a hand holding a pencil above a blank sheet of paper next to a bowl of fresh fruit",
        "a hand drawing a big colorful fruit salad bowl at the top of the sheet",
        "a hand drawing small strawberries, bananas and kiwis in a column down the side of the page",
        "a hand drawing little step boxes with a ruler at the bottom of the page, unreadable marks beside them",
        "a hand coloring the recipe drawings with colored pencils"
      ],
      "imagesEtapes": [
        "assets/creations/recette-illustree/etape-1.webp",
        "assets/creations/recette-illustree/etape-2.webp",
        "assets/creations/recette-illustree/etape-3.webp",
        "assets/creations/recette-illustree/etape-4.webp",
        "assets/creations/recette-illustree/etape-5.webp"
      ]
    },
    {
      "id": "mini-album-enveloppes",
      "image": "assets/creations/mini-album-enveloppes/resultat.webp",
      "titre": "Mini album en enveloppes",
      "type": "Histoires et photos",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "enveloppe",
        "ciseaux",
        "perforatrice",
        "ruban",
        "papier",
        "colle",
        "photos imprimées",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des enveloppes reliées par un ruban deviennent des pochettes pour garder photos, tickets et petits mots.",
      "etapes": [
        "Prends quatre enveloppes, colle-les fermées et coupe un des petits côtés de chacune : ce sont des pochettes.",
        "Empile-les et fais deux trous sur le côté avec la perforatrice.",
        "Passe un ruban dans les trous et noue-le pour relier l’album.",
        "Découpe des cartes un peu plus petites que les enveloppes, colle dessus photos, tickets ou petits mots, et glisse-les dans les pochettes.",
        "Décore l’extérieur des enveloppes avec des dessins et des étiquettes."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Envelope mini album",
        "description": "Envelopes tied with a ribbon become pockets to keep photos, tickets and little notes.",
        "etapes": [
          "Take four envelopes, glue them shut and cut off one of the short sides of each: these are pockets.",
          "Stack them and punch two holes along one side with the hole punch.",
          "Thread a ribbon through the holes and tie it to bind the album.",
          "Cut cards a little smaller than the envelopes, glue photos, tickets or notes on them, and slip them into the pockets.",
          "Decorate the outside of the envelopes with drawings and labels."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same mini album of four pastel envelopes tied with a lavender ribbon, open to show cards with landscape photos without people and tickets peeking out of the pockets, on a bookshelf",
      "promptsEtapes": [
        "hands cutting off the short side of a sealed pastel envelope with round-tip scissors",
        "hands punching two holes along the side of a stack of envelopes with a hole punch",
        "hands threading a lavender ribbon through the holes and tying a bow",
        "hands slipping a card with a small landscape photo without people into an envelope pocket",
        "a hand drawing little stars and a label on the outside of an envelope"
      ],
      "imagesEtapes": [
        "assets/creations/mini-album-enveloppes/etape-1.webp",
        "assets/creations/mini-album-enveloppes/etape-2.webp",
        "assets/creations/mini-album-enveloppes/etape-3.webp",
        "assets/creations/mini-album-enveloppes/etape-4.webp",
        "assets/creations/mini-album-enveloppes/etape-5.webp"
      ]
    },
    {
      "id": "cordon-tricotin",
      "image": "assets/creations/cordon-tricotin/resultat.webp",
      "titre": "Cordon au tricotin en rouleau",
      "type": "Couture",
      "duree": 45,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "rouleau en carton",
        "bâtonnets en bois",
        "ruban adhésif",
        "laine",
        "cure-dent",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un tricotin fait maison avec un rouleau : la laine sort en cordon tout rond par en dessous.",
      "etapes": [
        "Scotche quatre bâtonnets en bois autour d’un rouleau, à égale distance, qui dépassent de 2 cm en haut.",
        "Glisse le bout de la laine dans le rouleau par le haut, en laissant pendre 10 cm en bas.",
        "Enroule la laine une fois autour de chaque bâtonnet, en tournant toujours dans le même sens.",
        "Fais un deuxième tour au-dessus; avec le cure-dent, soulève la boucle du bas de chaque bâtonnet et passe-la par-dessus la laine et le bâtonnet. Continue en tournant : le cordon sort en bas.",
        "Quand il est assez long, coupe la laine, passe-la dans les quatre boucles et serre. Fais-en un bracelet ou une décoration."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Tiens le cure-dent pointe vers le bas, loin de tes yeux.",
      "en": {
        "titre": "Cardboard tube spool knitting",
        "description": "A homemade knitting spool from a cardboard tube: the yarn comes out underneath as a round cord.",
        "etapes": [
          "Tape four wooden craft sticks around a tube, evenly spaced, sticking up 2 cm at the top.",
          "Push the end of the yarn down into the tube from the top, leaving 10 cm hanging out the bottom.",
          "Wrap the yarn once around each stick, always turning the same way.",
          "Make a second round above; with the toothpick, lift the lower loop on each stick over the yarn and over the stick. Keep going around: the cord comes out underneath.",
          "When it is long enough, cut the yarn, thread it through the four loops and pull tight. Make it into a bracelet or a decoration."
        ],
        "securite": "Use round-tip scissors. Hold the toothpick point down, away from your eyes."
      },
      "promptImage": "the same long round knitted cord in lavender and peach yarn coiled into a spiral next to the homemade cardboard tube knitting spool on a shelf",
      "promptsEtapes": [
        "hands taping four wooden craft sticks evenly around a cardboard tube, sticking up at the top",
        "hands pushing the end of lavender yarn down into the tube, a tail hanging out the bottom",
        "hands wrapping the yarn once around each of the four sticks",
        "hands lifting a lower loop over a stick with a toothpick, a short knitted cord coming out under the tube",
        "hands pulling a long finished knitted cord out of the bottom of the tube"
      ],
      "imagesEtapes": [
        "assets/creations/cordon-tricotin/etape-1.webp",
        "assets/creations/cordon-tricotin/etape-2.webp",
        "assets/creations/cordon-tricotin/etape-3.webp",
        "assets/creations/cordon-tricotin/etape-4.webp",
        "assets/creations/cordon-tricotin/etape-5.webp"
      ]
    },
    {
      "id": "petit-tapis-tisse",
      "image": "assets/creations/petit-tapis-tisse/resultat.webp",
      "titre": "Petit tapis tissé sur carton",
      "type": "Couture",
      "duree": 60,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "carton",
        "règle",
        "crayon",
        "ciseaux",
        "laine",
        "aiguille à bout rond"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un mini-tapis à rayures tissé sur un carton : dessous-de-verre, tapis de poupée ou petite déco.",
      "etapes": [
        "Sur deux bords opposés d’un carton de 15 × 20 cm, fais de petites entailles tous les centimètres.",
        "Enroule la laine d’une entaille à l’autre, en allers-retours sur tout le carton : ce sont les fils de chaîne.",
        "Enfile une autre laine dans l’aiguille à bout rond et passe-la dessus, dessous, dessus, dessous… d’un bord à l’autre.",
        "Au retour, fais l’inverse, puis tasse chaque rangée vers le bas avec les doigts; change de couleur pour faire des rayures.",
        "Quand le carton est rempli, coupe les fils de chaîne au dos, noue-les deux par deux et égalise les franges."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Pique l’aiguille loin de tes doigts et range-la dans sa boîte après.",
      "en": {
        "titre": "Cardboard loom mini rug",
        "description": "A striped mini rug woven on cardboard: a coaster, a doll’s rug or a little decoration.",
        "etapes": [
          "On two opposite edges of a 15 × 20 cm piece of cardboard, cut small notches every centimeter.",
          "Wind the yarn from notch to notch, back and forth across the whole card: these are the warp threads.",
          "Thread another yarn through the round-tip needle and weave it over, under, over, under… from one edge to the other.",
          "On the way back, do the opposite, then push each row down with your fingers; change color to make stripes.",
          "When the card is full, cut the warp threads at the back, tie them in pairs and trim the fringes."
        ],
        "securite": "Use round-tip scissors. Point the needle away from your fingers and put it back in its box afterwards."
      },
      "promptImage": "the same small woven rug with lavender, peach, cream and sage stripes and tidy fringes, lying under a little potted plant on a shelf",
      "promptsEtapes": [
        "hands cutting small notches every centimeter along the edge of a piece of cardboard",
        "hands winding cream yarn back and forth between the notches across the cardboard",
        "hands weaving lavender yarn over and under the warp threads with a large round-tip needle",
        "hands pushing woven rows down with the fingers, peach stripes forming above the lavender",
        "hands tying the cut warp threads in pairs at the edge of the finished woven rug"
      ],
      "imagesEtapes": [
        "assets/creations/petit-tapis-tisse/etape-1.webp",
        "assets/creations/petit-tapis-tisse/etape-2.webp",
        "assets/creations/petit-tapis-tisse/etape-3.webp",
        "assets/creations/petit-tapis-tisse/etape-4.webp",
        "assets/creations/petit-tapis-tisse/etape-5.webp"
      ]
    },
    {
      "id": "panneau-ne-pas-deranger",
      "image": "assets/creations/panneau-ne-pas-deranger/resultat.webp",
      "titre": "Panneau de porte à deux faces",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "bristol",
        "règle",
        "crayon",
        "ciseaux",
        "gobelet en carton",
        "feutres",
        "gommettes"
      ],
      "cout": 0,
      "occasions": [],
      "description": "D’un côté « Entrez ! », de l’autre « Je crée, ne pas déranger » : à accrocher à la poignée de ta chambre.",
      "etapes": [
        "Découpe un rectangle de bristol de 9 × 22 cm et arrondis les coins.",
        "Près du haut, trace un rond en suivant le bord d’un gobelet, puis une fente jusqu’au bord; découpe la fente et le rond pour passer la poignée.",
        "Sur une face, écris « Entrez ! » en grandes lettres et décore avec des couleurs gaies.",
        "Sur l’autre face, écris « Je crée, ne pas déranger » et dessine tes outils préférés.",
        "Accroche le panneau à la poignée et retourne-le selon ton humeur."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Two-sided door hanger",
        "description": "“Come in!” on one side, “Creating, do not disturb” on the other: to hang on your bedroom door handle.",
        "etapes": [
          "Cut a 9 × 22 cm rectangle of card stock and round the corners.",
          "Near the top, trace a circle around the rim of a cup, then a slit to the edge; cut the slit and the circle to fit the handle.",
          "On one side, write “Come in!” in big letters and decorate it with cheerful colors.",
          "On the other side, write “Creating, do not disturb” and draw your favorite tools.",
          "Hang the sign on the handle and turn it over to suit your mood."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same peach card door hanger with abstract unreadable lettering and drawn paintbrushes and stars, hanging on a white bedroom door handle",
      "promptsEtapes": [
        "hands cutting a long rectangle of peach card stock and rounding the corners with round-tip scissors",
        "a hand tracing a circle around the rim of a paper cup near the top of the card",
        "a hand writing big abstract unreadable letters on one side of the card with a marker",
        "a hand drawing a paintbrush, scissors and stars on the other side of the card",
        "hands slipping the finished door hanger over a door handle"
      ],
      "imagesEtapes": [
        "assets/creations/panneau-ne-pas-deranger/etape-1.webp",
        "assets/creations/panneau-ne-pas-deranger/etape-2.webp",
        "assets/creations/panneau-ne-pas-deranger/etape-3.webp",
        "assets/creations/panneau-ne-pas-deranger/etape-4.webp",
        "assets/creations/panneau-ne-pas-deranger/etape-5.webp"
      ]
    },
    {
      "id": "etui-lunettes",
      "image": "assets/creations/etui-lunettes/resultat.webp",
      "titre": "Étui à lunettes en feutrine",
      "type": "Couture",
      "duree": 50,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "feutrine",
        "crayon",
        "règle",
        "ciseaux",
        "aiguille à bout rond",
        "fil de coton"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un étui doux pour protéger tes lunettes de soleil, décoré d’un fruit, d’une fleur ou d’un soleil.",
      "etapes": [
        "Pose tes lunettes sur la feutrine et trace un rectangle 2 cm plus large et plus long qu’elles, puis découpe deux rectangles identiques.",
        "Découpe une petite forme dans une autre couleur (fruit, fleur, soleil) et couds-la sur un des rectangles à petits points.",
        "Superpose les deux rectangles, le décor à l’extérieur.",
        "Couds trois côtés au point de surjet (le fil passe par-dessus le bord à chaque point), en laissant le haut ouvert.",
        "Fais un nœud solide à la fin, coupe le fil et glisse tes lunettes dedans."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Pique l’aiguille loin de tes doigts et range-la dans sa boîte après.",
      "en": {
        "titre": "Felt glasses case",
        "description": "A soft case to protect your sunglasses, decorated with a fruit, a flower or a sun.",
        "etapes": [
          "Lay your glasses on the felt and draw a rectangle 2 cm wider and longer than them, then cut out two identical rectangles.",
          "Cut a small shape from another color (fruit, flower, sun) and sew it onto one rectangle with small stitches.",
          "Lay the two rectangles on top of each other, decoration on the outside.",
          "Sew three sides with a whipstitch (the thread goes over the edge with every stitch), leaving the top open.",
          "Tie a strong knot at the end, cut the thread and slip your glasses inside."
        ],
        "securite": "Use round-tip scissors. Point the needle away from your fingers and put it back in its box afterwards."
      },
      "promptImage": "the same sage felt glasses case with a sewn coral watermelon slice decoration and visible whipstitches, sunglasses peeking out of the top, lying on a beach towel",
      "promptsEtapes": [
        "a hand drawing a rectangle around a pair of sunglasses laid on sage felt",
        "a hand sewing a small coral felt watermelon slice onto a felt rectangle with a round-tip needle",
        "hands lining up two identical sage felt rectangles, the decoration on top",
        "hands whipstitching the side edges of the two felt rectangles together with white thread",
        "hands sliding a pair of sunglasses into the finished felt case"
      ],
      "imagesEtapes": [
        "assets/creations/etui-lunettes/etape-1.webp",
        "assets/creations/etui-lunettes/etape-2.webp",
        "assets/creations/etui-lunettes/etape-3.webp",
        "assets/creations/etui-lunettes/etape-4.webp",
        "assets/creations/etui-lunettes/etape-5.webp"
      ]
    },
    {
      "id": "mini-scene-pate",
      "image": "assets/creations/mini-scene-pate/resultat.webp",
      "titre": "Mini scène d’été en pâte à modeler",
      "type": "Modelage",
      "duree": 45,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "ciseaux",
        "pâte à modeler",
        "cure-dent"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une petite scène toute modelée : une plage, un pique-nique ou une piscine, avec plein de détails.",
      "etapes": [
        "Choisis ton thème et découpe un carré de carton de 15 cm pour le sol.",
        "Étale une fine couche de pâte à modeler sur le carton : sable, herbe ou eau.",
        "Modèle les gros éléments : un parasol, une serviette, un arbre ou une table de pique-nique.",
        "Ajoute les petits détails, et fais les textures avec le cure-dent : coquillages, fruits, rayures de la serviette.",
        "Imagine une petite histoire, prends ta scène en photo, puis garde-la dans une boîte."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Tiens le cure-dent loin de tes yeux.",
      "en": {
        "titre": "Summer modeling clay scene",
        "description": "A little scene made entirely of clay: a beach, a picnic or a pool, full of details.",
        "etapes": [
          "Choose your theme and cut a 15 cm square of cardboard for the ground.",
          "Spread a thin layer of modeling clay over the cardboard: sand, grass or water.",
          "Model the big pieces: a parasol, a towel, a tree or a picnic table.",
          "Add small details, and make textures with the toothpick: shells, fruit, stripes on the towel.",
          "Imagine a little story, take a photo of your scene, then keep it in a box."
        ],
        "securite": "Use round-tip scissors. Keep the toothpick away from your eyes."
      },
      "promptImage": "the same small modeling clay beach scene on a cardboard square with a striped parasol, a towel, tiny shells and a blue clay sea strip, on a shelf",
      "promptsEtapes": [
        "hands cutting a square of cardboard with round-tip scissors, balls of pastel modeling clay nearby",
        "hands pressing a thin layer of sand-colored and blue modeling clay over the cardboard square",
        "hands modeling a small striped parasol from coral and white clay",
        "a hand drawing stripes on a tiny clay towel with a toothpick, little clay shells beside it",
        "hands placing the parasol and the towel on the clay beach scene"
      ],
      "imagesEtapes": [
        "assets/creations/mini-scene-pate/etape-1.webp",
        "assets/creations/mini-scene-pate/etape-2.webp",
        "assets/creations/mini-scene-pate/etape-3.webp",
        "assets/creations/mini-scene-pate/etape-4.webp",
        "assets/creations/mini-scene-pate/etape-5.webp"
      ]
    },
    {
      "id": "pate-a-modeler-maison",
      "image": "assets/creations/pate-a-modeler-maison/resultat.webp",
      "titre": "Pâte à modeler maison",
      "type": "Modelage",
      "duree": 20,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "farine",
        "sel",
        "huile",
        "eau",
        "colorant alimentaire",
        "saladier",
        "cuillère en plastique",
        "bocal en verre"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une pâte douce et colorée, sans cuisson, avec ce qu’il y a dans la cuisine.",
      "etapes": [
        "Dans un saladier, mélange 2 verres de farine et un demi-verre de sel.",
        "Dans trois quarts de verre d’eau tiède, ajoute une cuillère d’huile et quelques gouttes de colorant.",
        "Verse l’eau peu à peu dans la farine en mélangeant à la cuillère, puis pétris avec les mains.",
        "Si la pâte colle, ajoute un peu de farine; si elle s’effrite, un peu d’eau. Pétris jusqu’à ce qu’elle soit douce.",
        "Fais plusieurs couleurs, joue avec, puis range chaque boule dans un bocal fermé : elle se garde une à deux semaines."
      ],
      "securite": "Cette pâte ne se mange pas : elle contient beaucoup de sel. Le colorant tache : mets un tablier.",
      "en": {
        "titre": "Homemade play dough",
        "description": "A soft, colorful no-cook dough made with what is in the kitchen.",
        "etapes": [
          "In a mixing bowl, mix 2 glasses of flour and half a glass of salt.",
          "In three quarters of a glass of warm water, add a spoonful of oil and a few drops of food coloring.",
          "Pour the water into the flour bit by bit, stirring with the spoon, then knead with your hands.",
          "If the dough is sticky, add a little flour; if it crumbles, a little water. Knead until it is soft.",
          "Make several colors, play with them, then keep each ball in a closed jar: it lasts one to two weeks."
        ],
        "securite": "This dough is not for eating: it contains a lot of salt. Food coloring stains: wear an apron."
      },
      "promptImage": "the same four balls of homemade play dough in lavender, peach, sage and yellow, two of them in closed glass jars, on a kitchen counter",
      "promptsEtapes": [
        "hands mixing flour and salt in a mixing bowl with a plastic spoon",
        "hands adding drops of lavender food coloring to a glass of water with a little oil",
        "hands kneading a soft ball of lavender dough on the table",
        "a hand sprinkling a little flour on the dough while kneading",
        "hands placing balls of colored dough into glass jars"
      ],
      "imagesEtapes": [
        "assets/creations/pate-a-modeler-maison/etape-1.webp",
        "assets/creations/pate-a-modeler-maison/etape-2.webp",
        "assets/creations/pate-a-modeler-maison/etape-3.webp",
        "assets/creations/pate-a-modeler-maison/etape-4.webp",
        "assets/creations/pate-a-modeler-maison/etape-5.webp"
      ]
    },
    {
      "id": "renard-origami",
      "image": "assets/creations/renard-origami/resultat.webp",
      "titre": "Tête de renard en origami",
      "type": "Origami",
      "duree": 10,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier origami",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un carré orange devient une tête de renard aux oreilles pointues en quelques plis.",
      "etapes": [
        "Prends un carré orange, face colorée dessous, et plie-le en deux en triangle, pointe en bas.",
        "Plie le triangle en deux pour marquer le milieu, puis rouvre-le.",
        "Rabats les deux coins du haut vers le bas en les faisant dépasser un peu des côtés : ce sont les oreilles.",
        "Retourne le renard et plie la pointe du bas vers l’arrière pour faire un museau plus court.",
        "Dessine les yeux, la truffe noire et un peu de blanc sur les joues."
      ],
      "securite": "Plie sur une table bien plate pour des plis nets.",
      "en": {
        "titre": "Origami fox face",
        "description": "An orange square turns into a fox face with pointy ears in a few folds.",
        "etapes": [
          "Take an orange square, colored side down, and fold it in half into a triangle, point down.",
          "Fold the triangle in half to mark the middle, then open it again.",
          "Fold the two top corners down so they stick out a little past the sides: these are the ears.",
          "Turn the fox over and fold the bottom point backward to make a shorter snout.",
          "Draw the eyes, the black nose and a little white on the cheeks."
        ],
        "securite": "Fold on a flat table for crisp creases."
      },
      "promptImage": "the same small orange origami fox face with pointy ears and drawn black nose, propped against a pencil pot next to autumn leaves",
      "promptsEtapes": [
        "hands folding an orange origami square in half into a triangle, point down",
        "hands folding the triangle in half and opening it to show a center crease",
        "hands folding the two top corners down so they stick out past the sides as ears",
        "hands turning the fox over and folding the bottom point backward",
        "a hand drawing eyes and a black nose on the orange origami fox with a marker"
      ],
      "imagesEtapes": [
        "assets/creations/renard-origami/etape-1.webp",
        "assets/creations/renard-origami/etape-2.webp",
        "assets/creations/renard-origami/etape-3.webp",
        "assets/creations/renard-origami/etape-4.webp",
        "assets/creations/renard-origami/etape-5.webp"
      ]
    },
    {
      "id": "hibou-origami",
      "image": "assets/creations/hibou-origami/resultat.webp",
      "titre": "Hibou en origami",
      "type": "Origami",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier origami",
        "feutres",
        "colle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un petit hibou aux grands yeux ronds, plié dans un carré marron, à poser sur ton bureau.",
      "etapes": [
        "Plie le carré en deux en triangle dans les deux sens, puis rouvre-le : face colorée dessous, un coin vers toi.",
        "Rabats les coins de gauche et de droite jusqu’au milieu pour faire un cerf-volant.",
        "Plie la pointe du haut vers le bas, à 3 cm du bord : c’est la tête.",
        "Replie le bout de cette pointe vers le haut pour faire le bec, puis plie les deux coins du haut en arrière pour les oreilles.",
        "Colle deux grands yeux en papier blanc et dessine des plumes sur le ventre."
      ],
      "securite": "Rien de dangereux : prends ton temps pour des plis bien marqués.",
      "en": {
        "titre": "Origami owl",
        "description": "A little owl with big round eyes, folded from a brown square, to sit on your desk.",
        "etapes": [
          "Fold the square in half into a triangle both ways, then open it: colored side down, one corner toward you.",
          "Fold the left and right corners to the middle to make a kite.",
          "Fold the top point down, 3 cm from the edge: this is the head.",
          "Fold the tip of that point back up to make the beak, then fold the two top corners backward for the ears.",
          "Glue on two big white paper eyes and draw feathers on the belly."
        ],
        "securite": "Nothing dangerous: take your time for well-pressed folds."
      },
      "promptImage": "the same brown origami owl with big white paper eyes and drawn feathers, standing on a desk next to a small stack of books",
      "promptsEtapes": [
        "hands folding a brown origami square into a triangle, crease lines visible both ways",
        "hands folding the left and right corners to the middle to make a kite shape",
        "hands folding the top point of the kite down to form the head",
        "hands folding a small beak up and the two top corners backward as ears",
        "a hand gluing two round white paper eyes on the brown origami owl"
      ],
      "imagesEtapes": [
        "assets/creations/hibou-origami/etape-1.webp",
        "assets/creations/hibou-origami/etape-2.webp",
        "assets/creations/hibou-origami/etape-3.webp",
        "assets/creations/hibou-origami/etape-4.webp",
        "assets/creations/hibou-origami/etape-5.webp"
      ]
    },
    {
      "id": "coloriage-foret",
      "image": "assets/creations/coloriage-foret/resultat.webp",
      "titre": "Coloriage des animaux de la forêt",
      "type": "Dessin",
      "duree": 40,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "coloriage imprimé",
        "crayons de couleur",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un renard, un hérisson, une chouette et un écureuil sous les feuilles d’automne : à imprimer et à colorier.",
      "etapes": [
        "Télécharge le coloriage et imprime-le.",
        "Choisis tes couleurs d’automne : orange, roux, jaune, brun et un peu de vert.",
        "Commence par les animaux, en coloriant doucement dans le même sens.",
        "Colorie les feuilles et les champignons, puis le ciel et le sol.",
        "Repasse les contours au feutre fin si tu veux, et signe ton coloriage."
      ],
      "securite": "Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Forest animals coloring page",
        "description": "A fox, a hedgehog, an owl and a squirrel under autumn leaves: print and color.",
        "etapes": [
          "Download the coloring page and print it.",
          "Pick your autumn colors: orange, rust, yellow, brown and a little green.",
          "Start with the animals, coloring gently in the same direction.",
          "Color the leaves and mushrooms, then the sky and the ground.",
          "Go over the outlines with a fine marker if you like, and sign your page."
        ],
        "securite": "Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same printed forest coloring page, fully colored in autumn oranges and browns, pinned on a cork board above a desk",
      "promptsEtapes": [
        "a printed black and white forest animals coloring page coming out of a home printer",
        "hands laying out orange, rust, yellow and brown colored pencils next to the printed coloring page",
        "a hand coloring the fox on the printed page with an orange pencil",
        "a hand coloring the autumn leaves and mushrooms on the page",
        "a hand going over the outlines with a fine black marker on the colored page"
      ],
      "imagesEtapes": [
        "assets/creations/coloriage-foret/etape-1.webp",
        "assets/creations/coloriage-foret/etape-2.webp",
        "assets/creations/coloriage-foret/etape-3.webp",
        "assets/creations/coloriage-foret/etape-4.webp",
        "assets/creations/coloriage-foret/etape-5.webp"
      ],
      "coloriage": "assets/creations/coloriage-foret/coloriage.pdf"
    },
    {
      "id": "guirlande-feuilles",
      "image": "assets/creations/guirlande-feuilles/resultat.webp",
      "titre": "Guirlande de feuilles d’automne",
      "type": "Papier",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "crayon",
        "ciseaux",
        "feutres",
        "perforatrice",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des feuilles en papier orange, jaune et rouge, avec leurs nervures, pour habiller une fenêtre.",
      "etapes": [
        "Dessine une feuille de chêne et une feuille d’érable sur du carton : ce seront tes gabarits.",
        "Trace les gabarits sur du papier orange, jaune et rouge, et découpe une dizaine de feuilles.",
        "Dessine les nervures de chaque feuille au feutre foncé.",
        "Plie chaque feuille en deux le long de la nervure du milieu pour lui donner du relief, puis rouvre-la un peu.",
        "Perce un trou en haut de chaque feuille et enfile-les sur la ficelle, en alternant les couleurs."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Autumn leaf garland",
        "description": "Orange, yellow and red paper leaves with their veins, to dress up a window.",
        "etapes": [
          "Draw an oak leaf and a maple leaf on cardboard: these will be your templates.",
          "Trace the templates on orange, yellow and red paper, and cut out about ten leaves.",
          "Draw the veins on each leaf with a dark marker.",
          "Fold each leaf in half along the middle vein to give it shape, then open it a little.",
          "Punch a hole at the top of each leaf and thread them on the string, alternating colors."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same garland of orange, yellow and red paper leaves with drawn veins, hanging across a window with soft autumn light",
      "promptsEtapes": [
        "a hand drawing an oak leaf and a maple leaf shape on a piece of cardboard",
        "hands cutting out orange and yellow paper leaves with round-tip scissors",
        "a hand drawing veins on a paper leaf with a dark brown marker",
        "hands folding a red paper leaf in half along its middle vein",
        "hands threading paper leaves onto a string, alternating colors"
      ],
      "imagesEtapes": [
        "assets/creations/guirlande-feuilles/etape-1.webp",
        "assets/creations/guirlande-feuilles/etape-2.webp",
        "assets/creations/guirlande-feuilles/etape-3.webp",
        "assets/creations/guirlande-feuilles/etape-4.webp",
        "assets/creations/guirlande-feuilles/etape-5.webp"
      ]
    },
    {
      "id": "herisson-fourchette",
      "image": "assets/creations/herisson-fourchette/resultat.webp",
      "titre": "Hérisson peint à la fourchette",
      "type": "Dessin",
      "duree": 20,
      "attente": 30,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "gouache",
        "fourchette",
        "assiette en carton",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des piquants tamponnés à la fourchette pour un hérisson tout ébouriffé.",
      "etapes": [
        "Dessine au crayon une goutte couchée : la pointe sera le museau, le reste le dos du hérisson.",
        "Verse un peu de gouache marron et un peu d’orange dans l’assiette.",
        "Trempe le dos de la fourchette dans le marron et tamponne des piquants sur le dos, en partant de l’arrière.",
        "Ajoute quelques piquants orange par-dessus, puis laisse sécher une demi-heure.",
        "Dessine l’œil, la truffe et les pattes au feutre, et ajoute une pomme ou des feuilles autour."
      ],
      "securite": "Protège la table avec du papier journal.",
      "en": {
        "titre": "Fork-painted hedgehog",
        "description": "Spines dabbed with a fork for a fluffy hedgehog.",
        "etapes": [
          "Draw a sideways teardrop in pencil: the point will be the snout, the rest the hedgehog’s back.",
          "Pour a little brown and a little orange gouache onto the plate.",
          "Dip the back of the fork in the brown and dab spines on the back, starting from the rear.",
          "Add a few orange spines on top, then let it dry for half an hour.",
          "Draw the eye, the nose and the feet with a marker, and add an apple or leaves around it."
        ],
        "securite": "Cover the table with newspaper."
      },
      "promptImage": "the same sheet with a fork-painted brown and orange hedgehog with marker eye and nose next to a drawn apple, displayed on a shelf",
      "promptsEtapes": [
        "a hand drawing a sideways teardrop shape in pencil on a white sheet",
        "a hand pouring brown and orange gouache onto a paper plate next to a fork",
        "a hand dabbing brown spines on the hedgehog shape with the back of a fork",
        "a hand adding orange spines with the fork over the brown ones",
        "a hand drawing a black eye and nose on the dried hedgehog with a marker"
      ],
      "imagesEtapes": [
        "assets/creations/herisson-fourchette/etape-1.webp",
        "assets/creations/herisson-fourchette/etape-2.webp",
        "assets/creations/herisson-fourchette/etape-3.webp",
        "assets/creations/herisson-fourchette/etape-4.webp",
        "assets/creations/herisson-fourchette/etape-5.webp"
      ]
    },
    {
      "id": "arbre-cotons-tiges",
      "image": "assets/creations/arbre-cotons-tiges/resultat.webp",
      "titre": "Arbre d’automne aux cotons-tiges",
      "type": "Dessin",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "gouache",
        "coton-tige",
        "assiette en carton",
        "crayon"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un arbre dont le feuillage est fait de centaines de petits points rouges, orange et jaunes.",
      "etapes": [
        "Dessine un tronc et quelques branches au crayon, puis colorie-les en marron.",
        "Mets des petites flaques de gouache rouge, orange et jaune dans l’assiette.",
        "Prends un coton-tige par couleur et tamponne des points serrés autour des branches.",
        "Mélange les couleurs pour que le feuillage ait l’air de briller.",
        "Ajoute quelques points qui tombent vers le sol et un petit tas de feuilles au pied de l’arbre."
      ],
      "securite": "Protège la table avec du papier journal.",
      "en": {
        "titre": "Cotton swab autumn tree",
        "description": "A tree whose leaves are made of hundreds of little red, orange and yellow dots.",
        "etapes": [
          "Draw a trunk and a few branches in pencil, then color them brown.",
          "Put little puddles of red, orange and yellow gouache on the plate.",
          "Take one cotton swab per color and dab tight dots around the branches.",
          "Mix the colors so the leaves seem to glow.",
          "Add a few dots falling toward the ground and a small pile of leaves at the foot of the tree."
        ],
        "securite": "Cover the table with newspaper."
      },
      "promptImage": "the same sheet with a brown tree covered in dense red orange and yellow cotton swab dots, a few dots falling, in a frame on a desk",
      "promptsEtapes": [
        "a hand coloring a pencil-drawn tree trunk and branches in brown",
        "a paper plate with small puddles of red, orange and yellow gouache and three cotton swabs",
        "a hand dabbing orange dots around the branches with a cotton swab",
        "a hand dabbing yellow and red dots between the orange ones to fill the leaves",
        "a hand dabbing falling dots and a pile of leaves at the foot of the tree"
      ],
      "imagesEtapes": [
        "assets/creations/arbre-cotons-tiges/etape-1.webp",
        "assets/creations/arbre-cotons-tiges/etape-2.webp",
        "assets/creations/arbre-cotons-tiges/etape-3.webp",
        "assets/creations/arbre-cotons-tiges/etape-4.webp",
        "assets/creations/arbre-cotons-tiges/etape-5.webp"
      ]
    },
    {
      "id": "feuilles-dorees",
      "image": "assets/creations/feuilles-dorees/resultat.webp",
      "titre": "Feuilles d’automne décorées",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "feuilles d’arbre",
        "livre",
        "feutres",
        "papier journal"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "De vraies feuilles ramassées en promenade, couvertes de motifs dorés et blancs.",
      "etapes": [
        "Ramasse en promenade des feuilles bien sèches et pas trop abîmées.",
        "Glisse-les entre deux feuilles de papier journal dans un gros livre pendant une nuit pour les aplatir.",
        "Avec un feutre doré, trace des points, des lignes ou des petites spirales le long des nervures.",
        "Ajoute des motifs blancs ou noirs entre les dorés.",
        "Dispose-les sur une étagère, colle-les sur une carte ou accroche-les en guirlande."
      ],
      "securite": "Lave-toi les mains après avoir ramassé les feuilles.",
      "en": {
        "titre": "Decorated autumn leaves",
        "description": "Real leaves gathered on a walk, covered with gold and white patterns.",
        "etapes": [
          "Gather leaves on a walk that are dry and not too damaged.",
          "Slip them between two sheets of newspaper in a big book overnight to flatten them.",
          "With a gold marker, draw dots, lines or little spirals along the veins.",
          "Add white or black patterns between the gold ones.",
          "Arrange them on a shelf, glue them on a card or hang them as a garland."
        ],
        "securite": "Wash your hands after gathering the leaves."
      },
      "promptImage": "the same real orange and brown autumn leaves decorated with gold and white dot patterns, arranged in a row on a wooden shelf",
      "promptsEtapes": [
        "a child’s hand holding a few dry orange and brown autumn leaves above a wooden table",
        "hands slipping leaves between sheets of newspaper inside a big open book",
        "a hand drawing gold dots along the veins of a real orange leaf with a gold marker",
        "a hand adding small white patterns between the gold dots on the leaf",
        "hands arranging the decorated leaves side by side on the table"
      ],
      "imagesEtapes": [
        "assets/creations/feuilles-dorees/etape-1.webp",
        "assets/creations/feuilles-dorees/etape-2.webp",
        "assets/creations/feuilles-dorees/etape-3.webp",
        "assets/creations/feuilles-dorees/etape-4.webp",
        "assets/creations/feuilles-dorees/etape-5.webp"
      ]
    },
    {
      "id": "animaux-pommes-de-pin",
      "image": "assets/creations/animaux-pommes-de-pin/resultat.webp",
      "titre": "Animaux en pommes de pin",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "pommes de pin",
        "feutrine",
        "colle forte",
        "pompons",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une pomme de pin devient un hibou ou un hérisson grâce à quelques morceaux de feutrine.",
      "etapes": [
        "Choisis une pomme de pin bien ouverte et pose-la debout.",
        "Pour un hibou, découpe deux grands ronds blancs et deux petits noirs dans la feutrine : ce sont les yeux.",
        "Découpe un petit triangle orange pour le bec et deux ailes marron en forme de goutte.",
        "Demande à un adulte de coller les pièces avec la colle forte, puis laisse prendre cinq minutes.",
        "Pour un hérisson, couche la pomme de pin et colle un pompon marron au bout pour le museau."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. La colle forte est posée par un adulte.",
      "en": {
        "titre": "Pine cone animals",
        "description": "A pine cone turns into an owl or a hedgehog with a few pieces of felt.",
        "etapes": [
          "Choose a nicely open pine cone and stand it up.",
          "For an owl, cut two big white circles and two small black ones from the felt: these are the eyes.",
          "Cut a small orange triangle for the beak and two brown teardrop wings.",
          "Ask an adult to glue the pieces with the strong glue, then let it set for five minutes.",
          "For a hedgehog, lay the pine cone down and glue a brown pom-pom on the end for the snout."
        ],
        "securite": "Use round-tip scissors. An adult applies the strong glue."
      },
      "promptImage": "the same pine cone owl with felt eyes, beak and wings next to a pine cone hedgehog with a pom-pom snout, on a windowsill with autumn leaves",
      "promptsEtapes": [
        "hands standing an open pine cone upright on the table",
        "hands cutting round white and black felt eyes with round-tip scissors",
        "hands cutting a small orange felt beak and two brown teardrop wings",
        "adult hands gluing the felt eyes on the pine cone while a child holds it",
        "hands laying a second pine cone down and adding a brown pom-pom snout"
      ],
      "imagesEtapes": [
        "assets/creations/animaux-pommes-de-pin/etape-1.webp",
        "assets/creations/animaux-pommes-de-pin/etape-2.webp",
        "assets/creations/animaux-pommes-de-pin/etape-3.webp",
        "assets/creations/animaux-pommes-de-pin/etape-4.webp",
        "assets/creations/animaux-pommes-de-pin/etape-5.webp"
      ]
    },
    {
      "id": "citrouille-fantome-perles",
      "image": "assets/creations/citrouille-fantome-perles/resultat.webp",
      "titre": "Citrouille et fantôme en perles à repasser",
      "type": "Perles à repasser",
      "duree": 35,
      "attente": 5,
      "difficulte": "Facile",
      "materiel": [
        "perles à repasser",
        "plaque à picots",
        "papier cuisson",
        "fer à repasser",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une petite citrouille souriante et un fantôme en pixels à accrocher à la fenêtre.",
      "etapes": [
        "Sur la plaque ronde, pose les perles orange en cercle un peu aplati, avec une tige verte en haut.",
        "Laisse des cases noires pour les yeux triangulaires et la bouche en zigzag.",
        "Sur une autre plaque, fais un fantôme blanc au bas ondulé, avec deux yeux noirs.",
        "Pose le papier cuisson dessus : un adulte repasse quelques secondes en tournant, puis laisse refroidir sous un livre.",
        "Décolle le papier, enlève les perles de la plaque et passe une ficelle dans une perle du haut."
      ],
      "securite": "Le repassage est fait par un adulte : le fer et les perles restent très chauds quelques minutes.",
      "en": {
        "titre": "Bead pumpkin and ghost",
        "description": "A little smiling pumpkin and a pixel ghost to hang in the window.",
        "etapes": [
          "On the round pegboard, place orange beads in a slightly flattened circle, with a green stem on top.",
          "Leave black spaces for the triangle eyes and the zigzag mouth.",
          "On another pegboard, make a white ghost with a wavy bottom and two black eyes.",
          "Lay the baking paper on top: an adult irons for a few seconds in circles, then lets it cool under a book.",
          "Peel off the paper, remove the beads from the board and thread a string through a top bead."
        ],
        "securite": "An adult does the ironing: the iron and the beads stay very hot for a few minutes."
      },
      "promptImage": "the same fused bead orange pumpkin with black face and white bead ghost hanging on strings in a window",
      "promptsEtapes": [
        "hands placing orange fuse beads on a round pegboard in a flattened circle with a green stem",
        "hands placing black beads for triangle eyes and a zigzag mouth inside the orange circle",
        "hands placing white beads for a ghost with a wavy bottom on a second square pegboard",
        "adult hands ironing over baking paper laid on the bead designs",
        "hands threading a string through a top bead of the fused pumpkin"
      ],
      "imagesEtapes": [
        "assets/creations/citrouille-fantome-perles/etape-1.webp",
        "assets/creations/citrouille-fantome-perles/etape-2.webp",
        "assets/creations/citrouille-fantome-perles/etape-3.webp",
        "assets/creations/citrouille-fantome-perles/etape-4.webp",
        "assets/creations/citrouille-fantome-perles/etape-5.webp"
      ]
    },
    {
      "id": "masque-chat",
      "image": "assets/creations/masque-chat/resultat.webp",
      "titre": "Masque de chat noir",
      "type": "Accessoire",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "papier noir",
        "colle",
        "ciseaux",
        "élastiques",
        "perforatrice",
        "crayon"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un masque de chat noir aux grandes oreilles et aux moustaches, pour Halloween ou une fête.",
      "etapes": [
        "Dessine sur le carton un masque de la largeur de ton visage, avec deux oreilles pointues; demande à un adulte de marquer la place des yeux.",
        "Découpe le masque et les trous des yeux, puis colle le papier noir dessus et recoupe ce qui dépasse.",
        "Colle deux triangles roses dans les oreilles et un petit nez rose au milieu.",
        "Découpe six fines bandes de papier blanc pour les moustaches et colle-les de chaque côté du nez.",
        "Perce un trou de chaque côté et noue un élastique à la bonne taille."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Fais découper les yeux par un adulte si le carton est épais.",
      "en": {
        "titre": "Black cat mask",
        "description": "A black cat mask with big ears and whiskers, for Halloween or a party.",
        "etapes": [
          "Draw a mask as wide as your face on the cardboard, with two pointy ears; ask an adult to mark where the eyes go.",
          "Cut out the mask and the eye holes, then glue the black paper on and trim what sticks out.",
          "Glue two pink triangles inside the ears and a small pink nose in the middle.",
          "Cut six thin strips of white paper for whiskers and glue them on each side of the nose.",
          "Punch a hole on each side and tie an elastic to the right size."
        ],
        "securite": "Use round-tip scissors. Ask an adult to cut the eyes if the cardboard is thick."
      },
      "promptImage": "the same black cat mask with pointy ears, pink inner ears and nose and white paper whiskers, lying on a table next to a small pumpkin",
      "promptsEtapes": [
        "a hand drawing a mask shape with two pointy ears on cardboard",
        "hands cutting out the cardboard mask covered with black paper with round-tip scissors",
        "hands gluing pink triangles inside the ears and a small pink nose",
        "hands gluing thin white paper whiskers on each side of the nose",
        "hands tying a thin elastic through holes on each side of the mask"
      ],
      "imagesEtapes": [
        "assets/creations/masque-chat/etape-1.webp",
        "assets/creations/masque-chat/etape-2.webp",
        "assets/creations/masque-chat/etape-3.webp",
        "assets/creations/masque-chat/etape-4.webp",
        "assets/creations/masque-chat/etape-5.webp"
      ]
    },
    {
      "id": "chauves-souris-rouleaux",
      "image": "assets/creations/chauves-souris-rouleaux/resultat.webp",
      "titre": "Chauves-souris en rouleaux",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "rouleau en carton",
        "gouache",
        "papier noir",
        "colle",
        "ciseaux",
        "ficelle",
        "pinceau"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Des chauves-souris rondes aux ailes déployées, à suspendre la tête en bas.",
      "etapes": [
        "Peins un rouleau en carton en noir et laisse-le sécher.",
        "Replie le haut du rouleau vers l’intérieur, d’un côté puis de l’autre, pour former deux oreilles pointues.",
        "Plie une feuille noire en deux et découpe une aile en zigzag sur le pli : en l’ouvrant, tu as deux ailes.",
        "Colle les ailes au dos du rouleau, puis colle deux yeux en papier blanc et dessine deux petits crocs.",
        "Scotche une ficelle sous le rouleau et suspends ta chauve-souris la tête en bas."
      ],
      "securite": "Protège la table avec du papier journal. Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Cardboard tube bats",
        "description": "Round bats with spread wings, to hang upside down.",
        "etapes": [
          "Paint a cardboard tube black and let it dry.",
          "Fold the top of the tube inward, one side then the other, to form two pointy ears.",
          "Fold a black sheet in half and cut a zigzag wing on the fold: when you open it, you have two wings.",
          "Glue the wings on the back of the tube, then glue on two white paper eyes and draw two little fangs.",
          "Tape a string under the tube and hang your bat upside down."
        ],
        "securite": "Cover the table with newspaper. Use round-tip scissors."
      },
      "promptImage": "the same black cardboard tube bat with zigzag paper wings and white eyes hanging upside down from a shelf on a string",
      "promptsEtapes": [
        "a hand painting a cardboard tube black with a brush",
        "hands folding the top of the black tube inward to make two pointy ears",
        "hands cutting a zigzag wing shape on the fold of a black paper sheet",
        "hands gluing the black paper wings and white eyes on the tube",
        "hands tying a string under the tube to hang the bat upside down"
      ],
      "imagesEtapes": [
        "assets/creations/chauves-souris-rouleaux/etape-1.webp",
        "assets/creations/chauves-souris-rouleaux/etape-2.webp",
        "assets/creations/chauves-souris-rouleaux/etape-3.webp",
        "assets/creations/chauves-souris-rouleaux/etape-4.webp",
        "assets/creations/chauves-souris-rouleaux/etape-5.webp"
      ]
    },
    {
      "id": "fantomes-bocal",
      "image": "assets/creations/fantomes-bocal/resultat.webp",
      "titre": "Fantômes lumineux en bocal",
      "type": "Déco",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "bocal en verre",
        "gaze",
        "colle",
        "papier noir",
        "ciseaux",
        "bougie LED"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des bocaux enveloppés de gaze qui deviennent des petits fantômes doux quand la lumière s’allume.",
      "etapes": [
        "Lave et sèche un bocal en verre, puis enlève l’étiquette.",
        "Enduis l’extérieur de colle diluée avec un peu d’eau.",
        "Enroule la gaze autour du bocal en laissant des plis, et lisse avec les doigts.",
        "Découpe deux yeux ovales et une bouche ronde dans le papier noir et colle-les sur la gaze.",
        "Laisse sécher, puis pose une bougie LED allumée dans le bocal."
      ],
      "securite": "Utilise seulement une bougie LED, jamais une vraie flamme dans le bocal. Protège la table avec du papier journal.",
      "en": {
        "titre": "Glowing ghost jars",
        "description": "Jars wrapped in gauze that become gentle little ghosts when the light turns on.",
        "etapes": [
          "Wash and dry a glass jar, then remove the label.",
          "Brush the outside with glue diluted with a little water.",
          "Wrap the gauze around the jar, leaving some folds, and smooth it with your fingers.",
          "Cut two oval eyes and a round mouth from the black paper and glue them on the gauze.",
          "Let it dry, then put a lit LED candle inside the jar."
        ],
        "securite": "Only use an LED candle, never a real flame in the jar. Cover the table with newspaper."
      },
      "promptImage": "the same glass jar wrapped in white gauze with black paper ghost eyes and mouth, glowing softly from an LED candle inside, on a shelf at dusk",
      "promptsEtapes": [
        "hands peeling the label off a clean glass jar",
        "a hand brushing diluted white glue on the outside of the jar",
        "hands wrapping white gauze around the jar with soft folds",
        "hands gluing two black paper oval eyes and a round mouth on the gauze",
        "a hand placing a lit LED tea light inside the gauze ghost jar"
      ],
      "imagesEtapes": [
        "assets/creations/fantomes-bocal/etape-1.webp",
        "assets/creations/fantomes-bocal/etape-2.webp",
        "assets/creations/fantomes-bocal/etape-3.webp",
        "assets/creations/fantomes-bocal/etape-4.webp",
        "assets/creations/fantomes-bocal/etape-5.webp"
      ]
    },
    {
      "id": "araignee-pompon",
      "image": "assets/creations/araignee-pompon/resultat.webp",
      "titre": "Araignée pompon",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "laine",
        "carton",
        "ciseaux",
        "cure-pipes",
        "colle",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une araignée toute ronde en pompon de laine noire, avec ses huit pattes pliées.",
      "etapes": [
        "Découpe deux ronds de carton de 6 cm avec un trou de 2 cm au centre, et pose-les l’un sur l’autre.",
        "Enroule la laine noire tout autour en passant par le trou, jusqu’à ce qu’il soit presque bouché.",
        "Coupe la laine entre les deux cartons, noue un fil bien serré entre eux, puis enlève les cartons.",
        "Glisse quatre cure-pipes noirs à travers le pompon pour faire huit pattes, et plie-les en zigzag.",
        "Colle deux yeux et suspends l’araignée avec le fil du nœud."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Pom-pom spider",
        "description": "A round black wool pom-pom spider with eight bent legs.",
        "etapes": [
          "Cut two 6 cm cardboard circles with a 2 cm hole in the center, and put them together.",
          "Wind the black wool all around through the hole until it is almost filled.",
          "Cut the wool between the two pieces of cardboard, tie a thread tightly between them, then remove the cardboard.",
          "Push four black pipe cleaners through the pom-pom to make eight legs, and bend them in zigzags.",
          "Glue on two eyes and hang the spider by the thread of the knot."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same fluffy black wool pom-pom spider with eight bent black pipe cleaner legs and two eyes, hanging from a string by a window",
      "promptsEtapes": [
        "hands cutting two cardboard rings with round-tip scissors",
        "hands winding black wool around the stacked cardboard rings through the center hole",
        "hands tying a thread tightly between the cardboard rings after cutting the wool",
        "hands pushing black pipe cleaners through the black pom-pom and bending them as legs",
        "hands gluing two eyes on the pom-pom spider"
      ],
      "imagesEtapes": [
        "assets/creations/araignee-pompon/etape-1.webp",
        "assets/creations/araignee-pompon/etape-2.webp",
        "assets/creations/araignee-pompon/etape-3.webp",
        "assets/creations/araignee-pompon/etape-4.webp",
        "assets/creations/araignee-pompon/etape-5.webp"
      ]
    },
    {
      "id": "momie-bocal",
      "image": "assets/creations/momie-bocal/resultat.webp",
      "titre": "Momie en bocal",
      "type": "Déco",
      "duree": 25,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "bocal en verre",
        "ruban de masquage",
        "gaze",
        "colle",
        "papier",
        "feutres",
        "bougie LED"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un bocal entouré de bandelettes, avec deux gros yeux qui dépassent : une momie lumineuse.",
      "etapes": [
        "Lave et sèche un bocal, puis enlève l’étiquette.",
        "Enroule des bandes de gaze ou de ruban de masquage autour du bocal, en les croisant un peu.",
        "Laisse une fente libre au milieu pour les yeux.",
        "Découpe deux ronds blancs, dessine des pupilles et colle-les dans la fente.",
        "Pose une bougie LED allumée dans le bocal et éteins la lumière."
      ],
      "securite": "Utilise seulement une bougie LED, jamais une vraie flamme dans le bocal.",
      "en": {
        "titre": "Mummy jar",
        "description": "A jar wrapped in bandages, with two big eyes peeking out: a glowing mummy.",
        "etapes": [
          "Wash and dry a jar, then remove the label.",
          "Wind strips of gauze or masking tape around the jar, crossing them a little.",
          "Leave a free gap in the middle for the eyes.",
          "Cut two white circles, draw pupils and glue them in the gap.",
          "Put a lit LED candle in the jar and turn off the light."
        ],
        "securite": "Only use an LED candle, never a real flame in the jar."
      },
      "promptImage": "the same jar wrapped in crossed cream bandage strips with two big googly paper eyes peeking from a gap, glowing from an LED candle inside",
      "promptsEtapes": [
        "hands peeling the label off a clean glass jar",
        "hands winding strips of cream masking tape around the jar, crossing them",
        "hands leaving a horizontal gap free in the middle of the wrapped jar",
        "hands gluing two round white paper eyes with drawn pupils in the gap",
        "a hand placing a lit LED tea light into the mummy jar"
      ],
      "imagesEtapes": [
        "assets/creations/momie-bocal/etape-1.webp",
        "assets/creations/momie-bocal/etape-2.webp",
        "assets/creations/momie-bocal/etape-3.webp",
        "assets/creations/momie-bocal/etape-4.webp",
        "assets/creations/momie-bocal/etape-5.webp"
      ]
    },
    {
      "id": "sac-bonbons",
      "image": "assets/creations/sac-bonbons/resultat.webp",
      "titre": "Sac à bonbons d’Halloween",
      "type": "Papier",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "sac en papier",
        "papier",
        "colle",
        "ciseaux",
        "feutres",
        "perforatrice",
        "ruban"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Un sac en papier décoré en citrouille ou en monstre pour la chasse aux bonbons.",
      "etapes": [
        "Choisis ton personnage : citrouille, monstre vert ou chat noir.",
        "Découpe dans du papier de couleur un grand rectangle de la taille de la face du sac et colle-le.",
        "Découpe les yeux, la bouche et les dents dans du papier noir et blanc, et colle-les.",
        "Ajoute des détails au feutre : cicatrices, moustaches ou feuilles de citrouille.",
        "Perce deux trous en haut de chaque côté et passe un ruban pour faire les anses."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Halloween treat bag",
        "description": "A paper bag decorated as a pumpkin or a monster for trick-or-treating.",
        "etapes": [
          "Choose your character: pumpkin, green monster or black cat.",
          "Cut a big rectangle of colored paper the size of the front of the bag and glue it on.",
          "Cut the eyes, the mouth and the teeth from black and white paper, and glue them on.",
          "Add details with a marker: stitches, whiskers or pumpkin leaves.",
          "Punch two holes at the top on each side and thread a ribbon to make the handles."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same brown paper bag decorated as an orange pumpkin face with ribbon handles, standing by a front door with a few wrapped sweets",
      "promptsEtapes": [
        "hands laying out orange, green and black paper next to a plain brown paper bag",
        "hands gluing a big orange paper rectangle on the front of the bag",
        "hands gluing black paper triangle eyes and a jagged mouth on the orange paper",
        "a hand drawing green pumpkin leaves with a marker on the bag",
        "hands threading a ribbon through punched holes at the top of the bag"
      ],
      "imagesEtapes": [
        "assets/creations/sac-bonbons/etape-1.webp",
        "assets/creations/sac-bonbons/etape-2.webp",
        "assets/creations/sac-bonbons/etape-3.webp",
        "assets/creations/sac-bonbons/etape-4.webp",
        "assets/creations/sac-bonbons/etape-5.webp"
      ]
    },
    {
      "id": "guirlande-chauves-souris",
      "image": "assets/creations/guirlande-chauves-souris/resultat.webp",
      "titre": "Guirlande de chauves-souris",
      "type": "Papier",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier noir",
        "crayon",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une bande de papier pliée en accordéon donne toute une ronde de chauves-souris qui se tiennent par les ailes.",
      "etapes": [
        "Coupe une bande de papier noir de 10 cm de haut et plie-la en accordéon en cinq épaisseurs.",
        "Dessine une demi-chauve-souris sur le dessus, avec le bout de l’aile qui touche le bord plié.",
        "Découpe en suivant le dessin, sans couper les bouts d’ailes sur les plis.",
        "Déplie doucement : les chauves-souris se tiennent toutes ensemble.",
        "Dessine des yeux au feutre blanc et accroche la guirlande au-dessus d’une porte."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Bat paper chain",
        "description": "A strip of paper folded like an accordion gives a whole row of bats holding wings.",
        "etapes": [
          "Cut a 10 cm tall strip of black paper and fold it like an accordion into five layers.",
          "Draw half a bat on top, with the wing tip touching the folded edge.",
          "Cut along the drawing, without cutting the wing tips on the folds.",
          "Gently unfold: the bats are all joined together.",
          "Draw eyes with a white marker and hang the chain above a door."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same chain of black paper bats joined at the wing tips with white marker eyes, hanging above a doorway",
      "promptsEtapes": [
        "hands folding a long strip of black paper like an accordion",
        "a hand drawing half a bat shape in white pencil on the folded black paper",
        "hands cutting the bat shape through all layers with round-tip scissors",
        "hands gently unfolding a chain of joined black paper bats",
        "a hand drawing small eyes on the bats with a white marker"
      ],
      "imagesEtapes": [
        "assets/creations/guirlande-chauves-souris/etape-1.webp",
        "assets/creations/guirlande-chauves-souris/etape-2.webp",
        "assets/creations/guirlande-chauves-souris/etape-3.webp",
        "assets/creations/guirlande-chauves-souris/etape-4.webp",
        "assets/creations/guirlande-chauves-souris/etape-5.webp"
      ]
    },
    {
      "id": "bracelet-promenade",
      "image": "assets/creations/bracelet-promenade/resultat.webp",
      "titre": "Bracelet de promenade",
      "type": "Bijoux",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "ruban adhésif"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un bracelet collant à l’envers, à remplir de petites feuilles, de pétales et de graines pendant une balade.",
      "etapes": [
        "Avant de partir, enroule un morceau de ruban adhésif large autour de ton poignet, côté collant vers l’extérieur.",
        "Ferme-le sans serrer, en collant un bout sur l’autre.",
        "Pendant la promenade, cherche des petites feuilles, des pétales, des graines ailées ou de la mousse.",
        "Colle-les un par un sur le bracelet, en mélangeant les couleurs et les formes.",
        "À la maison, retire-le doucement et colle-le dans ton carnet pour garder le souvenir de la balade."
      ],
      "securite": "Ne ramasse que ce qui est tombé par terre, et jamais de champignons ni de baies.",
      "en": {
        "titre": "Nature walk bracelet",
        "description": "A sticky inside-out bracelet to fill with little leaves, petals and seeds during a walk.",
        "etapes": [
          "Before you set off, wrap a piece of wide tape around your wrist, sticky side out.",
          "Close it loosely by sticking one end onto the other.",
          "During the walk, look for little leaves, petals, winged seeds or moss.",
          "Stick them one by one on the bracelet, mixing colors and shapes.",
          "At home, take it off gently and stick it in your notebook to remember the walk."
        ],
        "securite": "Only pick up what has fallen on the ground, and never mushrooms or berries."
      },
      "promptImage": "the same tape bracelet covered with small autumn leaves, petals and winged seeds, lying open on a notebook page next to a pencil",
      "promptsEtapes": [
        "hands wrapping a strip of wide clear tape around a child’s wrist, sticky side out",
        "hands closing the tape bracelet loosely by sticking one end on the other",
        "a child’s hand picking up a small yellow leaf from a path, only the hand and arm with the bracelet visible",
        "hands sticking a small red leaf and a winged seed on the tape bracelet",
        "hands gently laying the full tape bracelet flat on a notebook page"
      ],
      "imagesEtapes": [
        "assets/creations/bracelet-promenade/etape-1.webp",
        "assets/creations/bracelet-promenade/etape-2.webp",
        "assets/creations/bracelet-promenade/etape-3.webp",
        "assets/creations/bracelet-promenade/etape-4.webp",
        "assets/creations/bracelet-promenade/etape-5.webp"
      ]
    },
    {
      "id": "mandala-nature",
      "image": "assets/creations/mandala-nature/resultat.webp",
      "titre": "Mandala de nature",
      "type": "Déco",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "feuilles d’arbre",
        "caillou",
        "pommes de pin",
        "graines"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un grand cercle de feuilles, de cailloux et de graines posé au sol, comme une rosace d’automne.",
      "etapes": [
        "Ramasse des trésors d’automne : feuilles de couleurs, glands, petits cailloux, pommes de pin, brindilles.",
        "Trie-les par couleur et par forme sur un coin de table ou de jardin.",
        "Pose une pomme de pin ou un gros caillou au centre.",
        "Fais des anneaux autour, chacun avec une seule sorte de trésor, en gardant le même écart.",
        "Prends une photo d’en haut pour garder ton mandala, puis rends les trésors à la nature."
      ],
      "securite": "Lave-toi les mains après; ne ramasse ni champignons ni baies.",
      "en": {
        "titre": "Nature mandala",
        "description": "A big circle of leaves, stones and seeds laid on the ground, like an autumn rose window.",
        "etapes": [
          "Gather autumn treasures: colored leaves, acorns, small stones, pine cones, twigs.",
          "Sort them by color and shape on a corner of the table or garden.",
          "Put a pine cone or a big stone in the center.",
          "Make rings around it, each with just one kind of treasure, keeping the same gap.",
          "Take a photo from above to keep your mandala, then give the treasures back to nature."
        ],
        "securite": "Wash your hands afterward; do not pick mushrooms or berries."
      },
      "promptImage": "the same circular nature mandala of rings of red, orange and yellow leaves, acorns and pebbles around a pine cone, seen from above on a wooden deck",
      "promptsEtapes": [
        "hands holding a pile of autumn leaves, acorns, pebbles and a pine cone",
        "hands sorting the leaves, acorns and pebbles into small piles by color",
        "a hand placing a pine cone in the center of the wooden deck",
        "hands laying a ring of orange leaves evenly around the pine cone, then a ring of acorns",
        "hands holding a phone above the finished circular mandala to take a picture, the phone screen dark"
      ],
      "imagesEtapes": [
        "assets/creations/mandala-nature/etape-1.webp",
        "assets/creations/mandala-nature/etape-2.webp",
        "assets/creations/mandala-nature/etape-3.webp",
        "assets/creations/mandala-nature/etape-4.webp",
        "assets/creations/mandala-nature/etape-5.webp"
      ]
    },
    {
      "id": "organiseur-bureau",
      "image": "assets/creations/organiseur-bureau/resultat.webp",
      "titre": "Organiseur de bureau en récup",
      "type": "Déco",
      "duree": 45,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "boîte de céréales",
        "rouleau en carton",
        "papier",
        "colle",
        "ciseaux",
        "carton"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une boîte de céréales et trois rouleaux habillés de papier pour ranger crayons, règle et ciseaux.",
      "etapes": [
        "Coupe le haut d’une boîte de céréales en biais, plus bas devant que derrière.",
        "Coupe trois rouleaux en carton à des hauteurs différentes.",
        "Recouvre la boîte et les rouleaux de papier décoré, en collant bien les bords à l’intérieur.",
        "Colle les rouleaux serrés les uns contre les autres devant la boîte, sur un socle en carton.",
        "Laisse sécher une demi-heure, puis range tes crayons, ta règle et tes ciseaux."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Demande à un adulte de commencer la coupe si le carton est épais.",
      "en": {
        "titre": "Upcycled desk organizer",
        "description": "A cereal box and three tubes covered in paper to hold pencils, ruler and scissors.",
        "etapes": [
          "Cut the top of a cereal box at a slant, lower at the front than at the back.",
          "Cut three cardboard tubes to different heights.",
          "Cover the box and the tubes with patterned paper, gluing the edges well on the inside.",
          "Glue the tubes tightly side by side in front of the box, on a cardboard base.",
          "Let it dry for half an hour, then put away your pencils, ruler and scissors."
        ],
        "securite": "Use round-tip scissors. Ask an adult to start the cut if the cardboard is thick."
      },
      "promptImage": "the same desk organizer made of a slanted cereal box and three tubes covered in lavender and peach patterned paper, filled with pencils, a ruler and scissors on a desk",
      "promptsEtapes": [
        "hands cutting the top of a cereal box at a slant with round-tip scissors",
        "hands cutting a cardboard tube shorter with round-tip scissors next to two other tubes",
        "hands wrapping lavender patterned paper around the cereal box and gluing the edges inside",
        "hands gluing the three covered tubes side by side in front of the box on a cardboard base",
        "hands placing colored pencils and a ruler into the finished organizer"
      ],
      "imagesEtapes": [
        "assets/creations/organiseur-bureau/etape-1.webp",
        "assets/creations/organiseur-bureau/etape-2.webp",
        "assets/creations/organiseur-bureau/etape-3.webp",
        "assets/creations/organiseur-bureau/etape-4.webp",
        "assets/creations/organiseur-bureau/etape-5.webp"
      ]
    },
    {
      "id": "porte-revues",
      "image": "assets/creations/porte-revues/resultat.webp",
      "titre": "Porte-revues en boîte de céréales",
      "type": "Déco",
      "duree": 40,
      "attente": 30,
      "difficulte": "Facile",
      "materiel": [
        "boîte de céréales",
        "papier",
        "colle",
        "ciseaux",
        "règle",
        "crayon"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une boîte de céréales découpée en biais qui range tes magazines, cahiers et bandes dessinées.",
      "etapes": [
        "Couche la boîte sur le côté et trace au crayon une diagonale, du haut à l’arrière jusqu’à un tiers de la hauteur devant.",
        "Reporte le même trait de l’autre côté, puis découpe en suivant les traits.",
        "Recouvre la boîte de papier, en commençant par les grands côtés et en repliant les bords.",
        "Décore avec des bandes de papier, des formes découpées ou ton prénom en grandes lettres.",
        "Laisse sécher, puis range-y tes magazines debout."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Cereal box magazine holder",
        "description": "A cereal box cut at a slant to hold your magazines, notebooks and comics.",
        "etapes": [
          "Lay the box on its side and draw a pencil diagonal from the top at the back to a third of the height at the front.",
          "Copy the same line on the other side, then cut along the lines.",
          "Cover the box with paper, starting with the large sides and folding the edges over.",
          "Decorate with paper strips, cut-out shapes or your name in big letters.",
          "Let it dry, then stand your magazines up inside."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same cereal box magazine holder cut at a slant, covered in sage green paper with peach paper shapes, holding magazines and comics on a shelf",
      "promptsEtapes": [
        "a hand drawing a diagonal pencil line on the side of a cereal box with a ruler",
        "hands cutting along the diagonal line on the cereal box with round-tip scissors",
        "hands covering the cut box with sage green paper and folding the edges",
        "hands gluing peach paper shapes on the covered box",
        "hands standing a few magazines up inside the finished holder"
      ],
      "imagesEtapes": [
        "assets/creations/porte-revues/etape-1.webp",
        "assets/creations/porte-revues/etape-2.webp",
        "assets/creations/porte-revues/etape-3.webp",
        "assets/creations/porte-revues/etape-4.webp",
        "assets/creations/porte-revues/etape-5.webp"
      ]
    },
    {
      "id": "couverture-carnet-tissu",
      "image": "assets/creations/couverture-carnet-tissu/resultat.webp",
      "titre": "Couverture de carnet en tissu",
      "type": "Couture",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "tissu en coton",
        "carnet",
        "colle",
        "ciseaux",
        "règle",
        "ruban"
      ],
      "cout": 1,
      "occasions": [
        "cadeau"
      ],
      "description": "Une couverture en tissu collée sur un carton de carnet, avec un ruban pour marquer la page.",
      "etapes": [
        "Ouvre ton carnet à plat sur l’envers du tissu et trace tout autour en laissant 2 cm de marge.",
        "Découpe le tissu, puis coupe les coins en biais pour que les rabats ne soient pas trop épais.",
        "Enduis la couverture de colle et pose le carnet ouvert au milieu du tissu; lisse bien.",
        "Rabats les marges à l’intérieur et colle-les, en commençant par le haut et le bas.",
        "Colle un ruban à l’intérieur du dos pour marquer la page, puis laisse sécher fermé sous un livre."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Fabric notebook cover",
        "description": "A fabric cover glued onto a notebook’s cardboard, with a ribbon to mark your page.",
        "etapes": [
          "Open your notebook flat on the back of the fabric and trace all around, leaving a 2 cm margin.",
          "Cut out the fabric, then cut the corners at a slant so the flaps are not too thick.",
          "Spread glue on the cover and place the open notebook in the middle of the fabric; smooth it well.",
          "Fold the margins inside and glue them, starting with the top and bottom.",
          "Glue a ribbon inside the spine to mark the page, then let it dry closed under a book."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same notebook covered in a small-flowered lavender cotton fabric with a peach ribbon bookmark hanging out, on a desk next to a pencil",
      "promptsEtapes": [
        "hands tracing around an open notebook on the back of lavender flowered fabric with a 2 cm margin",
        "hands cutting the corners of the fabric at a slant with round-tip scissors",
        "hands pressing the open notebook covered in glue onto the middle of the fabric",
        "hands folding the fabric margins inside the cover and gluing them",
        "hands gluing a peach ribbon inside the spine of the notebook"
      ],
      "imagesEtapes": [
        "assets/creations/couverture-carnet-tissu/etape-1.webp",
        "assets/creations/couverture-carnet-tissu/etape-2.webp",
        "assets/creations/couverture-carnet-tissu/etape-3.webp",
        "assets/creations/couverture-carnet-tissu/etape-4.webp",
        "assets/creations/couverture-carnet-tissu/etape-5.webp"
      ]
    },
    {
      "id": "calendrier-perpetuel",
      "image": "assets/creations/calendrier-perpetuel/resultat.webp",
      "titre": "Calendrier perpétuel",
      "type": "Déco",
      "duree": 50,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "carton",
        "bristol",
        "feutres",
        "ciseaux",
        "règle",
        "pinces à linge",
        "ficelle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des cartes de jours, de dates et de mois à changer chaque matin, pinces sur une ficelle.",
      "etapes": [
        "Coupe un rectangle de carton pour le fond et décore-le, puis scotche trois ficelles horizontales derrière.",
        "Découpe des cartes de bristol de 5 × 7 cm : 7 pour les jours, 31 pour les dates, 12 pour les mois.",
        "Écris un jour par carte, puis les nombres de 1 à 31, puis les mois, avec une couleur par série.",
        "Décore les cartes des mois avec un petit dessin de saison.",
        "Accroche la carte du jour, la date et le mois avec des pinces à linge, et change-les chaque matin."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Perpetual calendar",
        "description": "Day, date and month cards to change every morning, pegged on strings.",
        "etapes": [
          "Cut a cardboard rectangle for the backing and decorate it, then tape three horizontal strings across the back.",
          "Cut 5 × 7 cm card stock cards: 7 for the days, 31 for the dates, 12 for the months.",
          "Write one day per card, then the numbers 1 to 31, then the months, with one color per set.",
          "Decorate the month cards with a small seasonal drawing.",
          "Peg today’s day, date and month with clothespins, and change them every morning."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same perpetual calendar: a decorated cardboard board with three strings holding colored cards with clothespins, on a bedroom wall",
      "promptsEtapes": [
        "hands taping three strings across a decorated cardboard rectangle",
        "hands cutting small rectangles of colored card stock with round-tip scissors and a ruler",
        "a hand writing on small cards with a marker, the writing shown as abstract unreadable marks, three colored piles of cards",
        "a hand drawing a small leaf on a month card",
        "hands clipping three cards onto the strings with wooden clothespins"
      ],
      "imagesEtapes": [
        "assets/creations/calendrier-perpetuel/etape-1.webp",
        "assets/creations/calendrier-perpetuel/etape-2.webp",
        "assets/creations/calendrier-perpetuel/etape-3.webp",
        "assets/creations/calendrier-perpetuel/etape-4.webp",
        "assets/creations/calendrier-perpetuel/etape-5.webp"
      ]
    },
    {
      "id": "tableau-memo-elastiques",
      "image": "assets/creations/tableau-memo-elastiques/resultat.webp",
      "titre": "Tableau mémo à rubans croisés",
      "type": "Déco",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "tissu en coton",
        "ruban",
        "ruban adhésif",
        "punaise",
        "ciseaux",
        "boutons",
        "colle forte"
      ],
      "cout": 1,
      "occasions": [],
      "description": "Un carton habillé de tissu et de rubans croisés où l’on glisse photos, cartes et petits mots.",
      "etapes": [
        "Découpe un carton de 30 × 40 cm et un morceau de tissu plus grand de 5 cm de chaque côté.",
        "Pose le carton sur l’envers du tissu, rabats les bords derrière et scotche-les bien tendus.",
        "Tends des rubans en diagonale dans un sens, puis dans l’autre, pour faire des losanges; scotche les bouts derrière.",
        "Demande à un adulte de coller un bouton à chaque croisement pour tenir les rubans.",
        "Glisse tes photos, cartes et petits mots sous les rubans."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. La colle forte est posée par un adulte.",
      "en": {
        "titre": "Ribbon memo board",
        "description": "A cardboard board covered with fabric and crossed ribbons to tuck in photos, cards and notes.",
        "etapes": [
          "Cut a 30 × 40 cm piece of cardboard and a piece of fabric 5 cm bigger on each side.",
          "Place the cardboard on the back of the fabric, fold the edges behind and tape them tight.",
          "Stretch ribbons diagonally one way, then the other, to make diamonds; tape the ends behind.",
          "Ask an adult to glue a button at each crossing to hold the ribbons.",
          "Tuck your photos, cards and notes under the ribbons."
        ],
        "securite": "Use round-tip scissors. An adult applies the strong glue."
      },
      "promptImage": "the same memo board covered in peach fabric with crossed lavender ribbons and buttons at the crossings, holding postcards and small drawings, on a bedroom wall",
      "promptsEtapes": [
        "hands cutting a piece of peach fabric larger than a cardboard rectangle",
        "hands folding the fabric edges behind the cardboard and taping them tight",
        "hands stretching lavender ribbons diagonally across the board in a diamond pattern",
        "adult hands gluing a button at a ribbon crossing while a child holds the board",
        "hands tucking a postcard and a small drawing under the ribbons"
      ],
      "imagesEtapes": [
        "assets/creations/tableau-memo-elastiques/etape-1.webp",
        "assets/creations/tableau-memo-elastiques/etape-2.webp",
        "assets/creations/tableau-memo-elastiques/etape-3.webp",
        "assets/creations/tableau-memo-elastiques/etape-4.webp",
        "assets/creations/tableau-memo-elastiques/etape-5.webp"
      ]
    },
    {
      "id": "pinces-washi",
      "image": "assets/creations/pinces-washi/resultat.webp",
      "titre": "Pinces décorées au ruban washi",
      "type": "Accessoire",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "pinces à linge",
        "ruban adhésif décoratif",
        "ciseaux",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des pinces en bois habillées de rubans à motifs, pour tenir tes papiers ou fermer un sachet.",
      "etapes": [
        "Choisis trois ou quatre rubans adhésifs décoratifs qui vont bien ensemble.",
        "Colle une bande de ruban sur le dessus d’une pince en bois, en la laissant dépasser un peu.",
        "Coupe ce qui dépasse aux deux bouts avec les ciseaux, bien au ras du bois.",
        "Décore les côtés de la pince au feutre : points, rayures ou petits cœurs.",
        "Accroche tes pinces sur une ficelle pour suspendre des dessins ou fermer un sachet."
      ],
      "securite": "Utilise des ciseaux à bouts ronds.",
      "en": {
        "titre": "Washi tape clothespins",
        "description": "Wooden clothespins dressed in patterned tape, to hold papers or close a bag.",
        "etapes": [
          "Pick three or four decorative tapes that go well together.",
          "Stick a strip of tape on top of a wooden clothespin, letting it stick out a little.",
          "Trim the ends with scissors, right at the edge of the wood.",
          "Decorate the sides of the pin with a marker: dots, stripes or little hearts.",
          "Clip your pins on a string to hang drawings or close a bag."
        ],
        "securite": "Use round-tip scissors."
      },
      "promptImage": "the same wooden clothespins covered in patterned pastel washi tape, clipping small drawings on a string above a desk",
      "promptsEtapes": [
        "hands choosing between four rolls of pastel patterned washi tape next to wooden clothespins",
        "hands sticking a strip of patterned tape on top of a wooden clothespin",
        "hands trimming the tape ends at the edge of the clothespin with round-tip scissors",
        "a hand drawing small dots on the side of a clothespin with a marker",
        "hands clipping the decorated clothespins on a string with small drawings"
      ],
      "imagesEtapes": [
        "assets/creations/pinces-washi/etape-1.webp",
        "assets/creations/pinces-washi/etape-2.webp",
        "assets/creations/pinces-washi/etape-3.webp",
        "assets/creations/pinces-washi/etape-4.webp",
        "assets/creations/pinces-washi/etape-5.webp"
      ]
    },
    {
      "id": "trousse-brique-lait",
      "image": "assets/creations/trousse-brique-lait/resultat.webp",
      "titre": "Trousse en brique de lait",
      "type": "Couture",
      "duree": 45,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "brique de lait",
        "ruban adhésif décoratif",
        "scratch adhésif",
        "ciseaux",
        "règle"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une brique de lait lavée devient une trousse solide et étanche, fermée par un rabat à scratch.",
      "etapes": [
        "Lave la brique, ouvre-la en grand et laisse-la sécher, puis coupe le haut pour garder un tube rectangulaire.",
        "Sur un des grands côtés, garde 8 cm de plus : ce sera le rabat; coupe les trois autres côtés à la même hauteur.",
        "Arrondis les coins du rabat et recouvre toute la brique de ruban adhésif décoratif.",
        "Colle un carré de scratch sous le rabat et l’autre carré en face, sur la trousse.",
        "Range tes crayons et ferme le rabat."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Demande à un adulte de faire la première entaille dans la brique.",
      "en": {
        "titre": "Milk carton pencil case",
        "description": "A washed milk carton becomes a sturdy, waterproof pencil case with a hook-and-loop flap.",
        "etapes": [
          "Wash the carton, open it wide and let it dry, then cut off the top to keep a rectangular tube.",
          "On one of the wide sides, keep 8 cm more: this will be the flap; cut the three other sides to the same height.",
          "Round the corners of the flap and cover the whole carton with decorative tape.",
          "Stick one hook-and-loop square under the flap and the other square opposite it on the case.",
          "Put away your pencils and close the flap."
        ],
        "securite": "Use round-tip scissors. Ask an adult to make the first cut in the carton."
      },
      "promptImage": "the same milk carton pencil case covered in lavender and peach patterned tape with a rounded flap closed, a pencil poking out, on a school desk",
      "promptsEtapes": [
        "hands rinsing an empty milk carton under a tap, only hands and the carton visible",
        "hands cutting the sides of the carton leaving one taller side as a flap with round-tip scissors",
        "hands covering the carton with strips of lavender patterned tape",
        "hands sticking a small square of hook-and-loop tape under the flap",
        "hands sliding pencils into the carton pencil case and closing the flap"
      ],
      "imagesEtapes": [
        "assets/creations/trousse-brique-lait/etape-1.webp",
        "assets/creations/trousse-brique-lait/etape-2.webp",
        "assets/creations/trousse-brique-lait/etape-3.webp",
        "assets/creations/trousse-brique-lait/etape-4.webp",
        "assets/creations/trousse-brique-lait/etape-5.webp"
      ]
    },
    {
      "id": "pot-crayons-laine",
      "image": "assets/creations/pot-crayons-laine/resultat.webp",
      "titre": "Pot à crayons en laine",
      "type": "Couture",
      "duree": 35,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "boîte de conserve",
        "laine",
        "colle",
        "ciseaux",
        "pompons"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une boîte de conserve entourée de laine de couleurs, toute douce, pour ranger tes feutres.",
      "etapes": [
        "Vérifie avec un adulte que le bord de la boîte ne coupe pas, puis lave-la et enlève l’étiquette.",
        "Mets un trait de colle en bas de la boîte et commence à enrouler la laine, bien serrée.",
        "Monte petit à petit, en ajoutant de la colle tous les deux tours.",
        "Change de couleur quand tu veux : coupe la laine et repars avec la nouvelle juste à côté.",
        "Arrête en haut, colle le bout à l’intérieur et ajoute un pompon sur le côté."
      ],
      "securite": "Un adulte vérifie que le bord de la boîte est lisse ou le recouvre de ruban adhésif.",
      "en": {
        "titre": "Wool pencil pot",
        "description": "A tin can wrapped in colorful wool, nice and soft, to hold your markers.",
        "etapes": [
          "Check with an adult that the edge of the can is not sharp, then wash it and remove the label.",
          "Put a line of glue at the bottom of the can and start winding the wool tightly.",
          "Work your way up, adding glue every two rounds.",
          "Change color whenever you like: cut the wool and start the new one right next to it.",
          "Stop at the top, glue the end inside and add a pom-pom on the side."
        ],
        "securite": "An adult checks that the edge of the can is smooth or covers it with tape."
      },
      "promptImage": "the same tin can wrapped in stripes of lavender, peach and sage wool with a pom-pom, filled with markers on a desk",
      "promptsEtapes": [
        "adult and child hands checking the smooth rim of a clean tin can",
        "a hand putting a line of glue at the bottom of the can and starting to wind lavender wool",
        "hands winding wool tightly up the can in neat rows",
        "hands starting a new peach wool color right next to the lavender stripe",
        "hands gluing a small pom-pom on the side of the wool-covered can"
      ],
      "imagesEtapes": [
        "assets/creations/pot-crayons-laine/etape-1.webp",
        "assets/creations/pot-crayons-laine/etape-2.webp",
        "assets/creations/pot-crayons-laine/etape-3.webp",
        "assets/creations/pot-crayons-laine/etape-4.webp",
        "assets/creations/pot-crayons-laine/etape-5.webp"
      ]
    },
    {
      "id": "acrostiche-prenom",
      "image": "assets/creations/acrostiche-prenom/resultat.webp",
      "titre": "Acrostiche de mon prénom",
      "type": "Histoires et photos",
      "duree": 30,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "feutres",
        "crayon",
        "règle"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Une jolie affiche où chaque lettre de ton prénom commence un mot qui te ressemble.",
      "etapes": [
        "Écris ton prénom en grandes lettres, l’une sous l’autre, sur le côté gauche de la feuille.",
        "Pour chaque lettre, cherche un mot ou une petite phrase qui te ressemble et qui commence par cette lettre.",
        "Écris d’abord tes mots au crayon, puis repasse-les au feutre fin.",
        "Décore les grandes lettres : rayures, pois, motifs ou couleurs différentes.",
        "Ajoute des petits dessins autour, puis affiche ton acrostiche ou offre-le à quelqu’un pour son prénom."
      ],
      "securite": "Rien de dangereux : prends ton temps pour trouver des mots qui te font plaisir.",
      "en": {
        "titre": "Name acrostic",
        "description": "A pretty poster where each letter of your name starts a word that describes you.",
        "etapes": [
          "Write your name in big letters, one under the other, down the left side of the sheet.",
          "For each letter, find a word or a short phrase that describes you and starts with that letter.",
          "Write your words in pencil first, then go over them with a fine marker.",
          "Decorate the big letters: stripes, dots, patterns or different colors.",
          "Add little drawings around them, then hang up your acrostic or give one to someone for their name."
        ],
        "securite": "Nothing dangerous: take your time to find words you like."
      },
      "promptImage": "the same poster with big decorated letters down the left side and lines of writing as abstract unreadable marks beside them, small doodles around, pinned on a bedroom wall",
      "promptsEtapes": [
        "a hand writing big letters one under the other down the left side of a sheet, shown as abstract decorative shapes",
        "a hand holding a pencil thinking above the sheet next to the big letters",
        "a hand going over pencil lines with a fine black marker, the writing shown as abstract unreadable marks",
        "a hand decorating the big letters with stripes and dots in pastel markers",
        "a hand drawing small stars and leaves around the text"
      ],
      "imagesEtapes": [
        "assets/creations/acrostiche-prenom/etape-1.webp",
        "assets/creations/acrostiche-prenom/etape-2.webp",
        "assets/creations/acrostiche-prenom/etape-3.webp",
        "assets/creations/acrostiche-prenom/etape-4.webp",
        "assets/creations/acrostiche-prenom/etape-5.webp"
      ]
    },
    {
      "id": "message-code",
      "image": "assets/creations/message-code/resultat.webp",
      "titre": "Roue à messages codés",
      "type": "Jeux",
      "duree": 35,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "carton",
        "papier",
        "attache parisienne",
        "feutres",
        "ciseaux",
        "crayon"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Deux disques en carton qui tournent l’un sur l’autre pour coder et décoder des messages secrets.",
      "etapes": [
        "Trace deux cercles sur du carton, un de 14 cm et un de 10 cm, et découpe-les.",
        "Partage le bord de chaque disque en 26 parts égales, comme les parts d’un gâteau.",
        "Écris l’alphabet sur le bord du grand disque, puis une deuxième fois sur le petit, une lettre par part.",
        "Pose le petit disque sur le grand et demande à un adulte de percer le centre pour passer l’attache parisienne.",
        "Choisis un décalage avec ton ami, tourne le petit disque et remplace chaque lettre de ton message par celle d’en face."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Le centre est percé par un adulte.",
      "en": {
        "titre": "Secret code wheel",
        "description": "Two cardboard discs that turn on each other to code and decode secret messages.",
        "etapes": [
          "Draw two circles on cardboard, one 14 cm and one 10 cm across, and cut them out.",
          "Divide the edge of each disc into 26 equal parts, like slices of a cake.",
          "Write the alphabet around the edge of the big disc, then again on the small one, one letter per slice.",
          "Put the small disc on the big one and ask an adult to pierce the center for the paper fastener.",
          "Choose a shift with your friend, turn the small disc and replace each letter of your message with the one opposite."
        ],
        "securite": "Use round-tip scissors. An adult pierces the center."
      },
      "promptImage": "the same two-layer cardboard code wheel with an outer and inner ring of abstract symbols joined by a brass fastener, next to a folded secret note on a desk",
      "promptsEtapes": [
        "hands cutting a large and a small cardboard circle with round-tip scissors",
        "a hand drawing lines from the center to divide the edge of a cardboard disc into equal slices",
        "a hand writing small symbols in each slice around the edge, shown as abstract unreadable marks",
        "adult hands pushing a brass paper fastener through the center of the two stacked discs",
        "hands turning the inner disc of the code wheel next to a folded note"
      ],
      "imagesEtapes": [
        "assets/creations/message-code/etape-1.webp",
        "assets/creations/message-code/etape-2.webp",
        "assets/creations/message-code/etape-3.webp",
        "assets/creations/message-code/etape-4.webp",
        "assets/creations/message-code/etape-5.webp"
      ]
    },
    {
      "id": "etoile-huit-branches",
      "image": "assets/creations/etoile-huit-branches/resultat.webp",
      "titre": "Étoile modulaire à huit branches",
      "type": "Origami",
      "duree": 30,
      "attente": 0,
      "difficulte": "Moyen",
      "materiel": [
        "papier origami"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Huit petits modules pliés et glissés les uns dans les autres, sans colle, pour une étoile en deux couleurs.",
      "etapes": [
        "Prends huit carrés : quatre d’une couleur, quatre d’une autre.",
        "Plie un carré en deux en triangle, rouvre-le, puis rabats deux côtés vers le pli du milieu pour faire un cerf-volant.",
        "Replie le cerf-volant en deux dans la longueur : tu as un module pointu. Fais les huit modules pareils.",
        "Glisse la pointe d’un module dans la poche d’un autre, en alternant les couleurs.",
        "Continue jusqu’au huitième module et referme l’étoile en glissant le dernier dans le premier."
      ],
      "securite": "Rien de dangereux : marque bien chaque pli avec l’ongle pour que les modules tiennent.",
      "en": {
        "titre": "Eight-point modular star",
        "description": "Eight small folded units slotted into each other, without glue, for a two-color star.",
        "etapes": [
          "Take eight squares: four of one color, four of another.",
          "Fold a square in half into a triangle, open it, then fold two sides to the middle crease to make a kite.",
          "Fold the kite in half lengthwise: you have a pointed unit. Make all eight units the same way.",
          "Slide the point of one unit into the pocket of another, alternating colors.",
          "Keep going to the eighth unit and close the star by sliding the last one into the first."
        ],
        "securite": "Nothing dangerous: crease every fold well with your fingernail so the units hold."
      },
      "promptImage": "the same eight-point modular origami star in alternating lavender and peach, hanging in a window",
      "promptsEtapes": [
        "hands laying out eight origami squares, four lavender and four peach",
        "hands folding a square into a kite shape along a center crease",
        "hands folding the kite in half lengthwise into a pointed unit, with a few finished units nearby",
        "hands sliding the point of a peach unit into the pocket of a lavender unit",
        "hands closing the circle of eight units into a star"
      ],
      "imagesEtapes": [
        "assets/creations/etoile-huit-branches/etape-1.webp",
        "assets/creations/etoile-huit-branches/etape-2.webp",
        "assets/creations/etoile-huit-branches/etape-3.webp",
        "assets/creations/etoile-huit-branches/etape-4.webp",
        "assets/creations/etoile-huit-branches/etape-5.webp"
      ]
    },
    {
      "id": "dessin-une-ligne",
      "image": "assets/creations/dessin-une-ligne/resultat.webp",
      "titre": "Dessin d’une seule ligne",
      "type": "Dessin",
      "duree": 15,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "papier",
        "feutres",
        "crayons de couleur"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un chat, un oiseau ou une fleur dessinés sans jamais lever le crayon : un défi tout simple et joli.",
      "etapes": [
        "Choisis un sujet simple : un chat assis, un oiseau, une tasse ou une fleur.",
        "Pose la pointe du feutre sur la feuille et dessine lentement le contour, sans lever le feutre.",
        "Si tu dois revenir en arrière, repasse sur un trait déjà fait plutôt que de lever le feutre.",
        "Termine en revenant près de ton point de départ.",
        "Colorie les zones fermées avec des couleurs pastel, puis recommence avec un autre animal."
      ],
      "securite": "Rien de dangereux : les traits un peu tremblés rendent le dessin plus vivant.",
      "en": {
        "titre": "One-line drawing",
        "description": "A cat, a bird or a flower drawn without ever lifting the pen: a simple, pretty challenge.",
        "etapes": [
          "Pick a simple subject: a sitting cat, a bird, a mug or a flower.",
          "Put the tip of the marker on the paper and slowly draw the outline without lifting the marker.",
          "If you need to go back, go over a line you have already drawn instead of lifting the marker.",
          "Finish by coming back near your starting point.",
          "Color the closed areas with pastel colors, then try again with another animal."
        ],
        "securite": "Nothing dangerous: slightly wobbly lines make the drawing more lively."
      },
      "promptImage": "the same sheet with a sitting cat drawn in one continuous black line, some closed areas colored in pastel, propped on a desk",
      "promptsEtapes": [
        "a hand placing the tip of a black marker on a blank sheet next to a small cat figurine as a model",
        "a hand drawing the outline of a sitting cat in one continuous line",
        "a hand going back over an existing line with the marker without lifting it",
        "a hand finishing the line near the starting point of the cat drawing",
        "a hand coloring closed areas of the one-line cat with pastel pencils"
      ],
      "imagesEtapes": [
        "assets/creations/dessin-une-ligne/etape-1.webp",
        "assets/creations/dessin-une-ligne/etape-2.webp",
        "assets/creations/dessin-une-ligne/etape-3.webp",
        "assets/creations/dessin-une-ligne/etape-4.webp",
        "assets/creations/dessin-une-ligne/etape-5.webp"
      ]
    },
    {
      "id": "craie-mouillee",
      "image": "assets/creations/craie-mouillee/resultat.webp",
      "titre": "Craie mouillée sur papier noir",
      "type": "Dessin",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "papier noir",
        "craies de trottoir",
        "eau",
        "bol"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Des craies trempées dans l’eau donnent des couleurs éclatantes et veloutées sur du papier noir.",
      "etapes": [
        "Verse un peu d’eau dans un bol.",
        "Trempe le bout d’une craie dans l’eau quelques secondes.",
        "Dessine sur le papier noir : la couleur devient vive et crémeuse.",
        "Retrempe la craie dès qu’elle sèche, et superpose les couleurs pour faire des fleurs, des feux d’artifice ou un ciel.",
        "Laisse sécher à plat : les couleurs restent bien brillantes."
      ],
      "securite": "Protège la table avec du papier journal. Lave-toi les mains à la fin.",
      "en": {
        "titre": "Wet chalk on black paper",
        "description": "Chalk dipped in water gives bright, velvety colors on black paper.",
        "etapes": [
          "Pour a little water into a bowl.",
          "Dip the end of a piece of chalk in the water for a few seconds.",
          "Draw on the black paper: the color becomes bright and creamy.",
          "Dip the chalk again as soon as it dries, and layer colors to make flowers, fireworks or a sky.",
          "Let it dry flat: the colors stay bright."
        ],
        "securite": "Cover the table with newspaper. Wash your hands at the end."
      },
      "promptImage": "the same black sheet covered with bright creamy wet-chalk flowers in pink, yellow and turquoise, pinned on a cork board",
      "promptsEtapes": [
        "a hand pouring water into a small bowl next to sticks of colored sidewalk chalk and black paper",
        "a hand dipping the end of a pink chalk stick into the bowl of water",
        "a hand drawing a bright creamy pink flower on black paper with the wet chalk",
        "a hand adding yellow and turquoise petals with wet chalk next to the pink flower",
        "the black sheet with bright chalk flowers drying flat on the table, a hand moving the bowl away"
      ],
      "imagesEtapes": [
        "assets/creations/craie-mouillee/etape-1.webp",
        "assets/creations/craie-mouillee/etape-2.webp",
        "assets/creations/craie-mouillee/etape-3.webp",
        "assets/creations/craie-mouillee/etape-4.webp",
        "assets/creations/craie-mouillee/etape-5.webp"
      ]
    },
    {
      "id": "nid-abeilles-papier-bulle",
      "image": "assets/creations/nid-abeilles-papier-bulle/resultat.webp",
      "titre": "Ruche au papier bulle",
      "type": "Dessin",
      "duree": 25,
      "attente": 30,
      "difficulte": "Très facile",
      "materiel": [
        "papier",
        "gouache",
        "papier bulle",
        "pinceau",
        "feutres",
        "ruban adhésif"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Du papier bulle peint en jaune tamponne des alvéoles de ruche, et de petites abeilles viennent s’y poser.",
      "etapes": [
        "Découpe un carré de papier bulle et scotche-le, bulles vers le haut, sur un petit carton.",
        "Peins les bulles en jaune et en orange avec le pinceau.",
        "Retourne le carton et appuie-le sur la feuille, puis soulève : les alvéoles apparaissent.",
        "Recommence à côté pour faire une grande ruche, puis laisse sécher une demi-heure.",
        "Dessine des petites abeilles au feutre noir et jaune autour des alvéoles."
      ],
      "securite": "Protège la table avec du papier journal.",
      "en": {
        "titre": "Bubble wrap honeycomb",
        "description": "Bubble wrap painted yellow stamps honeycomb cells, and little bees come to land on it.",
        "etapes": [
          "Cut a square of bubble wrap and tape it, bubbles up, onto a small piece of cardboard.",
          "Paint the bubbles yellow and orange with the brush.",
          "Turn the cardboard over and press it onto the sheet, then lift: the cells appear.",
          "Do it again next to the first print to make a big honeycomb, then let it dry for half an hour.",
          "Draw little bees with black and yellow markers around the cells."
        ],
        "securite": "Cover the table with newspaper."
      },
      "promptImage": "the same white sheet with yellow and orange bubble wrap honeycomb prints and little marker bees flying around, displayed on a shelf",
      "promptsEtapes": [
        "hands taping a square of bubble wrap bubbles up onto a small piece of cardboard",
        "a hand painting the bubbles yellow and orange with a brush",
        "hands pressing the painted bubble wrap stamp onto a white sheet",
        "hands lifting the stamp to reveal a honeycomb print next to a second print",
        "a hand drawing a small bee with black and yellow markers beside the honeycomb"
      ],
      "imagesEtapes": [
        "assets/creations/nid-abeilles-papier-bulle/etape-1.webp",
        "assets/creations/nid-abeilles-papier-bulle/etape-2.webp",
        "assets/creations/nid-abeilles-papier-bulle/etape-3.webp",
        "assets/creations/nid-abeilles-papier-bulle/etape-4.webp",
        "assets/creations/nid-abeilles-papier-bulle/etape-5.webp"
      ]
    },
    {
      "id": "labyrinthe-boite",
      "image": "assets/creations/labyrinthe-boite/resultat.webp",
      "titre": "Labyrinthe à bille en boîte",
      "type": "Jeux",
      "duree": 45,
      "attente": 20,
      "difficulte": "Moyen",
      "materiel": [
        "boîte à chaussures",
        "paille",
        "colle",
        "ciseaux",
        "bille",
        "feutres"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Un couvercle de boîte, des pailles collées en murs et une bille à guider jusqu’à l’arrivée.",
      "etapes": [
        "Dessine un départ et une arrivée sur le fond d’un couvercle de boîte à chaussures.",
        "Trace au crayon un chemin qui tourne, avec deux ou trois impasses.",
        "Coupe des morceaux de paille à la bonne longueur et colle-les sur les traits pour faire les murs.",
        "Laisse sécher vingt minutes, puis dessine des pièges ou des étoiles dans les coins.",
        "Pose la bille au départ et incline doucement la boîte pour la guider jusqu’à l’arrivée."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. Garde la bille loin des plus petits, qui pourraient l’avaler.",
      "en": {
        "titre": "Marble maze in a box",
        "description": "A box lid, straws glued down as walls and a marble to guide to the finish.",
        "etapes": [
          "Draw a start and a finish on the inside of a shoebox lid.",
          "Draw a winding path in pencil, with two or three dead ends.",
          "Cut pieces of straw to the right length and glue them on the lines to make the walls.",
          "Let it dry for twenty minutes, then draw traps or stars in the corners.",
          "Put the marble at the start and gently tilt the box to guide it to the finish."
        ],
        "securite": "Use round-tip scissors. Keep the marble away from little children, who could swallow it."
      },
      "promptImage": "the same shoebox lid maze with paper straw walls, a start circle and a finish star, a glass marble inside, on a table",
      "promptsEtapes": [
        "a hand drawing a start circle and a finish star inside a shoebox lid",
        "a hand drawing a winding path with dead ends in pencil inside the lid",
        "hands gluing pieces of paper straw along the pencil lines as maze walls",
        "a hand drawing small stars in the corners of the dried maze",
        "hands tilting the box lid to roll a glass marble through the maze"
      ],
      "imagesEtapes": [
        "assets/creations/labyrinthe-boite/etape-1.webp",
        "assets/creations/labyrinthe-boite/etape-2.webp",
        "assets/creations/labyrinthe-boite/etape-3.webp",
        "assets/creations/labyrinthe-boite/etape-4.webp",
        "assets/creations/labyrinthe-boite/etape-5.webp"
      ]
    },
    {
      "id": "mots-meles-ami",
      "image": "assets/creations/mots-meles-ami/resultat.webp",
      "titre": "Mots mêlés pour un ami",
      "type": "Jeux",
      "duree": 40,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "modèle imprimé",
        "crayon",
        "feutres",
        "gomme"
      ],
      "cout": 0,
      "occasions": [
        "cadeau",
        "à deux"
      ],
      "description": "Une grille vide à imprimer, où tu caches des mots qui parlent de ton ami avant de la lui offrir.",
      "etapes": [
        "Télécharge la grille et imprime-la.",
        "Choisis huit à dix mots qui parlent de ton ami : son prénom, son animal, son sport, son plat préféré.",
        "Écris les mots au crayon dans la grille, une lettre par case, en ligne, en colonne ou en diagonale.",
        "Remplis toutes les cases vides avec des lettres au hasard, puis repasse tout au feutre.",
        "Écris la liste des mots à trouver sur les lignes du bas et offre la grille avec un crayon."
      ],
      "securite": "Demande à un adulte d’imprimer la page si tu n’as pas l’habitude de l’imprimante.",
      "en": {
        "titre": "Word search for a friend",
        "description": "An empty grid to print, where you hide words about your friend before giving it to them.",
        "etapes": [
          "Download the grid and print it.",
          "Choose eight to ten words about your friend: their name, pet, sport, favorite food.",
          "Write the words in pencil in the grid, one letter per square, across, down or diagonally.",
          "Fill all the empty squares with random letters, then go over everything in marker.",
          "Write the list of words to find on the lines at the bottom and give the grid with a pencil."
        ],
        "securite": "Ask an adult to print the page if you are not used to the printer."
      },
      "promptImage": "the same printed word search grid filled with small letters shown as abstract unreadable marks, a few lines circled in pastel highlighter, with a pencil, on a table next to a ribbon",
      "promptsEtapes": [
        "a printed empty square grid with lines at the bottom coming out of a home printer",
        "a hand holding a pencil above a small notebook list next to the empty printed grid, the list shown as abstract marks",
        "a hand writing small letters in some squares of the grid in pencil, shown as abstract unreadable marks",
        "a hand filling the remaining squares and going over them with a fine marker, all letters shown as abstract marks",
        "hands placing a pencil on the finished grid and tying a ribbon around it"
      ],
      "imagesEtapes": [
        "assets/creations/mots-meles-ami/etape-1.webp",
        "assets/creations/mots-meles-ami/etape-2.webp",
        "assets/creations/mots-meles-ami/etape-3.webp",
        "assets/creations/mots-meles-ami/etape-4.webp",
        "assets/creations/mots-meles-ami/etape-5.webp"
      ],
      "modele": "assets/creations/mots-meles-ami/modele.pdf"
    },
    {
      "id": "bracelet-perles-plates",
      "image": "assets/creations/bracelet-perles-plates/resultat.webp",
      "titre": "Bracelet de perles plates en dégradé",
      "type": "Bijoux",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "perles",
        "fil élastique",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Des petites perles plates enfilées en dégradé de couleurs, sur un élastique qui s’enfile tout seul.",
      "etapes": [
        "Coupe 25 cm de fil élastique et fais un nœud au bout, ou pince-le avec une pince à linge.",
        "Trie tes perles plates par couleur, du plus clair au plus foncé.",
        "Enfile les perles en suivant ton dégradé, en ajoutant une perle dorée de temps en temps.",
        "Arrête quand le bracelet fait le tour de ton poignet sans serrer.",
        "Fais un double nœud bien serré, coupe les bouts et cache le nœud dans une perle."
      ],
      "securite": "Range les perles dans une boîte : elles roulent vite par terre.",
      "en": {
        "titre": "Ombre flat bead bracelet",
        "description": "Small flat beads strung in a color gradient, on an elastic that slips on easily.",
        "etapes": [
          "Cut 25 cm of elastic thread and tie a knot at the end, or clip it with a clothespin.",
          "Sort your flat beads by color, from lightest to darkest.",
          "String the beads following your gradient, adding a gold bead now and then.",
          "Stop when the bracelet goes around your wrist without being tight.",
          "Tie a tight double knot, cut the ends and hide the knot inside a bead."
        ],
        "securite": "Keep the beads in a box: they roll away quickly."
      },
      "promptImage": "the same bracelet of small flat disc beads in a gradient from cream to peach to lavender with a few gold beads, on a small dish",
      "promptsEtapes": [
        "hands cutting elastic thread and clipping one end with a clothespin",
        "hands sorting small flat disc beads by color into a gradient on a tray",
        "hands stringing flat beads on the elastic following the color gradient",
        "hands wrapping the strung beads around a wrist to check the size",
        "hands tying a double knot in the elastic bracelet"
      ],
      "imagesEtapes": [
        "assets/creations/bracelet-perles-plates/etape-1.webp",
        "assets/creations/bracelet-perles-plates/etape-2.webp",
        "assets/creations/bracelet-perles-plates/etape-3.webp",
        "assets/creations/bracelet-perles-plates/etape-4.webp",
        "assets/creations/bracelet-perles-plates/etape-5.webp"
      ]
    },
    {
      "id": "briques-voiture",
      "image": "assets/creations/briques-voiture/resultat.webp",
      "titre": "Briques : petite voiture",
      "type": "Construction",
      "duree": 20,
      "attente": 0,
      "difficulte": "Très facile",
      "materiel": [
        "briques de construction"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une petite voiture en briques, avec quatre roues, un pare-brise et un volant, prête à rouler.",
      "etapes": [
        "Pose une plaque étroite de 4 × 8 picots : c’est le châssis.",
        "Clipse dessous deux pièces à roues, une à l’avant et une à l’arrière.",
        "Monte deux rangées de briques pour la carrosserie, en laissant la place du siège.",
        "Ajoute un pare-brise transparent à l’avant et une brique de siège avec un volant.",
        "Mets des phares sur l’avant et fais rouler ta voiture sur la table."
      ],
      "securite": "Garde les petites pièces loin des plus petits.",
      "en": {
        "titre": "Bricks: little car",
        "description": "A little brick car with four wheels, a windshield and a steering wheel, ready to roll.",
        "etapes": [
          "Lay a narrow 4 × 8 stud plate: this is the chassis.",
          "Clip two wheel pieces underneath, one at the front and one at the back.",
          "Build two rows of bricks for the body, leaving room for the seat.",
          "Add a clear windshield at the front and a seat brick with a steering wheel.",
          "Put headlights on the front and roll your car across the table."
        ],
        "securite": "Keep small pieces away from little children."
      },
      "promptImage": "the same small car built from plain unbranded bricks in lavender and cream with a clear windshield and four wheels, on a table",
      "promptsEtapes": [
        "hands placing a narrow building plate on the table next to a pile of plain unbranded bricks",
        "hands clipping wheel pieces under the front and back of the plate",
        "hands stacking lavender bricks around the sides of the car body",
        "hands adding a clear windshield piece and a seat with a steering wheel",
        "a hand rolling the finished brick car across the table"
      ],
      "imagesEtapes": [
        "assets/creations/briques-voiture/etape-1.webp",
        "assets/creations/briques-voiture/etape-2.webp",
        "assets/creations/briques-voiture/etape-3.webp",
        "assets/creations/briques-voiture/etape-4.webp",
        "assets/creations/briques-voiture/etape-5.webp"
      ]
    },
    {
      "id": "cabane-batonnets",
      "image": "assets/creations/cabane-batonnets/resultat.webp",
      "titre": "Cabane en bâtonnets",
      "type": "Construction",
      "duree": 50,
      "attente": 30,
      "difficulte": "Moyen",
      "materiel": [
        "bâtonnets en bois",
        "colle",
        "carton",
        "feutres",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [],
      "description": "Une petite cabane en bâtonnets de glace, avec un toit pointu et une porte, pour une figurine.",
      "etapes": [
        "Sur un carton, colle des bâtonnets côte à côte pour faire quatre murs, chacun tenu par deux bâtonnets en travers.",
        "Découpe une porte dans un des murs avant que la colle sèche, en enlevant un morceau de bâtonnet.",
        "Laisse sécher les murs une demi-heure, puis colle-les en carré sur un socle en carton.",
        "Colle deux panneaux de bâtonnets en pente l’un contre l’autre pour faire le toit.",
        "Décore : fenêtre au feutre, petite herbe en papier, et installe une figurine à l’intérieur."
      ],
      "securite": "Demande à un adulte de couper les bâtonnets s’il faut les raccourcir.",
      "en": {
        "titre": "Craft stick cabin",
        "description": "A little cabin made of ice-cream sticks, with a pointed roof and a door, for a figurine.",
        "etapes": [
          "On cardboard, glue sticks side by side to make four walls, each held by two sticks across.",
          "Cut a door in one of the walls before the glue dries, by removing a piece of stick.",
          "Let the walls dry for half an hour, then glue them in a square on a cardboard base.",
          "Glue two panels of sticks sloping against each other to make the roof.",
          "Decorate: a window in marker, a little paper grass, and put a figurine inside."
        ],
        "securite": "Ask an adult to cut the sticks if they need to be shortened."
      },
      "promptImage": "the same little cabin made of natural wooden craft sticks with a pointed roof and a door, a small figurine inside, on a table with paper grass",
      "promptsEtapes": [
        "hands gluing wooden craft sticks side by side with two sticks across to make a wall panel",
        "hands removing a short piece of stick to make a door in a wall panel",
        "hands gluing four wall panels in a square on a cardboard base",
        "hands placing two sloped stick panels together as the roof",
        "a hand placing a small figurine in the doorway of the finished cabin"
      ],
      "imagesEtapes": [
        "assets/creations/cabane-batonnets/etape-1.webp",
        "assets/creations/cabane-batonnets/etape-2.webp",
        "assets/creations/cabane-batonnets/etape-3.webp",
        "assets/creations/cabane-batonnets/etape-4.webp",
        "assets/creations/cabane-batonnets/etape-5.webp"
      ]
    },
    {
      "id": "tirelire-papier-mache",
      "image": "assets/creations/tirelire-papier-mache/resultat.webp",
      "titre": "Tirelire cochon en papier mâché",
      "type": "Modelage",
      "duree": 60,
      "attente": 1440,
      "difficulte": "Moyen",
      "materiel": [
        "ballon de baudruche",
        "papier journal",
        "farine",
        "eau",
        "bol",
        "gouache",
        "pinceau",
        "rouleau en carton"
      ],
      "cout": 0,
      "occasions": [
        "cadeau"
      ],
      "description": "Un cochon tout rond en papier mâché, avec son groin et ses pattes, pour garder tes économies.",
      "etapes": [
        "Gonfle un ballon et mélange dans un bol une tasse de farine et une tasse et demie d’eau, sans grumeaux.",
        "Trempe des bandes de journal dans la colle et recouvre tout le ballon de trois couches croisées.",
        "Colle un morceau de rouleau pour le groin et quatre petits bouts pour les pattes, puis deux oreilles en carton, avec d’autres bandes par-dessus.",
        "Laisse sécher une journée entière; un adulte perce le ballon et découpe la fente pour les pièces.",
        "Peins le cochon en rose, puis ajoute les yeux, les narines et une queue en tire-bouchon."
      ],
      "securite": "Protège la table avec du papier journal. La fente est découpée par un adulte.",
      "en": {
        "titre": "Papier-mâché piggy bank",
        "description": "A round papier-mâché pig, with its snout and legs, to keep your savings.",
        "etapes": [
          "Blow up a balloon and mix one cup of flour and one and a half cups of water in a bowl, with no lumps.",
          "Dip strips of newspaper in the paste and cover the whole balloon with three crossed layers.",
          "Stick on a piece of tube for the snout and four little pieces for the legs, then two cardboard ears, with more strips over them.",
          "Let it dry for a whole day; an adult pops the balloon and cuts the coin slot.",
          "Paint the pig pink, then add the eyes, the nostrils and a curly tail."
        ],
        "securite": "Cover the table with newspaper. An adult cuts the slot."
      },
      "promptImage": "the same round pink papier-mâché piggy bank with a tube snout, four little legs, cardboard ears and a coin slot on its back, on a shelf next to a few coins",
      "promptsEtapes": [
        "hands stirring flour and water paste in a bowl next to a blown-up balloon",
        "hands laying paste-soaked newspaper strips over the balloon",
        "hands sticking a cardboard tube snout and little legs onto the covered balloon with more strips",
        "adult hands cutting a slot in the dried papier-mâché pig with scissors",
        "a hand painting the papier-mâché pig pink with a brush"
      ],
      "imagesEtapes": [
        "assets/creations/tirelire-papier-mache/etape-1.webp",
        "assets/creations/tirelire-papier-mache/etape-2.webp",
        "assets/creations/tirelire-papier-mache/etape-3.webp",
        "assets/creations/tirelire-papier-mache/etape-4.webp",
        "assets/creations/tirelire-papier-mache/etape-5.webp"
      ]
    },
    {
      "id": "marionnette-chaussette",
      "image": "assets/creations/marionnette-chaussette/resultat.webp",
      "titre": "Marionnette chaussette",
      "type": "Couture",
      "duree": 30,
      "attente": 0,
      "difficulte": "Facile",
      "materiel": [
        "chaussette",
        "feutrine",
        "colle forte",
        "pompons",
        "laine",
        "ciseaux"
      ],
      "cout": 0,
      "occasions": [
        "à deux"
      ],
      "description": "Une vieille chaussette devient un personnage rigolo qui parle quand tu ouvres la main.",
      "etapes": [
        "Enfile la chaussette sur ta main, le talon sur le dessus des doigts, et repère où mettre les yeux.",
        "Retire-la et découpe une langue ovale dans la feutrine rouge.",
        "Demande à un adulte de coller la langue au bout de la chaussette, là où ta main fait la bouche.",
        "Colle deux pompons pour les yeux et des brins de laine pour les cheveux.",
        "Remets la marionnette sur ta main et invente-lui une voix et une histoire."
      ],
      "securite": "Utilise des ciseaux à bouts ronds. La colle forte est posée par un adulte.",
      "en": {
        "titre": "Sock puppet",
        "description": "An old sock becomes a funny character who talks when you open your hand.",
        "etapes": [
          "Put the sock on your hand, the heel over the top of your fingers, and find where the eyes go.",
          "Take it off and cut an oval tongue from the red felt.",
          "Ask an adult to glue the tongue at the end of the sock, where your hand makes the mouth.",
          "Glue on two pom-poms for eyes and strands of wool for hair.",
          "Put the puppet back on your hand and give it a voice and a story."
        ],
        "securite": "Use round-tip scissors. An adult applies the strong glue."
      },
      "promptImage": "the same striped sock puppet with pom-pom eyes, red felt tongue and wool hair, sitting on a table",
      "promptsEtapes": [
        "a child’s hand wearing a striped sock with the heel over the fingers",
        "hands cutting an oval tongue from red felt with round-tip scissors",
        "adult hands gluing the red felt tongue at the mouth of the sock",
        "hands gluing two pom-pom eyes and strands of wool hair on the sock",
        "a child’s hand inside the finished sock puppet opening its mouth"
      ],
      "imagesEtapes": [
        "assets/creations/marionnette-chaussette/etape-1.webp",
        "assets/creations/marionnette-chaussette/etape-2.webp",
        "assets/creations/marionnette-chaussette/etape-3.webp",
        "assets/creations/marionnette-chaussette/etape-4.webp",
        "assets/creations/marionnette-chaussette/etape-5.webp"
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
    "2027-03-02": "moulin-a-vent",
    "2027-03-03": "couronne-fleurs",
    "2027-03-04": "poussin-pompon",
    "2027-03-05": "semis-rouleaux",
    "2027-03-06": "pocket",
    "2027-03-07": "fleurs-martelees",
    "2027-03-08": "tulipe-origami",
    "2027-03-09": "coloriage-mandala",
    "2027-03-10": "flower",
    "2027-03-11": "coloriage-numeros",
    "2027-03-12": "box",
    "2027-03-13": "marque-page-pixel",
    "2027-03-14": "lapin-origami",
    "2027-03-15": "guirlande-fanions",
    "2027-03-16": "morpion-voyage",
    "2027-03-17": "fleurs-quilling",
    "2027-03-18": "collier-pates",
    "2027-03-19": "papier-marbre",
    "2027-03-20": "coloriage-printemps",
    "2027-03-21": "panier-paques",
    "2027-03-22": "lapin-rouleau",
    "2027-03-23": "papillons-accordeon",
    "2027-03-24": "oeufs-pixel",
    "2027-03-25": "poule-assiette",
    "2027-03-26": "nid-papier",
    "2027-03-27": "poussin-pompon",
    "2027-03-28": "oeufs-carton",
    "2027-03-29": "oeufs-decores",
    "2027-03-30": "carte-a-secouer",
    "2027-03-31": "perles-papier",
    "2027-04-01": "dessin-symetrique",
    "2027-04-02": "animal-geometrique",
    "2027-04-03": "bombes-graines",
    "2027-04-04": "perles-argile",
    "2027-04-05": "galaxie-eponge",
    "2027-04-06": "sac-decore",
    "2027-04-07": "briques-canard",
    "2027-04-08": "voiture-ballon",
    "2027-04-09": "cocotte-papier",
    "2027-04-10": "journee-escape-game",
    "2027-04-11": "toupie-carton",
    "2027-04-12": "enveloppes-pliees",
    "2027-04-13": "peche-aimants",
    "2027-04-14": "mosaique-papier",
    "2027-04-15": "carnet-gratitude",
    "2027-04-16": "carte-monde-imaginaire",
    "2027-04-17": "marelle-craie",
    "2027-04-18": "bocal-lumineux",
    "2027-04-19": "pele-mele-pinces",
    "2027-04-20": "monstres-pompons",
    "2027-04-21": "bracelet-macrame",
    "2027-04-22": "hotel-insectes",
    "2027-04-23": "pot-peint",
    "2027-04-24": "bague-fil-perle",
    "2027-04-25": "porte-monnaie-feutrine",
    "2027-04-26": "clay",
    "2027-04-27": "succulentes-argile",
    "2027-04-28": "bracelet",
    "2027-04-29": "escargots-argile",
    "2027-04-30": "card",
    "2027-05-01": "aimants-animaux-perles",
    "2027-05-02": "papillon-origami",
    "2027-05-03": "coupelle-argile",
    "2027-05-04": "baleine-origami",
    "2027-05-05": "guirlande-fanions",
    "2027-05-06": "pompons-papier-soie",
    "2027-05-07": "attrape-soleil-vitrail",
    "2027-05-08": "collier-pates",
    "2027-05-09": "chaine-personnages",
    "2027-05-10": "scoubidou",
    "2027-05-11": "invitation-cinema",
    "2027-05-12": "main-3d",
    "2027-05-13": "papillons-accordeon",
    "2027-05-14": "personnage-manga",
    "2027-05-15": "bracelet-prenom",
    "2027-05-16": "aquarelle-sel",
    "2027-05-17": "tampons-pomme-de-terre",
    "2027-05-18": "bougeoir-etoile",
    "2027-05-19": "briques-robot",
    "2027-05-20": "herbier-cadre",
    "2027-05-21": "pantin-articule",
    "2027-05-22": "empreinte-main-pate-sel",
    "2027-05-23": "bilboquet",
    "2027-05-24": "bracelet-boutons",
    "2027-05-25": "theatre-ombres",
    "2027-05-26": "carnet-bons-pour",
    "2027-05-27": "bouquet-tissu",
    "2027-05-28": "cocotte-papier",
    "2027-05-29": "carte-bouquet-3d",
    "2027-05-30": "tulipes-papier",
    "2027-05-31": "fanzine",
    "2027-06-01": "faux-instantanes",
    "2027-06-02": "mobile-nuages",
    "2027-06-03": "bracelet-morse",
    "2027-06-04": "tableau-laine",
    "2027-06-05": "coussin-sans-couture",
    "2027-06-06": "sachet-lavande",
    "2027-06-07": "bocal-lumineux",
    "2027-06-08": "jardin-zen",
    "2027-06-09": "monstres-pompons",
    "2027-06-10": "mini-gateaux-argile",
    "2027-06-11": "pot-peint",
    "2027-06-12": "trophee-papier-mache",
    "2027-06-13": "pocket",
    "2027-06-14": "clay",
    "2027-06-15": "bookmark",
    "2027-06-16": "porte-cles-cravate",
    "2027-06-17": "marque-page-cravate",
    "2027-06-18": "chemise-cravate-origami",
    "2027-06-19": "pot-crayons-perso",
    "2027-06-20": "boite-secrets",
    "2027-06-21": "baton-de-pluie",
    "2027-06-22": "coupelle-argile",
    "2027-06-23": "bateau-bouchons",
    "2027-06-24": "ombres-jouets",
    "2027-06-25": "aimants-argile",
    "2027-06-26": "medaille-champion",
    "2027-06-27": "trou-trompe-oeil-craie",
    "2027-06-28": "coloriage-vacances",
    "2027-06-29": "carte-merci-empreintes",
    "2027-06-30": "bateau-origami",
    "2027-07-01": "fleur-lotus-origami",
    "2027-07-02": "trousse-roulee",
    "2027-07-03": "chasse-au-tresor",
    "2027-07-04": "chat-origami",
    "2027-07-05": "porte-cle-coeur",
    "2027-07-06": "carte-postale-aquarelle",
    "2027-07-07": "bijou-de-sac",
    "2027-07-08": "herbier-cadre",
    "2027-07-09": "poisson-origami",
    "2027-07-10": "portrait-aveugle",
    "2027-07-11": "bracelet-amitie-double",
    "2027-07-12": "bracelet-boutons",
    "2027-07-13": "ville-kirigami",
    "2027-07-14": "feux-artifice-rouleau",
    "2027-07-15": "coeur-origami",
    "2027-07-16": "fleur-geante-crepon",
    "2027-07-17": "coloriage-fonds-marins",
    "2027-07-18": "carnet-cousu",
    "2027-07-19": "peinture-ficelle",
    "2027-07-20": "bateau-bois-flotte",
    "2027-07-21": "mosaique-papier",
    "2027-07-22": "arbres-paille",
    "2027-07-23": "galets-peints",
    "2027-07-24": "tableau-sable-colore",
    "2027-07-25": "tableau-ruban-masquage",
    "2027-07-26": "attrape-reves",
    "2027-07-27": "pont-spaghettis",
    "2027-07-28": "peinture-coulee",
    "2027-07-29": "pompon",
    "2027-07-30": "tour-papier",
    "2027-07-31": "tee-shirt-pochoir",
    "2027-08-01": "bookmark",
    "2027-08-02": "periscope",
    "2027-08-03": "flower",
    "2027-08-04": "mobile-bois-flotte",
    "2027-08-05": "maracas-recup",
    "2027-08-06": "boite-secrets",
    "2027-08-07": "circuit-billes-mural",
    "2027-08-08": "etui-lunettes",
    "2027-08-09": "bracelet-bresilien",
    "2027-08-10": "dominos-illustres",
    "2027-08-11": "aimants-argile",
    "2027-08-12": "serre-tete-fleuri",
    "2027-08-13": "roue-des-defis",
    "2027-08-14": "scoubidou",
    "2027-08-15": "des-a-raconter",
    "2027-08-16": "bracelet-tresse",
    "2027-08-17": "recette-illustree",
    "2027-08-18": "invitation-pyjama",
    "2027-08-19": "bracelet-prenom",
    "2027-08-20": "mini-album-enveloppes",
    "2027-08-21": "porte-cle-coeur",
    "2027-08-22": "cordon-tricotin",
    "2027-08-23": "perles-papier",
    "2027-08-24": "album-vacances-accordeon",
    "2027-08-25": "petit-tapis-tisse",
    "2027-08-26": "barrette-fleurie",
    "2027-08-27": "panneau-ne-pas-deranger",
    "2027-08-28": "mini-scene-pate",
    "2027-08-29": "sac-decore",
    "2027-08-30": "pate-a-modeler-maison",
    "2027-08-31": "coeur-origami",
    "2027-09-01": "organiseur-bureau",
    "2027-09-02": "trousse-brique-lait",
    "2027-09-03": "pinces-washi",
    "2027-09-04": "couverture-carnet-tissu",
    "2027-09-05": "carnet-cousu",
    "2027-09-06": "calendrier-perpetuel",
    "2027-09-07": "message-code",
    "2027-09-08": "pot-crayons-laine",
    "2027-09-09": "tableau-laine",
    "2027-09-10": "etoile-huit-branches",
    "2027-09-11": "acrostiche-prenom",
    "2027-09-12": "bocal-lumineux",
    "2027-09-13": "attrape-reves",
    "2027-09-14": "tableau-memo-elastiques",
    "2027-09-15": "dessin-une-ligne",
    "2027-09-16": "pompon",
    "2027-09-17": "craie-mouillee",
    "2027-09-18": "porte-revues",
    "2027-09-19": "bookmark",
    "2027-09-20": "nid-abeilles-papier-bulle",
    "2027-09-21": "flower",
    "2027-09-22": "card",
    "2027-09-23": "feuilles-dorees",
    "2027-09-24": "labyrinthe-boite",
    "2027-09-25": "coupelle-argile",
    "2027-09-26": "bracelet-promenade",
    "2027-09-27": "mots-meles-ami",
    "2027-09-28": "aimants-argile",
    "2027-09-29": "renard-origami",
    "2027-09-30": "lanterne-papier",
    "2027-10-01": "mandala-nature",
    "2027-10-02": "bracelet-perles-plates",
    "2027-10-03": "empreintes-feuilles",
    "2027-10-04": "bracelet-tresse",
    "2027-10-05": "briques-voiture",
    "2027-10-06": "herisson-fourchette",
    "2027-10-07": "bracelet-prenom",
    "2027-10-08": "cabane-batonnets",
    "2027-10-09": "coloriage-foret",
    "2027-10-10": "bougeoir-etoile",
    "2027-10-11": "perles-papier",
    "2027-10-12": "animaux-pommes-de-pin",
    "2027-10-13": "tirelire-papier-mache",
    "2027-10-14": "bracelet-boutons",
    "2027-10-15": "hibou-origami",
    "2027-10-16": "marionnette-chaussette",
    "2027-10-17": "coeur-origami",
    "2027-10-18": "arbre-cotons-tiges",
    "2027-10-19": "couronne-feuilles",
    "2027-10-20": "guirlande-feuilles",
    "2027-10-21": "momie-bocal",
    "2027-10-22": "citrouille-fantome-perles",
    "2027-10-23": "chauves-souris-rouleaux",
    "2027-10-24": "couronne-feuilles",
    "2027-10-25": "araignee-pompon",
    "2027-10-26": "masque-chat",
    "2027-10-27": "guirlande-chauves-souris",
    "2027-10-28": "monstres-pompons",
    "2027-10-29": "fantomes-bocal",
    "2027-10-30": "sac-bonbons",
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
