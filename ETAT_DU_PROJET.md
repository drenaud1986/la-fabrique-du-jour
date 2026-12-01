# État du projet — 1er décembre 2026

## Où en est le projet

Le projet est au stade du prototype haute fidélité navigable. La recherche et les parcours ont été définis, testés selon le retour rapporté, puis déclinés dans la direction visuelle choisie par Lucie. Cette étape porte sur l’interface et ses comportements de démonstration; elle ne constitue pas encore une application de production.

## Parcours présents

- Accueil et création du jour avec photo, durée, difficulté, coût, matériel, favoris et accès aux jours passés.
- Exploration avec recherche, catégories, filtres et état sans résultat.
- Fiche activité avec informations pratiques et rappel de sécurité.
- Tutoriel à étapes, progression conservée et reprise ultérieure.
- Fin d’activité avec photo et note facultatives.
- Matériel, carnet privé, favoris, collections/défi et archive des sept jours précédents.
- Réglages accessibles depuis l’en-tête : profil enfant (nom affiché, fille/garçon/non précisé, âge, icône), statistiques, Français/English, import/export de sauvegarde, installation PWA si le navigateur la propose, retour d’expérience et crédits David RENAUD.

## Socle PWA — étape 1 (1er décembre 2026)

- Dépôt Git initialisé.
- Icônes PNG Android (standard et « maskable »), icône Apple 180 px et favicon; balises `apple-mobile-web-app-*`.
- Manifest complété : `id`, `scope`, orientation, catégories, icônes PNG.
- Photos converties en WebP (2,4 Mo → 1,2 Mo au total).
- Aide d’installation pas à pas pour iPhone/iPad dans les Réglages (FR/EN).
- Service worker en cache `v8` avec les nouvelles ressources.
- Icône remplacée par l’illustration choisie par Lucie (pelote de laine).
- Reportés : captures d’écran du manifest (fenêtre d’installation enrichie d’Android) et raccourcis d’application, qui demandent des adresses directes vers les écrans.

## Hors ligne et données — étape 2 (1er décembre 2026)

- Photos du carnet en IndexedDB (JPEG 1200 px), migration automatique des photos déjà gardées dans `localStorage`, nettoyage des photos orphelines.
- Stockage persistant demandé au navigateur après l’ajout d’une création ou un import.
- Manque de place détecté : message clair et retour à l’état précédent, sans perte.
- Sauvegarde JSON version 2 (photos incluses); la version 1 reste importable; une version plus récente est refusée avec un message. L’import écrit les nouvelles photos avant de retirer les anciennes.
- Service worker `v9` : cache d’abord, page servie depuis le cache hors ligne, plus de page HTML renvoyée à la place d’une image manquante, bandeau « Mettre à jour / Plus tard ».
- Correction d’un défaut présent depuis l’état initial : 14 boutons sans valeur (Étape suivante, Précédente, J’ai terminé, Garder dans mon carnet, Pas maintenant, Reprendre, retours, filtres…) ne réagissaient pas.

## En-tête et contenu — étape 3 (1er décembre 2026)

- En-tête : logo de Lucie à gauche, boutons ronds icône seule pour Réglages et Favoris; la photo d’une carte activité ouvre aussi la fiche.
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

## Limites du prototype

- Toutes les données restent dans le navigateur. Effacer ses données de site peut supprimer le carnet et les réglages.
- Le transfert demande d’exporter un fichier JSON sur le premier téléphone puis de l’importer sur le second; il n’y a pas de synchronisation cloud.
- Le formulaire de retour ne contacte pas directement le créateur : il ouvre le partage du téléphone ou télécharge un fichier texte.
- Le bouton Installer dépend de l’événement d’installation envoyé par le navigateur (Chrome, Edge, Android). Sur iPhone/iPad, qui n’envoie pas cet événement, les Réglages affichent une aide pas à pas « Partager → Sur l’écran d’accueil ». L’ouverture directe du fichier HTML ne fournit pas cette fonction; utiliser le site en ligne HTTPS ou le serveur localhost.
- Les 52 nouvelles fiches sont rédigées mais pas encore testées en vrai : les faire avec Lucie avant publication et ajuster durées, difficultés et étapes. Leurs images (296 au total, dont les étapes des 8 premières créations) restent à générer puis importer.
- Les photos sont des images de maquette. Les associer à des réalisations et étapes réellement vérifiées avant une diffusion.
- L’interface anglaise est une traduction de démonstration. La relire avec un locuteur anglophone avant publication.

## Vérification de reprise recommandée

Après avoir démarré `serve.js`, ouvrir le prototype dans un navigateur et parcourir :

1. Le bouton Réglages, l’enregistrement du profil et sa persistance après actualisation.
2. Les statistiques après un tutoriel terminé, avec ou sans ajout au carnet.
3. Un export JSON, puis l’import de ce même fichier après confirmation.
4. Le formulaire de retour sur téléphone (partage natif) et sur navigateur sans partage (fichier texte).
5. Le changement Français/English sur toutes les pages et les textes accessibles.
6. La présence du bouton Installer uniquement lorsque le navigateur autorise l’installation, et l’aide d’installation sur un vrai iPhone/iPad (Safari).
7. Le rendu mobile étroit, le focus clavier, les images et la barre de navigation.

Ces points sont une liste de reprise pour Claude Code; les changements récents des réglages doivent encore être parcourus manuellement dans un navigateur.
