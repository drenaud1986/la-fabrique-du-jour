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

## Structure

- `index.html` contient les écrans, styles et comportements du prototype.
- `assets/` contient les photos de démonstration en WebP.
- `assets/icons/` contient les icônes PNG tirées de l’illustration choisie par Lucie (`assets/icons/source/icone-lucie-512.png`) : 192 et 512 px à coins transparents, versions « maskable » à fond plein pour Android, et `apple-touch-icon.png` (180 px, iPhone/iPad). `favicon.ico` est à la racine. Régénérer ces tailles depuis la source si l’icône change.
- `manifest.webmanifest` décrit l’installation de l’application.
- `sw.js` met en cache la coque du prototype et les images. Une nouvelle version s’installe en arrière-plan et l’application propose « Mettre à jour » (changer l’identifiant `CACHE` à chaque modification des fichiers hors ligne).

Pendant le développement, le service worker sert la version en cache : après une modification, changer `CACHE` dans `sw.js`, ou désinscrire le service worker dans les outils du navigateur.
- `serve.js` sert les fichiers statiques en local sur `127.0.0.1`.

Le prototype n’a pas de backend, de compte utilisateur ni de synchronisation automatique entre appareils. Les données restent dans le navigateur jusqu’à leur export manuel.
