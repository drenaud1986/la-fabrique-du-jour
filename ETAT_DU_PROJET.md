# État du projet — 1er décembre 2026

## Où en est le projet

Le projet est au stade du prototype haute fidélité navigable. La recherche et les parcours ont été définis, testés selon le retour rapporté, puis déclinés dans la direction visuelle choisie par la testeuse. Cette étape porte sur l’interface et ses comportements de démonstration; elle ne constitue pas encore une application de production.

## Parcours présents

- Accueil et création du jour avec photo, durée, difficulté, coût, matériel, favoris et accès aux jours passés.
- Exploration avec recherche, catégories, filtres et état sans résultat.
- Fiche activité avec informations pratiques et rappel de sécurité.
- Tutoriel à étapes, progression conservée et reprise ultérieure.
- Fin d’activité avec photo et note facultatives.
- Matériel, carnet privé, favoris, collections/défi et archive des sept jours précédents.
- Réglages accessibles depuis l’en-tête : profil enfant (nom affiché, fille ou garçon, fille par défaut, âge, icône), Français/English, import/export de sauvegarde, installation PWA si le navigateur la propose, retour d’expérience et crédits David RENAUD.

## Socle PWA — étape 1 (1er décembre 2026)

- Dépôt Git initialisé.
- Icônes PNG Android (standard et « maskable »), icône Apple 180 px et favicon; balises `apple-mobile-web-app-*`.
- Manifest complété : `id`, `scope`, orientation, catégories, icônes PNG.
- Photos converties en WebP (2,4 Mo → 1,2 Mo au total).
- Aide d’installation pas à pas pour iPhone/iPad dans les Réglages (FR/EN).
- Service worker en cache `v8` avec les nouvelles ressources.
- Icône remplacée par l’illustration choisie par la testeuse (pelote de laine).
- Reportés : captures d’écran du manifest (fenêtre d’installation enrichie d’Android) et raccourcis d’application, qui demandent des adresses directes vers les écrans.

## Hors ligne et données — étape 2 (1er décembre 2026)

- Photos du carnet en IndexedDB (JPEG 1200 px), migration automatique des photos déjà gardées dans `localStorage`, nettoyage des photos orphelines.
- Stockage persistant demandé au navigateur après l’ajout d’une création ou un import.
- Manque de place détecté : message clair et retour à l’état précédent, sans perte.
- Sauvegarde JSON version 2 (photos incluses); la version 1 reste importable; une version plus récente est refusée avec un message. L’import écrit les nouvelles photos avant de retirer les anciennes.
- Service worker `v9` : cache d’abord, page servie depuis le cache hors ligne, plus de page HTML renvoyée à la place d’une image manquante, bandeau « Mettre à jour / Plus tard ».
- Correction d’un défaut présent depuis l’état initial : 14 boutons sans valeur (Étape suivante, Précédente, J’ai terminé, Garder dans mon carnet, Pas maintenant, Reprendre, retours, filtres…) ne réagissaient pas.

## En-tête et contenu — étape 3 (1er décembre 2026)

- En-tête : logo dessiné par la testeuse à gauche, boutons ronds icône seule pour Réglages et Favoris; la photo d’une carte activité ouvre aussi la fiche.
- Fiches déplacées dans `creations.js` (français, anglais et calendrier), avec contrôle des fiches incomplètes et message si le contenu ne se charge pas.
- Création du jour choisie par le calendrier, avec rotation si la date n’est pas planifiée; les jours déjà affichés sont inchangés.
- Favoris, progression, collections et imports tolèrent une fiche retirée du contenu.
- Service worker `v10` (ajout de `creations.js`).

## Contenu — 60 créations (1er décembre 2026)

- 52 nouvelles fiches (papier, déco, modelage, bijoux, accessoires) avec version anglaise et consignes de sécurité.
- Calendrier planifié du 24 novembre 2026 au 30 novembre 2027 : saisons respectées (Noël, Saint-Valentin, Pâques, fête des mères et des pères, Halloween, automne), aucune création répétée à moins de 30 jours d’intervalle hors dates fixes.
- Une image par étape dans le tutoriel quand elle existe; vignette pastel par type en attendant.
- Prompts d’images pour chaque résultat et chaque étape; outil local `outils/importer-images.html` pour convertir et brancher les images générées.
- Service worker `v11` : images de création mises en cache à l’usage; les outils locaux ne passent pas par le cache.

## Images en planches (7 décembre 2026)

- Les 60 ateliers ont désormais cinq étapes illustrées et un résultat final, soit six cases par planche (grille 3 × 2, cellules paysage 4:3).
- Les 60 planches (`<id>-atelier-6.png`, 1774 × 887) ont été découpées et importées : 360 images WebP d’environ 580 × 435 (8,7 Mo au total) dans `assets/creations/<id>/`, branchées dans `creations.js`. Les planches originales sont dans `images-a-importer/importees/`.
- Découpe : repérage automatique des lignes blanches de séparation, puis retrait des bords blancs; aucune image n’est agrandie. Service worker `v15`.
- `outils/importer-images.html` découpe les six cases en WebP et met à jour les fiches. Le résultat final ne montre aucune main et présente l’objet dans son contexte d’usage quand c’est pertinent.

## Finitions de l’interface (7 décembre 2026)

- Le logo et le nom de l’application, en haut à gauche, ramènent à l’accueil.
- Page de fin d’activité : photo du résultat attendu, titre « Bravo [prénom] ! » si un prénom est enregistré, animations et confettis (bouton « Encore des confettis ! »); rien n’est animé si l’appareil demande moins d’animations.
- Réglages : interrupteur Fille (rose, à gauche) / Garçon (bleu, à droite), fille par défaut (sans option « Ne pas préciser »); âge libre de 1 à 99 ans avec boutons − et +; choix de l’icône dans une fenêtre de 62 grandes icônes rangées par thème. La sauvegarde JSON accepte ces nouvelles valeurs.
- Service worker `v16`.
- Réglages : interrupteur et âge sur toute la largeur, sans libellé « Fille / garçon »; icône ronde à gauche du prénom, sans libellé.
- Accueil : la photo de l’idée du jour ouvre aussi l’atelier.
- Mouvement et retours : entrée courte à chaque écran (et retour en haut), glissement entre les étapes, rebond des boutons et du favori, apparition de la photo du jour au premier affichage; petits sons (Web Audio, sans fichier) et vibrations, désactivables dans Réglages → Sons et vibrations. Service worker `v18`.

## Contenu, hors ligne et carnet (7 décembre 2026)

- Étape 5 réécrite pour les 60 ateliers (français, anglais et prompt d’image), d’après la 5e case de chaque planche, à la place de la consigne générale « Vérifie les finitions… ».
- Relecture des 60 planches face aux textes : `outils/relecture-images.md` liste 7 ateliers à régénérer ou réécrire et 17 petits écarts.
- Hors ligne : les images des ateliers d’aujourd’hui et des 7 jours suivants sont gardées automatiquement; Réglages → Hors ligne garde les 360 images (environ 9 Mo). Cache d’images séparé, conservé entre les versions.
- Carnet : galerie en deux colonnes et « Mes petites fiertés » (8 badges sans série ni classement, message et fanfare quand une fierté arrive).
- Anglais relu : orthographe américaine partout (comme l’interface), dates en format américain, tournures revues.
- Accessibilité : textes au-dessus de 4,5:1, contours des champs et interrupteurs à 3:1 (`--line-strong`), focus et couleurs de l’en-tête, de la navigation et de la fenêtre de confirmation passés par les variables du thème.
- Service worker `v19`.
- Barre de navigation : une icône au-dessus de chaque libellé (maison, boussole, ciseaux, carnet), même trait que les icônes de l’en-tête. Service worker `v20`.

## Collections, tutoriel et installation Android (7 décembre 2026)

- Collections créatives tirées des 60 ateliers : Noël, Pâques et printemps, Halloween et automne, Petits cadeaux (liste choisie), Nature (listes choisies dans `COLLECTIONS`, `index.html`), Bijoux et Argile et modelage (calculées d’après le type). Chaque carte ouvre la liste de ses idées; le retour d’une fiche revient à cette liste.
- Tutoriel : toucher l’image d’une étape l’agrandit (sur téléphone en portrait, elle s’affiche plus haute et se fait glisser de côté); glisser du doigt vers la gauche ou la droite change d’étape (les boutons restent); pour un atelier avec temps d’attente, quitter après la 1re étape affiche « Laisse sécher : reviens dans … » et la carte « À reprendre » de l’accueil indique le temps restant, puis « Ça doit être sec ».
- Installation Android : raccourcis « Idée du jour » (`./?ecran=jour`) et « Mon carnet » (`./?ecran=carnet`) dans le manifeste; trois captures d’écran téléphone (`assets/screenshots/`, 824 × 1830) pour la fenêtre d’installation. Elles ne sont pas mises en cache hors ligne.
- Service worker `v21`.
- Les 17 petits écarts images/textes sont tranchés : 7 étapes ou matériels corrigés en français et en anglais, 10 laissés (détail dans `outils/relecture-images.md`). Les 7 ateliers 🔴 ont été réglés le 8 décembre. Service worker `v22`.

## Réglages, fiche et Explorer (8 décembre 2026)

- Réglages : profil enregistré tout seul; statistiques cliquables (carnet, favoris, matériel, atelier en cours); Exporter vert et Importer rouge sur une ligne; « Hors ligne » avant la sauvegarde; bouton « Installer l’application » toujours présent, avec la marche à suivre si besoin; retour d’expérience dans une fenêtre qui prépare un email vers David; crédit avec davidrenaud.fr.
- Fiche : grand bouton « Commencer le tutoriel », favori centré. Fin d’atelier : grande zone « Ajouter ma photo ». Prénom repris à l’accueil, en fin d’atelier et dans le message du carnet.
- Explorer : bandeau « Collections créatives » en haut; 30 idées à la fois avec « Voir les idées suivantes »; « Affiner les idées » repliable, en pastilles.
- Service worker `v23`.

## Vie privée, mises à jour et carnet (8 décembre 2026)

- Dépôt public : le prénom de la testeuse est retiré de tous les fichiers suivis (remplacé par « la testeuse »), la source de l’icône renommée `icone-source-512.png`, les chemins locaux de l’ordinateur retirés des liens; l’adresse de retour n’est plus écrite en clair dans le code. Les anciennes versions restent dans l’historique Git.
- Mise à jour automatique : plus de bandeau « Mettre à jour »; la nouvelle version s’applique au lancement (si rien n’a encore été touché), au retour à l’accueil ou au retour dans l’application après 10 minutes, jamais pendant un tutoriel, une fin d’atelier ou une fenêtre ouverte. La toute première mise à jour vers cette version affiche encore l’ancien bandeau une dernière fois.
- Statistiques déplacées des Réglages vers le Carnet.
- Âge de 6 à 16 ans.
- Rappel de sauvegarde tous les 30 jours à l’accueil (si le carnet contient des créations), date de la dernière sauvegarde dans les Réglages; clé `fdj-backup`.
- Test automatique `outils/tester.js` (21 contrôles).
- Collections : « Fleurs en papier récupéré » rejoint Pâques et printemps, « Petits monstres pompons » rejoint Halloween et automne.
- Prompts corrigés des 7 planches 🔴 dans `outils/prompts-7-planches-a-refaire.txt` (une conversation par atelier, liste de vérification pour chacun); `outils/prompts-images.txt` régénéré depuis les étapes actuelles.
- Les 7 ateliers 🔴 sont réglés : nouvelles planches importées pour le cœur origami, le tangram, les aimants, le bougeoir et la trousse (cache d’images `fdj-images-2`); porte-bague et marque-page gardent leurs images et leurs étapes ont été réécrites pour les suivre.
- Service worker `v24`.

## Lot 1 de nouveaux ateliers (8 décembre 2026)

- 300 idées proposées dans `idees-300-ateliers.md` pour atteindre 360 ateliers (une année sans répétition).
- Lot 1 rédigé : 38 fiches (français, anglais, sécurité, descriptions d’images) — 16 de saison pour janvier et février (nouvel an, galette, hiver, Nouvel An lunaire, Saint-Valentin, carnaval) et 22 pour toute l’année dans les nouveaux types. Ils occupent 38 des 59 jours de janvier-février 2027 dans le calendrier.
- Sept nouveaux types dans Explorer : Perles à repasser, Origami, Dessin, Construction, Jeux, Histoires et photos, Couture (icône à la place de la photo de catégorie).
- Images : les 38 planches du lot 1 ont été importées le 8 décembre 2026 dans `assets/creations/<id>/` (cinq étapes et un résultat chacune); les 98 ateliers ont désormais tous leurs images. Les originaux sont rangés dans `images-a-importer/importees/`.
- Non inclus dans ce lot : coloriages PDF et escape game (décisions en attente). Service worker `v25`.

## Lot 2 : printemps, coloriages et escape game (8 décembre 2026)

- 39 fiches pour mars-avril 2027 : 15 de printemps et de Pâques (Pâques le 28 mars), 3 coloriages, une « Journée escape game » et 20 pour toute l’année. Elles occupent 39 des 61 jours de mars-avril; le 1er mars (tulipes) et les 27-28 mars (poussin, œufs en carton) gardent leurs ateliers.
- **Coloriages en PDF** : un bouton « ⇩ Télécharger le coloriage » apparaît sur la fiche quand elle a un champ `coloriage` (ou « Télécharger le modèle à imprimer » pour un champ `modele`). Les PDF sont rangés avec les images de l’atelier (`assets/creations/<id>/coloriage.pdf`), gardés hors ligne avec elles, et le service worker ne remplace plus un PDF ouvert par la page de l’appli.
- Les dessins sont vectoriels et sans texte (le même PDF sert en français et en anglais) : mandala, montgolfières par numéros (légende à colorier avec ses propres couleurs) et jardin de printemps. Ils sont écrits dans `outils/coloriages/dessins.js`; `node outils/creer-coloriages.js` crée les PDF avec Edge sans fenêtre, plus un aperçu PNG par page dans `images-a-importer/modeles/`.
- **Escape game** : une seule fiche, trois épreuves enchaînées (message codé, encre invisible, puzzle) qui donnent chacune un chiffre du code de la boîte au trésor. Son modèle PDF de deux pages contient la roue de chiffrement à découper, les trois cartes d’épreuve, la carte cadenas et une grille pour le message codé.
- Nouvelle collection « À imprimer » (fiches avec un PDF); Pâques et Nature reçoivent les nouveaux ateliers de saison.
- Traduction : un texte sans traduction exacte est maintenant traduit en une seule passe, expressions les plus longues d’abord (avant, « plat » abîmait « paper plate » et « template »). Un contrôle du testeur le vérifie.
- Taille indiquée pour « Tout garder pour le hors ligne » : environ 25 Mo (23 Mo d’images après le lot 2).
- Le bouton de téléchargement apparaît aussi à l’étape 1 du tutoriel, et la consigne dit « Touche « Télécharger le coloriage » ».
- Images : les 39 planches sont importées (8 décembre 2026; prompts dans `outils/prompts-lot-2.txt`). Celle des « Œufs vidés décorés » a été refaite une fois (4 cases sur une ligne et un bout de visage dans la première version). Les 137 ateliers ont tous leurs images. Service worker `v26`.

## Lot 3 : fête des mères, fête des pères et début de l’été (8 décembre 2026)

- 39 fiches pour mai-juin 2027 : 4 pour la fête des mères (30 mai), 5 pour la fête des pères (20 juin), 2 pour la fin de l’année scolaire, 5 pour le début de l’été (dont un coloriage de plage) et 23 pour toute l’année. Elles occupent 39 des 61 jours de mai-juin; les ateliers de fête sont placés quelques jours avant pour préparer le cadeau, et les jours de fête gardent un atelier déjà connu.
- Deux nouveaux PDF sans texte dans `outils/coloriages/dessins.js` : le **coloriage de vacances à la plage** et le **carnet de bons pour** (huit coupons à découper, avec lignes pour écrire et un rond pour dessiner; « Télécharger le modèle à imprimer »).
- Nouvelle collection « Fête des mères et des pères »; Petits cadeaux reçoit quatre idées de plus. Les fiches restent neutres : « une personne qui compte », sans supposer la famille.
- Deux contrôles de plus dans le testeur (collection des fêtes, PDF du carnet de bons) : 26 contrôles.
- Taille indiquée pour « Tout garder pour le hors ligne » : environ 30 Mo une fois les images du lot 3 importées.
- Images : les 39 planches, générées avec `outils/prompts-lot-3.txt`, ont été découpées et importées le 8 décembre 2026 (originaux dans `images-a-importer/importees/`). Service worker `v27`.

## Lot 5 : rentrée, automne et Halloween (9 décembre 2026)

- 39 fiches pour septembre-octobre 2027 : 18 autour de l’automne et d’Halloween (renard et hibou en origami, feuilles, pommes de pin, chauves-souris, fantômes et momie en bocal avec bougie LED, araignée pompon, masque de chat, sac à bonbons) et 21 pour la rentrée et toute l’année (organiseur de bureau, porte-revues, couverture de carnet, calendrier perpétuel, trousse en brique de lait, roue à messages codés, labyrinthe en boîte, tirelire en papier mâché…). Elles occupent 39 des 61 jours; 26 sont placées à des dates choisies (la rentrée le 1er septembre, Halloween sur les dix derniers jours d’octobre). Quatre anciens ateliers d’automne gardent une date, dont la lanterne citrouille le 31 octobre.
- Deux nouveaux PDF sans texte dans `outils/coloriages/dessins.js` : le **coloriage des animaux de la forêt** (renard, hérisson, chouette, écureuil, feuilles qui tombent) et la **grille de mots mêlés** (12 × 12 cases vides et dix lignes pour la liste des mots).
- Nouvelle collection « La rentrée » (onze collections); la collection « Halloween et automne » passe de 5 à 23 idées; neuf mots de matériel traduits de plus.
- Deux contrôles de plus dans le testeur (collections de la rentrée et d’Halloween, PDF des mots mêlés) : 32 contrôles.
- Correctif : la ligne « Coût estimé » des fiches restait en français dans la version anglaise; elle est maintenant traduite.
- Taille indiquée pour « Tout garder pour le hors ligne » : environ 45 Mo une fois les images du lot 5 importées. Service worker `v29`.
- Images : les 39 planches du lot 5 ont été générées dans `images-a-importer/`; les modèles imprimables ont été joints pour coloriage-foret et mots-meles-ami. Contrôle : 39 noms attendus présents, toutes lisibles en 1774 × 887 px (grille 3 × 2, cases 4:3). Elles ont été découpées et importées le 9 décembre 2026 (grilles régulières vérifiées; originaux dans `images-a-importer/importees/`).

## Lot 4 : vacances d’été (8 décembre 2026)

- 39 fiches pour juillet-août 2027 : 19 autour de l’été (plage, bois flotté, voyage, 14 Juillet avec le feu d’artifice au rouleau) et 20 pour toute l’année (peinture, construction, jeux, histoires, couture, modelage). Elles occupent 39 des 62 jours de juillet-août; seize idées d’été sont placées à des dates choisies.
- Deux nouveaux PDF sans texte dans `outils/coloriages/dessins.js` : le **coloriage des fonds marins** et les **dominos illustrés** (légende des points de 0 à 6 avec une case pour dessiner l’image de chaque nombre, puis 28 dominos aux points gris clair à recouvrir).
- Nouvelle collection « Vacances d’été » (dix collections); onze mots de matériel traduits de plus.
- Deux contrôles de plus dans le testeur (collection de l’été, PDF des dominos) : 30 contrôles.
- Taille indiquée pour « Tout garder pour le hors ligne » : environ 37 Mo une fois les images du lot 4 importées.
- Images : les 39 planches du lot 4 ont été générées dans `images-a-importer/`; les aperçus imprimables ont été joints pour coloriage-fonds-marins et dominos-illustres. Contrôle : 39 noms attendus présents, toutes lisibles en 1774 × 887 px (grille 3 × 2, cases 4:3). Elles ont été découpées et importées le 8 décembre 2026 (grilles régulières vérifiées; originaux dans `images-a-importer/importees/`).

## Carnet et accueil après l’idée du jour (8 décembre 2026)

- Mes créations : la photo d’une création s’ouvre en grand (même fenêtre que les images d’étapes), et le titre ouvre la fiche de l’activité; « ← Retour à mon carnet » y ramène.
- Accueil : quand l’idée du jour a été terminée aujourd’hui, la carte dit bravo (avec le prénom s’il est connu), le bouton devient « Revoir l’activité », et une section « Des idées des jours passés » propose les trois idées les plus récentes des jours passés pas encore faites (ni terminées sur l’appareil, ni dans le carnet; jusqu’à 60 jours en arrière).
- Nouvelle clé locale `fdj-finished` (jour de la dernière fin de chaque atelier), hors fichier de sauvegarde. Deux contrôles de plus dans le testeur : 28 contrôles. Service worker `v28`.

## Page de présentation (10 décembre 2026)

- `presentation.html` : une page façon store, autonome (même palette Soft Creative), en français et en anglais (bouton FR/EN, langue de l’application reprise) : icône, chiffres clés (254 ateliers, 12 sortes, gratuite, FR · EN), bouton « Ouvrir l’application » et installation directe quand le navigateur le permet, six captures défilantes, À propos, « Ce que tu y trouves », « Pour les parents » (vie privée, pensée pour les 9-14 ans), « Comment l’installer ? » (Android, iPhone et iPad) et informations.
- Captures : `node outils/creer-captures.js` (Edge ou Chrome sans fenêtre, profil de démonstration sans donnée réelle) crée `assets/presentation/<fr|en>-<n>-<écran>.webp` (585 × 1266 px) : accueil, fiche, tutoriel, Explorer, collections, carnet. Les captures françaises sont aussi dans le manifeste (`screenshots`).
- Lien « Voir la présentation de l’application » dans Réglages → Installer l’application.
- Service worker `v30` : `presentation.html` est mise en cache, et une navigation vers elle ne renvoie plus l’accueil. Deux contrôles de plus dans le testeur : 34 contrôles.

## Partager une création (10 décembre 2026)

- Image « Polaroid » choisie parmi deux maquettes : 1080 × 1350 px (4:5), dessinée sur l'appareil dans un canvas (`drawShareImage` dans `index.html`). En haut « Atelier terminé », « Bravo <prénom>, tu l'as fabriqué ! » (sans prénom s'il n'est pas renseigné) et le nom de l'atelier; au centre la photo de l'enfant dans un polaroid penché (sinon l'image du résultat de l'atelier), avec washi tape, rosette « Bravo ! », date et petit mot du carnet; les fiertés gagnées avec cette création; en bas le logo et « La Fabrique du Jour ». Photo en paysage : cadre 4:3; carrée ou en hauteur : cadre carré.
- Où : un bandeau « Partager ma création » en haut du carnet juste après « Garder dans mon carnet », et un bouton « Partager » sur chaque carte de « Mes créations ». La fenêtre montre l'aperçu, « Partager » (menu de partage du téléphone : SMS, WhatsApp, e-mail…, seulement si le navigateur sait partager une image) et « Enregistrer l'image » (fichier PNG).
- Rien n'est envoyé automatiquement : l'image n'existe que sur l'appareil jusqu'à ce que l'enfant choisisse une application. En anglais, les textes de l'image sont traduits; la date reste celle écrite dans le carnet.
- Service worker `v31`. Un contrôle de plus dans le testeur : 35 contrôles.

## Corrections après la revue de code (11 décembre 2026)

- Sauvegarde : l'import accepte jusqu'à 10 000 créations et 500 Mo (avant : 500 créations et 100 Mo, qu'un carnet avec beaucoup de photos pouvait dépasser). L'export est fabriqué par `buildBackup()`, qui compte les photos illisibles : le message le dit (« … photo n'a pas pu être copiée ») au lieu de prétendre que la sauvegarde est complète. Le lien de téléchargement reste valable une minute.
- Photos : la connexion IndexedDB est oubliée quand elle se ferme ou échoue (Safari en arrière-plan) et chaque opération est retentée une fois.
- Anglais : le texte écrit par l'enfant (notes du carnet, marquées `translate="no"`) n'est plus traduit, et la traduction de secours ne remplace plus que des mots entiers (« beautiful » ne devient plus « bwatertiful »). Traduits : « ← Accueil », « ← Explorer », « ← Précédente », « ← Quitter et reprendre plus tard », « Retirer », la liste de matériel vide, « Avant de commencer, prépare : … » et trois textes alternatifs d'images.
- Six contrôles de plus dans le testeur (41 à ce moment-là) : grosse sauvegarde importable, photo illisible signalée, aller-retour export puis import avec photo, fichier abîmé refusé sans rien toucher, note non traduite, libellés anglais. Service worker `v32`.

## Points mineurs de la revue et creations.js allégé (11 décembre 2026)

- Carnet : un double appui sur « Garder dans mon carnet » n'ajoute qu'une création. Chaque création garde aussi son jour (`day`, AAAA-MM-JJ, conservé par la sauvegarde JSON, champ facultatif) : la date s'affiche dans la langue choisie; les anciennes gardent leur texte d'origine.
- Retour d'expérience : le message n'est plus effacé à l'envoi (la messagerie peut ne pas s'ouvrir).
- Idée du jour hors calendrier : le compte des jours se fait en UTC, le changement d'heure ne fait plus revenir la même idée deux jours de suite.
- Accessibilité : la barre de progression du tutoriel a un nom; la zone des messages reste en place entre deux messages (masquée par l'opacité) pour les lecteurs d'écran. Deux textes issus des fiches sont échappés comme les autres.
- `creations.js` passe de 703 Ko à 558 Ko : les textes de génération d'images sont dans `outils/prompts-creations.json`, lu par `importer-images.html` et `regenerer-prompts.js` (`withPrompts`); `prompts-images.txt` régénéré est identique.
- Testeur : 50 contrôles (dont un qui interdit le lookbehind des expressions régulières, inconnu de Safari avant iOS 16.4 : la frontière de mots du repli anglais capture le caractère précédent). Il ferme son navigateur par CDP (Edge relançait un processus qui restait ouvert et faussait le passage suivant) et refuse de démarrer si un ancien navigateur de test écoute encore; même fermeture dans `creer-captures.js`.

## Partage depuis la fin, récap mensuel et matériel (11 décembre 2026)

Conception : `docs/superpowers/specs/2026-12-11-recap-partage-materiel-design.md` ; plan : `docs/superpowers/plans/2026-12-11-recap-partage-materiel.md`.

- Écran de fin : bouton « Partager » qui garde la création dans le carnet puis ouvre l'image Polaroid (rien ne s'ouvre si l'enregistrement échoue).
- Récap mensuel : carte « Mon mois » dans Mes créations ; calendrier (lundi en premier, jours actifs en pastille pêche, aucun compteur de jours d'affilée), nombre d'ateliers et de sortes, mosaïque, mot doux, ateliers terminés, image du mois à partager ; flèches du premier mois actif jusqu'au mois en cours. Limite : `fdj-finished` ne garde que la dernière fin de chaque atelier.
- « Avec mon matériel » : ateliers faisables, puis ceux où il manque une seule chose, avec rapprochement des noms de fournitures (52 idées au lieu de 17 avec cinq fournitures de base). Le raccourci ne filtre plus sur l'argile.
- Petits restes de la revue : `serve.js` ne sert plus les fichiers cachés ; la page de présentation demande les six captures de sa langue pour qu'elles restent hors ligne.
- Captures de présentation refaites. Relecture finale : une date impossible (2027-02-30) ne casse plus le carnet, le retour depuis une fiche ouverte dans le récap y ramène, un atelier disparu ne laisse pas de bouton vide, « eau » ne manque jamais, le serveur local refuse aussi les chemins en barre oblique inverse. Testeur : 72 contrôles.

## Limites du prototype

- Toutes les données restent dans le navigateur. Effacer ses données de site peut supprimer le carnet et les réglages.
- Le transfert demande d’exporter un fichier JSON sur le premier téléphone puis de l’importer sur le second; il n’y a pas de synchronisation cloud.
- Le retour d’expérience prépare un email vers David dans la messagerie de la personne : il faut une application mail configurée sur l’appareil.
- Le bouton Installer dépend de l’événement d’installation envoyé par le navigateur (Chrome, Edge, Android). Sur iPhone/iPad, qui n’envoie pas cet événement, les Réglages affichent une aide pas à pas « Partager → Sur l’écran d’accueil ». L’ouverture directe du fichier HTML ne fournit pas cette fonction; utiliser le site en ligne HTTPS ou le serveur localhost.
- Les 52 nouvelles fiches sont rédigées mais pas encore testées en vrai : les faire avec la testeuse avant publication et ajuster durées, difficultés et étapes. Les 360 images (planches générées par IA) sont en place; les relire avec les tutoriels réels avant publication.
- Les photos sont des images de maquette. Les associer à des réalisations et étapes réellement vérifiées avant une diffusion.
- L’interface anglaise est une traduction de démonstration. La relire avec un locuteur anglophone avant publication.

## Vérification de reprise recommandée

Après avoir démarré `serve.js`, ouvrir le prototype dans un navigateur et parcourir :

1. Le bouton Réglages, l’enregistrement du profil et sa persistance après actualisation.
2. Les statistiques du carnet après un tutoriel terminé, avec ou sans ajout au carnet (`node outils/tester.js` couvre déjà le parcours principal).
3. Un export JSON, puis l’import de ce même fichier après confirmation.
4. Le retour d’expérience : « Envoyer » ouvre bien la messagerie avec l’adresse et le message préremplis.
5. Le changement Français/English sur toutes les pages et les textes accessibles.
6. La présence du bouton Installer uniquement lorsque le navigateur autorise l’installation, et l’aide d’installation sur un vrai iPhone/iPad (Safari).
7. Le rendu mobile étroit, le focus clavier, les images et la barre de navigation.

Ces points sont une liste de reprise pour Claude Code; les changements récents des réglages doivent encore être parcourus manuellement dans un navigateur.

## Lot 2 de nouveaux ateliers (8 décembre 2026)

- Les 39 planches du lot 2 ont été générées depuis le document de prompts fourni, sous la forme <id>-atelier-6.png, dans images-a-importer/.
- Contrôle visuel d’ensemble effectué : 39 fichiers présents, grilles 3 × 2 avec cinq étapes et un résultat final sans mains. oeufs-decores-atelier-6.png a été régénérée le 8 décembre à la demande de David. Les planches ont ensuite été découpées et importées dans l’application.


## Lot 3 de nouveaux ateliers (8 décembre 2026)

- Les 39 planches du lot 3 ont été générées dans images-a-importer/ depuis le document de prompts. Les aperçus d’origine ont été joints pour carnet-bons-pour et coloriage-vacances.
- Contrôle : 39 noms attendus présents, toutes les images lisibles au format 1774 × 887 px (grille 3 × 2, cases paysage 4:3). Elles ont ensuite été découpées et importées dans l’application (grilles régulières vérifiées).

