# Contexte de travail — La Fabrique du Jour

Avant toute modification, lire `README.md`, `ETAT_DU_PROJET.md`, `product-ux.md`, `mission-02-validation.md`, `direction-artistique.md` et `systeme-ui.md`.

## Décisions produit à conserver

- Application de créations manuelles pour les enfants et préadolescents de 9 à 14 ans; l’utilisatrice de référence a 11 ans.
- Les scénarios UX A à E ont été déclarés validés par Lucie, sans hésitation. Ne pas refaire les parcours ni changer leur logique sans nouvelle demande.
- Lucie a choisi la direction artistique **C — Soft Creative**. Ne pas ouvrir une nouvelle exploration graphique.
- La création du jour doit être mise en avant chaque jour; le prototype présente aussi les sept jours précédents.
- Ton rassurant, simple, créatif et adapté à une préadolescente, sans esthétique bébé, compétition, série quotidienne punitive ni sentiment de retard.
- Les crédits indiquent **David RENAUD** comme créateur.

## Direction visuelle

Respecter la palette Soft Creative définie dans `systeme-ui.md` : prune douce `#49384F`, oat `#FFF8F1`, lavande `#E8DDF7`, pêche `#FFD8C8`, vert tendre `#DDEBDD`, encre `#352F38`, gris `#5C5660`, lignes `#E7DEE8`. Titres et interface utilisent Trebuchet MS avec repli system-ui. Grandes photos, pastels en fonds, boutons prune lisibles, rayons doux. Les textes importants restent sombres et contrastés.

## Architecture actuelle

- Prototype statique, sans framework, dépendance npm ou compilation.
- `index.html` contient le CSS et le JavaScript de l’application. Les fiches (en français, avec leur partie anglaise `en`) et le calendrier de la création du jour sont dans `creations.js` (`window.FABRIQUE_CONTENU`), chargé avant le script; les champs y sont en français (`titre`, `duree`, `etapes`…) et convertis au chargement. Le vocabulaire commun (types, difficultés, matériel) reste traduit dans `index.html`.
- Images locales dans `assets/`; les images des 8 premières créations sont des visuels de démonstration. Les autres images (résultat et étapes) sont générées par David avec une IA à partir des prompts de `creations.js`, puis importées dans `assets/creations/<id>/` avec `outils/importer-images.html`. Les valider avec les tutoriels réels avant publication.
- Le serveur `serve.js` sert uniquement des fichiers statiques en boucle locale. Il n’y a pas d’API ni de serveur de données.
- `sw.js` contient la liste des ressources mises en cache. Mettre à jour son identifiant de cache et ses ressources quand les fichiers hors ligne changent : la page affiche alors « Mettre à jour ».
- L’icône est l’illustration choisie par Lucie (`assets/icons/source/icone-lucie-512.png`); ne pas la redessiner.
- Ne pas publier en ligne (GitHub Pages ou autre) tant que David ne l’a pas demandé.

## Données et vie privée

- Le profil enfant, la langue, les favoris, le matériel, la progression et le carnet sont stockés dans `localStorage` sur l’appareil. Les photos du carnet sont des JPEG dans IndexedDB (base `fabrique-du-jour`, magasin `photos`), référencées par `photoId` dans `fdj-created`; si IndexedDB est indisponible, elles restent en `photoData` (data URL) dans `localStorage`.
- Les clés actuelles sont `fdj-profile`, `fdj-language`, `fdj-created`, `fdj-completed`, `fdj-completion-pending`, `fdj-favorites`, `fdj-progress` et `fdj-supplies`.
- L’export/import JSON (version 2, la version 1 reste importable) est une copie manuelle entre appareils; les photos y sont incluses en `photoData`. L’import remplace les données locales après confirmation; conserver la validation des valeurs, la limite de taille et les protections du format.
- Les photos et le prénom peuvent figurer dans le fichier de sauvegarde. Ne pas ajouter de collecte distante ou d’envoi automatique sans décision produit explicite.
- Le formulaire de retour ouvre le partage natif choisi par la personne; si ce partage n’est pas disponible, il télécharge un fichier texte. Aucun destinataire/backend n’est configuré.

## Consignes de modification

- Préserver les parcours existants et la direction Soft Creative; lire `systeme-ui.md` avant d’ajouter un écran ou un composant.
- Garder les zones tactiles confortables, le focus clavier visible, les libellés accessibles, les textes lisibles et le respect de `prefers-reduced-motion`.
- Garder les données personnelles locales dans ce prototype. Échapper les contenus saisis avant leur insertion dans le HTML.
- Le sélecteur Français/English couvre les écrans et fiches du prototype; toute nouvelle chaîne visible doit être ajoutée aux deux langues.
- Lors d’une évolution du format de sauvegarde, versionner le JSON et accepter proprement les fichiers inconnus ou incomplets sans effacer les données existantes.
- Préférer une évolution simple de l’HTML/CSS/JavaScript actuel; ne pas migrer vers un framework ni réorganiser les fichiers sans nécessité de développement et accord sur ce changement de portée.
