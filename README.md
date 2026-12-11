# La Fabrique du Jour

Prototype haute fidélité mobile-first d’une application de créations manuelles pour les 9–14 ans. La promesse produit est : **« Chaque jour, une nouvelle idée à fabriquer ! »**

## Ouvrir le prototype

Le projet est un site statique, sans installation de dépendances ni étape de compilation.

1. Installer Node.js si nécessaire.
2. Ouvrir un terminal PowerShell dans ce dossier.
3. Démarrer le serveur local :

   ```powershell
   node .\serve.js
   ```

4. Ouvrir [http://127.0.0.1:4173/](http://127.0.0.1:4173/) dans un navigateur.
5. Arrêter le serveur avec `Ctrl+C` dans le terminal.

Si le port 4173 est déjà utilisé, choisir un autre port :

```powershell
$env:PORT = 4174
node .\serve.js
```

Puis ouvrir `http://127.0.0.1:4174/`. L’ouverture directe de `index.html` fonctionne pour regarder le prototype; les fonctions PWA comme le cache hors connexion et la proposition d’installation nécessitent un contexte web sécurisé. En ligne, utiliser HTTPS.

## Documents de contexte

- [CLAUDE.md](./CLAUDE.md) — consignes de reprise et décisions à préserver.
- [État du projet](./ETAT_DU_PROJET.md) — fonctionnalités disponibles, périmètre et vérifications à faire ensuite.
- [Système UI](./systeme-ui.md) — palette, typographie, composants, écrans, états et responsive.
- [Direction artistique](./direction-artistique.md) — trois pistes explorées; Soft Creative est la direction choisie.
- [Recherche UX](./product-ux.md) — cible, besoin et parcours.
- [Validation UX — mission 02](./mission-02-validation.md) — retour communiqué après les scénarios A à E.

## Images générées par l’IA

Chaque création a un prompt (en anglais) pour la photo du résultat et un par étape. Ils sont dans `outils/prompts-creations.json` (`promptImage`, `promptsEtapes`, rangés par id d’atelier; l’application ne télécharge pas ce fichier) et rassemblés dans `outils/prompts-images.txt` (`node outils/regenerer-prompts.js`).

1. Pour chaque création, dans une même conversation avec l’outil d’IA : **une seule planche** paysage 2:1, grille de 3 colonnes × 2 rangées séparées par de fines lignes blanches : les cinq étapes, puis le résultat final (sans mains) dans la sixième case. Le fichier de prompts donne les consignes générales et le texte exact de chaque étape.
2. L’enregistrer dans `images-a-importer/` sous le nom `id-atelier-6.png`.
3. Lancer `node serve.js`, ouvrir `http://127.0.0.1:4173/outils/importer-images.html` dans Chrome ou Edge, choisir le dossier du projet, puis « Importer les images ». L’outil repère les lignes blanches, découpe les six cases, les recadre en 4:3 au format WebP (taille d’origine de la case, au plus 1200 × 900), les range dans `assets/creations/<id>/` (`etape-1.webp` à `etape-5.webp`, `resultat.webp`) et met à jour `creations.js`; les images déjà en place sont remplacées. Les planches vont dans `images-a-importer/importees`.
4. Changer l’identifiant `CACHE` dans `sw.js`.

Tant qu’une image manque, l’application affiche une vignette pastel avec l’icône du type de création. Les images de création sont mises en cache à la première consultation (elles ne sont pas toutes téléchargées à l’installation).

## Ajouter une création ou planifier un jour

1. Ouvrir `creations.js` et copier un bloc de la liste `creations`.
2. Lui donner un `id` unique (minuscules, chiffres, tirets), remplir le texte français, puis la partie `en`.
3. Écrire dans `outils/prompts-creations.json`, sous l’id de l’atelier, un prompt pour la photo du résultat (`promptImage`) et un par étape (`promptsEtapes`), puis importer les images avec l’outil (section précédente).
4. Dans `calendrier`, associer des dates `"AAAA-MM-JJ"` à cet `id`. Un jour absent du calendrier reçoit une création par rotation.
5. Changer l’identifiant `CACHE` dans `sw.js`, pour que les téléphones reçoivent la mise à jour.

Une fiche retirée ne casse rien : les favoris, la progression et les imports qui la citent sont nettoyés, et les créations déjà gardées dans le carnet restent visibles.

## Structure

- `index.html` contient les écrans, styles et comportements du prototype.
- `creations.js` contient les fiches (français et anglais ; les prompts d’images sont dans `outils/prompts-creations.json`) et le calendrier de la création du jour. Son en-tête explique comment ajouter une création ou planifier un jour.
- `outils/importer-images.html` importe les images générées; `outils/prompts-images.txt` liste tous les prompts. `images-a-importer/` (non versionné) reçoit les images à importer.
- `assets/` contient les photos de démonstration en WebP.
- `assets/icons/` contient les icônes PNG tirées de l’illustration choisie par la testeuse (`assets/icons/source/icone-source-512.png`) : 192 et 512 px à coins transparents, versions « maskable » à fond plein pour Android, et `apple-touch-icon.png` (180 px, iPhone/iPad). `favicon.ico` est à la racine. Régénérer ces tailles depuis la source si l’icône change.
- `manifest.webmanifest` décrit l’installation de l’application.
- `sw.js` met en cache la coque du prototype et les images. Une nouvelle version s’installe en arrière-plan et l’application l’applique toute seule au prochain moment sans risque (lancement, retour à l’accueil) (changer l’identifiant `CACHE` à chaque modification des fichiers hors ligne).

Pendant le développement, le service worker sert la version en cache : après une modification, changer `CACHE` dans `sw.js`, ou désinscrire le service worker dans les outils du navigateur.
- `serve.js` sert les fichiers statiques en local sur `127.0.0.1` (jamais les fichiers cachés comme `.git`).
- `outils/creer-coloriages.js` crée les PDF à imprimer (coloriages, modèles) depuis les dessins de `outils/coloriages/dessins.js`, avec Edge ou Chrome sans fenêtre : `node outils/creer-coloriages.js`.
- `presentation.html` est la page de présentation façon store (captures, résumé, fonctions, vie privée, installation), en français et en anglais; elle est reliée depuis Réglages → Installer l’application. Ses captures sont dans `assets/presentation/` (aussi déclarées dans `manifest.webmanifest` pour la fenêtre d’installation).
- `outils/creer-captures.js` refait ces captures avec un profil de démonstration (prénom d’exemple, quatre créations dans le carnet) : `node outils/creer-captures.js`. À relancer quand l’apparence des écrans change.
- `outils/tester.js` vérifie l’application automatiquement : `node outils/tester.js` lance le serveur et Edge ou Chrome sans fenêtre, parcourt les écrans principaux (accueil, Explorer, un atelier jusqu’au carnet, Réglages, rappel de sauvegarde, anglais, hors ligne, images des ateliers) et affiche ✓ / ✗. Si le navigateur n’est pas trouvé, indiquer son chemin dans la variable `NAVIGATEUR`.

Le prototype n’a pas de backend, de compte utilisateur ni de synchronisation automatique entre appareils. Les données restent dans le navigateur jusqu’à leur export manuel.
