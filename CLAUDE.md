# Contexte de travail — La Fabrique du Jour

Avant toute modification, lire `README.md`, `ETAT_DU_PROJET.md`, `product-ux.md`, `mission-02-validation.md`, `direction-artistique.md` et `systeme-ui.md`.

## Décisions produit à conserver

- Application de créations manuelles pour les enfants et préadolescents de 9 à 14 ans; l’utilisatrice de référence a 11 ans.
- Les scénarios UX A à E ont été déclarés validés par la testeuse, sans hésitation. Ne pas refaire les parcours ni changer leur logique sans nouvelle demande.
- La testeuse a choisi la direction artistique **C — Soft Creative**. Ne pas ouvrir une nouvelle exploration graphique.
- La création du jour doit être mise en avant chaque jour; le prototype présente aussi les sept jours précédents.
- Ton rassurant, simple, créatif et adapté à une préadolescente, sans esthétique bébé, compétition, série quotidienne punitive ni sentiment de retard.
- Les crédits indiquent **David RENAUD** comme créateur.

## Direction visuelle

Respecter la palette Soft Creative définie dans `systeme-ui.md` : prune douce `#49384F`, oat `#FFF8F1`, lavande `#E8DDF7`, pêche `#FFD8C8`, vert tendre `#DDEBDD`, encre `#352F38`, gris `#5C5660`, lignes `#E7DEE8`. Titres et interface utilisent Trebuchet MS avec repli system-ui. Grandes photos, pastels en fonds, boutons prune lisibles, rayons doux. Les textes importants restent sombres et contrastés.

## Architecture actuelle

- Prototype statique, sans framework, dépendance npm ou compilation.
- `index.html` contient le CSS et le JavaScript de l’application. Les fiches (en français, avec leur partie anglaise `en`) et le calendrier de la création du jour sont dans `creations.js` (`window.FABRIQUE_CONTENU`), chargé avant le script; les champs y sont en français (`titre`, `duree`, `etapes`…) et convertis au chargement. Le vocabulaire commun (types, difficultés, matériel) reste traduit dans `index.html`.
- Types d’atelier : Papier, Modelage, Bijoux, Déco, Accessoire, et depuis le lot 1 (décembre 2026) Perles à repasser, Origami, Dessin, Construction, Jeux, Histoires et photos, Couture. Une fiche peut avoir un PDF à imprimer (champ `coloriage` ou `modele`, rangé dans `assets/creations/<id>/`) : la fiche affiche alors un bouton de téléchargement. Les dessins sont vectoriels et sans texte, écrits dans `outils/coloriages/dessins.js`; `node outils/creer-coloriages.js` crée les PDF et leurs aperçus PNG (à joindre dans ChatGPT pour la planche). Un nouveau type demande sa traduction (`projectEnglish`), son icône (`typeIcons`), son fond de vignette (`.photo-placeholder`) et son bouton dans la rangée de catégories d’Explorer. Les nouveaux ateliers arrivent par lots (liste d’idées : `idees-300-ateliers.md`); une fiche sans images affiche la vignette de son type jusqu’à l’import de sa planche, qui remplit alors `image` et `imagesEtapes`.
- Images locales dans `assets/`; chaque création a ses images générées par IA dans `assets/creations/<id>/` (`etape-1.webp` à `etape-5.webp`, `resultat.webp`); les anciennes photos `assets/creation-*.webp` ne servent plus qu’aux catégories d’Explorer. Pour une nouvelle création ou un remplacement, générer une seule planche composite par atelier, nommée `<id>-atelier-6.png`, depuis `outils/prompts-images.txt`. Les textes de génération (`promptImage`, `promptsEtapes`) sont dans `outils/prompts-creations.json`, rangés par id, et non dans `creations.js` (l’application ne les télécharge pas); `node outils/regenerer-prompts.js` refait `prompts-images.txt`. Chaque planche paysage 2:1 remplit la grille 3 × 2 avec cinq étapes puis une photo résultat sans mains, montrant l’objet en situation. Les étapes gardent le même décor, les mêmes matériaux et une continuité physique; gestes sûrs pour un enfant de 10 ans, ciseaux à bouts ronds. Importer les cases en WebP dans `assets/creations/<id>/` avec `outils/importer-images.html`. Les 38 planches du lot 1 ont été importées le 8 décembre 2026 (originaux rangés dans `images-a-importer/importees/`); les 39 planches du lot 2 ont été importées le même jour; les 39 planches du lot 3 (mai-juin 2027) ont été importées le même jour; les 39 planches du lot 4 (juillet-août 2027) ont été importées le même jour; les 39 planches du lot 5 (septembre-octobre 2027) ont été importées le 9 décembre 2026. Valider les visuels contre les tutoriels réels avant diffusion.
- `presentation.html` est la page de présentation façon store (FR/EN, autonome, reliée depuis Réglages). Ses captures (`assets/presentation/`) se refont avec `node outils/creer-captures.js` quand l’apparence des écrans change; garder les chiffres de la page (nombre d’ateliers, de sortes) à jour après un nouveau lot.
- Le serveur `serve.js` sert uniquement des fichiers statiques en boucle locale. Il n’y a pas d’API ni de serveur de données.
- `sw.js` contient la liste des ressources mises en cache. Mettre à jour son identifiant de cache et ses ressources quand les fichiers hors ligne changent : la page applique la nouvelle version toute seule au lancement, au retour à l’accueil ou après une pause de 10 minutes, jamais pendant un tutoriel (un message « La Fabrique du Jour a été mise à jour. » s’affiche). Les images des ateliers sont dans un cache à part, `fdj-images-2`, gardé d’une version à l’autre (les 8 jours à venir automatiquement, tout depuis Réglages → Hors ligne); si une image est remplacée sous le même nom, changer ce numéro dans `sw.js` et dans `index.html` (`IMAGE_CACHE`).
- L’icône est l’illustration choisie par la testeuse (`assets/icons/source/icone-source-512.png`); ne pas la redessiner.
- Le site est publié sur GitHub Pages (dépôt public `drenaud1986/la-fabrique-du-jour`, branche `main`) depuis le 7 décembre 2026 : chaque push le met à jour. Ne committer et pousser que sur demande de David.

## Données et vie privée

- Le profil enfant, la langue, les favoris, le matériel, la progression et le carnet sont stockés dans `localStorage` sur l’appareil. Les photos du carnet sont des JPEG dans IndexedDB (base `fabrique-du-jour`, magasin `photos`), référencées par `photoId` dans `fdj-created`; si IndexedDB est indisponible, elles restent en `photoData` (data URL) dans `localStorage`.
- Les clés actuelles sont `fdj-profile`, `fdj-language`, `fdj-created`, `fdj-completed`, `fdj-completion-pending`, `fdj-favorites`, `fdj-progress`, `fdj-supplies`, `fdj-sensations` (sons et vibrations), `fdj-backup` (rappel de sauvegarde tous les 30 jours : prochaine date et dernière sauvegarde) et `fdj-finished` (pour chaque atelier, jour de sa dernière fin : sert au bravo de l’accueil et aux idées passées non faites); ces trois dernières ne sont pas incluses dans la sauvegarde JSON.
- L’export/import JSON (version 2, la version 1 reste importable) est une copie manuelle entre appareils; les photos y sont incluses en `photoData`. L’import remplace les données locales après confirmation; conserver la validation des valeurs, la limite de taille et les protections du format.
- Les photos et le prénom peuvent figurer dans le fichier de sauvegarde. Ne pas ajouter de collecte distante ou d’envoi automatique sans décision produit explicite.
- Le récap mensuel (carte « Mon mois » en haut de Mes créations, écran `recap`) montre un calendrier du mois (jours actifs en pastille pêche, jamais de série ni de croix), le nombre d’ateliers et de sortes, une mosaïque, un mot doux toujours vrai et non comparatif, et la liste des ateliers ; flèches vers les mois passés. Les ateliers d’un mois réunissent le carnet (`day`, ou la date écrite) et `fdj-finished`. L’image du mois (`drawMonthImage`) passe par la même fenêtre que le Polaroid (`openShareImage`).
- « Avec mon matériel » (raccourci de l’accueil, choix du filtre Matériel d’Explorer, écran Matériel) montre d’abord les ateliers faisables avec les fournitures, puis ceux où il manque une seule chose (« Il te manque : … ») ; les noms tapés sont rapprochés (`supplyKey`, `missingFor` : accents, pluriels, noms courts de `labels`, noms anglais). Liste vide : le raccourci mène à l’écran Matériel.
- Le partage d’une création (bandeau après l’ajout au carnet, bouton « Partager » de l’écran de fin qui garde d’abord la création, bouton « Partager » sur les cartes) fabrique une image Polaroid sur l’appareil (`drawShareImage`) et passe par le menu de partage du téléphone ou un enregistrement PNG; rien n’est envoyé automatiquement.
- Le retour d’expérience s’écrit dans une fenêtre (Réglages) ; « Envoyer » ouvre la messagerie de la personne avec un email prérempli vers l’adresse de David (`FEEDBACK_EMAIL` dans `index.html`). Rien ne part sans action dans la messagerie ; aucun backend.

## Consignes de modification

- Après une modification, lancer `node outils/tester.js` (serveur et navigateur sans fenêtre, aucun paquet npm) : il parcourt les écrans principaux et doit afficher tous les contrôles réussis. Ajouter un contrôle quand un parcours change.
- Le dépôt est public : ne jamais écrire le prénom de la testeuse ni d’autre donnée personnelle dans les fichiers suivis (dire « la testeuse » ou « l’utilisatrice de référence »), ni de chemin local de l’ordinateur.

- Préserver les parcours existants et la direction Soft Creative; lire `systeme-ui.md` avant d’ajouter un écran ou un composant.
- Garder les zones tactiles confortables, le focus clavier visible, les libellés accessibles, les textes lisibles et le respect de `prefers-reduced-motion`.
- Garder les données personnelles locales dans ce prototype. Échapper les contenus saisis avant leur insertion dans le HTML.
- Le sélecteur Français/English couvre les écrans et fiches du prototype; toute nouvelle chaîne visible doit être ajoutée aux deux langues.
- Lors d’une évolution du format de sauvegarde, versionner le JSON et accepter proprement les fichiers inconnus ou incomplets sans effacer les données existantes.
- Préférer une évolution simple de l’HTML/CSS/JavaScript actuel; ne pas migrer vers un framework ni réorganiser les fichiers sans nécessité de développement et accord sur ce changement de portée.






