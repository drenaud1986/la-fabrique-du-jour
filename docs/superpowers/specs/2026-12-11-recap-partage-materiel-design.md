# Récap mensuel, partage depuis la fin, raccourci « Avec mon matériel » — conception

Date : 11 décembre 2026. Décisions prises avec David dans la conversation du même jour.

## Intention

La Fabrique du Jour célèbre ce que l’enfant (9-14 ans) a fabriqué, sans compétition ni sentiment de retard. Trois ajouts :

1. **Partager depuis la fin d’atelier** — aujourd’hui l’image Polaroid n’existe qu’après « Garder dans mon carnet ». L’enfant doit pouvoir partager directement depuis l’écran de fin.
2. **Récap mensuel** — un écran « Mon mois » qui montre ce qui a été fabriqué dans le mois, à revoir et à partager en image.
3. **Raccourci « Avec mon matériel »** — il filtre aujourd’hui toujours sur l’argile ; il doit proposer les ateliers adaptés aux fournitures de l’enfant.

## Objectifs, non-objectifs, anti-objectifs

- Objectifs : les trois fonctions ci-dessus, en français et en anglais, accessibles (clavier, lecteur d’écran, zones tactiles), hors ligne.
- Non-objectifs : comparaison avec les copines (abandonnée par David : le partage suffit) ; tout serveur, compte ou envoi automatique.
- Anti-objectifs : un calendrier qui ressemble à une série punitive (croix, rouge, « jours d’affilée ») ; un mot doux qui compare au mois précédent ou fait un reproche ; une création gardée sans geste de l’enfant autre que le partage qu’elle a demandé.

## Contraintes

- Prototype statique : tout dans `index.html`, aucune dépendance, aucune compilation. Palette et typographie Soft Creative (`systeme-ui.md`).
- Données locales uniquement ; contenus saisis échappés ; toute chaîne visible en FR et EN.
- Le format de sauvegarde ne change pas (le champ facultatif `day` des créations existe déjà).
- `sw.js` : changer `CACHE`.
- Testeur `node outils/tester.js` : un contrôle par parcours nouveau ou modifié.

## Approches considérées

- **Récap :** écran dessiné dans `index.html` comme les autres écrans, image de partage dessinée sur un canvas comme `drawShareImage`, et partage par la fenêtre `#shareDialog` existante — **retenue** (cohérent avec le projet, aucune dépendance). Écartées : une bibliothèque de calendrier ou de graphiques (le projet n’a aucune dépendance, une grille de 7 colonnes suffit) ; un onglet de plus dans la barre du bas (elle reste à quatre boutons).
- **Partage depuis la fin :** le bouton exécute le même chemin que « Garder dans mon carnet », puis ouvre le partage de la création qui vient d’être gardée — **retenue**. Écartées : partager sans garder (David préfère garder automatiquement) ; un second chemin d’enregistrement (risque de divergence).
- **Matériel :** règle B choisie par David — d’abord les ateliers faisables avec tout le matériel coché, puis ceux où il manque un seul élément, avec la mention « Il te manque : … ». Écartée : la règle A (tout le matériel requis ; trop peu de résultats : 17 ateliers sur 254 avec cinq fournitures de base).

## Ce qui est décidé

### 1. Partager depuis la fin

- Sur l’écran de fin, un bouton « Partager » (EN « Share ») à côté de « Garder dans mon carnet » et « Pas maintenant ».
- Il garde la création exactement comme « Garder dans mon carnet » (photo choisie, note), puis ouvre la fenêtre Polaroid sur cette création. Si l’enregistrement échoue, le partage ne s’ouvre pas (message d’erreur habituel).
- Le double appui est protégé comme pour « Garder » (les deux boutons désactivés pendant l’enregistrement).

### 2. Récap mensuel

- **Accès :** une carte « Mon mois » en haut de Mes créations, qui ouvre l’écran du récap (pas de nouvel onglet). Retour vers Mes créations par le bouton « ← » habituel.
- **Navigation :** flèches « ‹ mois précédent | mois suivant › », du premier mois ayant une activité jusqu’au mois en cours ; pas de futur. Le mois affiché par défaut est le mois en cours. Flèche désactivée aux bornes.
- **Activité d’un jour :** une création du carnet datée de ce jour, ou un atelier dont le dernier jour de fin (`fdj-finished`) est ce jour.
- **Calendrier :** grille du mois, semaine commençant le lundi (dimanche en EN acceptable si la locale le veut — à décider par le constructeur, garder lundi par défaut). Jour actif : pastille pêche avec une petite étoile ; jour vide : blanc, sans croix ni rouge, sans compteur de jours d’affilée. Le jour d’aujourd’hui est repérable. Chaque case a un libellé accessible (« 3 décembre : 1 création »).
- **Une seule règle pour tout l’écran (choix de Claude) :** les ateliers du mois sont l’union du carnet et de `fdj-finished`, sans doublon. Calendrier, nombre, sortes, liste, mot doux et image partagée utilisent tous cette même liste.
- **Nombre :** ateliers du mois et sortes d’ateliers (types) essayées, comptés sur cette liste.
- **Mosaïque :** photos du carnet du mois (photo de l’enfant, sinon l’illustration du résultat de l’atelier).
- **Ateliers terminés :** liste des ateliers du mois (union carnet + `fdj-finished`, sans doublon), chacun ouvrant sa fiche.
- **Mot doux :** choisi selon le mois, jamais comparatif : phrases toujours vraies avec un historique incomplet (choix de Claude) : « Tu as essayé l’origami ce mois-ci ! », jamais « premier », nombre de sortes essayées, un cadeau fabriqué, etc. Mois vide : « Ce mois-ci t’attend : voici l’idée du jour » avec un lien vers l’idée du jour (mois en cours) ou une phrase neutre (mois passé).
- **Image à partager :** portrait, comme le Polaroid : mois en titre, petit calendrier, mosaïque (ou illustrations), nombre, mot doux, logo et nom de l’application en bas ; prénom si renseigné. Bouton « Partager mon mois » ; même fenêtre et mêmes options (menu de partage du téléphone ou enregistrement PNG).
- **Dates des anciennes créations :** si `day` manque, le jour est lu dans `date` (formats longs FR « 3 janvier 2027 » et EN « January 3, 2027 ») ; illisible → la création n’entre dans aucun mois.

### 3. Raccourci « Avec mon matériel »

- Une seule fonction calcule, pour un atelier, le matériel manquant par rapport à `state.supplies`.
- **Rapprochement des noms (choix de Claude) :** la liste est saisie en texte libre (« argile », « boutons », « glue » en anglais) alors que les fiches utilisent 159 noms précis (« argile autodurcissante »). La comparaison se fait après normalisation (minuscules, accents, singulier/pluriel) et à travers une table d’alias : les correspondances d’affichage déjà présentes (`labels`) et le nom anglais (`projectEnglish`). Les données `fdj-supplies` déjà enregistrées ne sont pas réécrites. La mention « Il te manque » affiche le nom du matériel de la fiche, traduit.
- Le raccourci de l’accueil ouvre Explorer filtré « avec mon matériel » : d’abord les ateliers faisables (rien ne manque), puis ceux où il manque un seul élément, chacun avec « Il te manque : colle ». Les autres filtres d’Explorer restent combinables ; le filtre est visible et retirable comme les autres.
- L’écran Matériel, section « Idées avec ton matériel », suit la même règle.
- Liste de fournitures vide : le raccourci mène à l’écran Matériel.

## Laissé au constructeur

Les noms de fonctions, la mise en page exacte dans la palette Soft Creative, la liste précise des mots doux (FR/EN, ton rassurant), la taille de l’image de partage, le nombre maximal de photos dans la mosaïque.

## Limite connue

`fdj-finished` ne garde que le dernier jour de fin de chaque atelier : un atelier refait le mois suivant quitte le récap du mois précédent, sauf s’il est dans le carnet. Les fins antérieures à l’existence de cette clé n’ont pas de date.
