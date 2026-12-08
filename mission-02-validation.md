# La Fabrique du Jour — mission 02
## Validation UX et évolution du prototype

**Date du retour :** 29 novembre 2026  
**Participante :** une préadolescente de 11 ans (utilisatrice de référence)  
**Source des résultats :** retour de la personne qui a réalisé la session avec la testeuse. Les résultats ci-dessous reprennent uniquement les informations transmises; aucun verbatim, durée ou geste précis n’a été ajouté.

## 1. Protocole de test

### Cadre

- Utiliser le prototype neutre sur téléphone, si possible dans une situation où l’enfant peut toucher l’écran elle-même.
- Présenter le test comme une exploration du prototype : « On regarde si l’application est facile à utiliser. C’est l’application qu’on teste, pas toi. »
- Ne pas présenter les onglets ni expliquer les commandes avant le test.
- Lire une seule situation à la fois. Laisser l’enfant décider et commenter à voix haute si elle le souhaite.
- Ne pas montrer où appuyer. En cas de blocage, attendre, puis demander « Qu’est-ce que tu chercherais maintenant ? »; noter l’aide donnée.
- Demander l’accord du responsable légal. Pour la photo, utiliser une image de création sans visage ni information personnelle; ne pas conserver les données après la séance.

### Scénarios prêts à lire

**A — Je ne sais pas quoi faire**  
« Tu as un moment libre et tu ne sais pas quoi fabriquer. Ouvre l’application et trouve une idée qui pourrait te plaire aujourd’hui. »

**B — J’ai de l’argile**  
« Tu as de l’argile à la maison. Trouve une création avec cette matière. Regarde ce qu’il faut et dis-moi si tu pourrais la faire. »

**C — Un cadeau pour une copine**  
« Tu aimerais fabriquer un petit cadeau pour une copine. Trouve quelques idées, puis choisis-en une qui te semble faisable avec le temps et le matériel que tu as. »

**D — Je commence une création**  
« Commence cette activité. Regarde les étapes, avance, puis reviens à une étape précédente. Imagine que tu doives arrêter maintenant : que ferais-tu pour reprendre plus tard ? »

**E — Je garde le souvenir**  
« Tu as fini cette création. Cherche comment en garder un souvenir, puis retrouve-le dans l’application. »

### Questions ouvertes de relance

- « Qu’est-ce que tu penses pouvoir faire ici ? »
- « Qu’est-ce que tu chercherais maintenant ? »
- « Qu’est-ce qui te semble compliqué ? »
- « Qu’est-ce que tu aimerais trouver en plus ? »

Éviter « Tu as aimé ? » avant d’avoir vu l’enfant utiliser la commande concernée. Ne pas corriger immédiatement une hésitation : une pause peut révéler un problème de repérage.

## 2. Grille d’observation

### Synthèse disponible pour la session de la testeuse

Le retour reçu indique que **les scénarios A à E ont tous été validés, sans hésitation**, et que la testeuse **valide tous les critères de réussite**. Aucun problème bloquant, important ou mineur n’a été signalé dans ce retour. Aucun détail plus fin (parcours exact, erreurs, temps, citation, aide donnée par tâche) n’a été communiqué; ces champs restent donc non documentés.

| Scénario / critère | Résultat rapporté | Hésitation signalée | Détail comportemental / verbatim |
|---|---|---|---|
| A — trouver une idée du jour | Validé | Aucune | Non communiqué |
| B — activité avec argile et matériel | Validé | Aucune | Non communiqué |
| C — petit cadeau pour une copine | Validé | Aucune | Non communiqué |
| D — tutoriel, étapes et retour | Validé | Aucune | Non communiqué |
| E — enregistrer et retrouver une création | Validé | Aucune | Non communiqué |
| 1 — comprendre à quoi sert l’application | Validé | Aucune | Non communiqué |
| 2 — trouver une activité qui donne envie | Validé | Aucune | Non communiqué |
| 3 — vérifier le matériel | Validé | Aucune | Non communiqué |
| 4 — comprendre comment réaliser l’activité | Validé | Aucune | Non communiqué |
| 5 — suivre les étapes | Validé | Aucune | Non communiqué |
| 6 — conserver un souvenir | Validé | Aucune | Non communiqué |

### Grille vierge pour une prochaine session

| Tâche | Réussite autonome ? | Première action | Hésitation / erreur | Aide nécessaire | Citation exacte | Priorité |
|---|---|---|---|---|---|---|
| A — idée du jour |  |  |  |  |  |  |
| B — matériel disponible |  |  |  |  |  |  |
| C — cadeau / choix |  |  |  |  |  |  |
| D — tutoriel / reprise |  |  |  |  |  |  |
| E — carnet / souvenir |  |  |  |  |  |  |

Catégories de sévérité : **bloquant** = empêche une tâche essentielle; **important** = crée une difficulté ou incompréhension notable; **mineur** = confort ou fluidité.

## 3. Bilan et améliorations

| Priorité | Écran / parcours | Observation ou besoin rapporté | Impact | Décision |
|---|---|---|---|---|
| P0 — produit | Accueil / création du jour | La testeuse souhaite une nouvelle création mise en avant chaque jour. | Sans renouvellement, la promesse quotidienne perd sa valeur et l’accueil peut sembler répétitif. | Mettre en avant une activité différente selon la date dans le prototype. En production, prévoir un calendrier éditorial avec une entrée nouvelle par jour et une solution de repli hors connexion. |
| Aucun autre problème signalé | Parcours A–E | Tous les scénarios et critères sont rapportés comme validés sans hésitation. | Aucun correctif additionnel n’est justifié par les observations disponibles. | Conserver les parcours existants. Ne pas ajouter de fonctionnalités sur la seule base d’une idée non observée. |

Le renouvellement journalier est une demande explicite de la testeuse, pas un problème d’utilisabilité observé. Il s’agit d’une évolution de contenu et de produit validée par l’utilisatrice. Le prototype fait tourner sa mise en avant entre ses activités de démonstration, une par jour. Cela illustre le comportement; le catalogue de démonstration n’est pas un calendrier réel de nouveautés éditoriales.

## 4. Périmètre MVP proposé

| Indispensable au lancement | Pourquoi |
|---|---|
| Accueil avec une nouvelle activité mise en avant chaque jour, alternative et reprise | Répond à la promesse validée; permet de démarrer sans recherche longue et de revenir à une activité commencée. La mise à jour quotidienne dépend d’un flux éditorial et d’un cache de secours. |
| Catalogue, catégories, recherche et filtres essentiels (temps, matière, occasion; coût et difficulté accessibles) | Couvre les scénarios argile, cadeau et durée sans exiger la saisie préalable d’un inventaire. |
| Fiche activité complète | Permet de confirmer le résultat, le temps actif/attente, le matériel, le coût, les substitutions et la sécurité avant de commencer. |
| Tutoriel étape par étape avec retour et reprise | Nécessaire à l’exécution autonome; mémoriser localement l’étape en cours. |
| Marquer l’activité terminée et carnet simple | Le critère de réussite comprend la conservation d’une trace. Enregistrer titre/date et note facultative; photo facultative et privée. Le stockage et la suppression doivent être expliqués clairement. |

| Évolution ultérieure | Pourquoi peut attendre |
|---|---|
| Inventaire permanent du matériel, quantités et recommandations détaillées | Le filtre de matière permet déjà de chercher; une liste complète coûte du temps à saisir et n’a pas été identifiée comme nécessaire par le test. |
| Favoris | Utile pour retrouver rapidement, mais aucun critère de réussite ne dépend de cette fonction. Conserver dans le prototype pour exploration; mesurer l’usage avant d’en faire une exigence de lancement. |
| Collections | Les catégories couvrent la découverte initiale; les collections éditoriales peuvent être ajoutées quand le catalogue s’étoffe. |
| Défis, badges, séries ou progression gamifiée | Les scénarios validés ne montrent pas de besoin; éviter la pression de retour quotidien. Reconsidérer uniquement si un test met en évidence une motivation manquante. |
| Comptes, synchronisation, partage | Ajoutent des risques et de la complexité pour les données d’enfants; aucun besoin signalé. Les profils publics, messagerie et publicité restent exclus. |

### Décision de priorité

Le carnet simple passe dans le MVP parce que la testeuse a validé le scénario de conservation et que ce geste fait partie du critère de réussite. La photo demeure optionnelle et privée; la version de production devra préciser stockage, sauvegarde et suppression. Les favoris restent une amélioration de confort, et non une dépendance de la réussite principale.

## 5. Cartographie mise à jour

```text
Accueil
├─ Création du jour (renouvelée chaque date)
│  └─ Fiche activité → Tutoriel → Terminer → Carnet
├─ Une autre idée / Explorer
├─ Reprendre (activité et étape sauvegardées)
└─ Raccourcis : temps, cadeau, matériel, à deux

Explorer
├─ Recherche / catégories
├─ Filtres : temps, matériel, difficulté, coût, occasion
└─ Résultats → Fiche activité

Matériel (fonction existante à revalider pour le MVP)
├─ Ajout / retrait de fournitures
└─ Idées compatibles

Mes créations
├─ Historique daté
├─ Photo et note facultatives
└─ Suppression
```

Le test communiqué ne justifie aucun changement à cette cartographie, hormis la rotation quotidienne de la création mise en avant et le statut MVP confirmé du carnet simple.

## 6. Décisions validées et questions ouvertes

### Validé avec la testeuse selon le retour reçu

- Les scénarios A à E sont validés sans hésitation signalée.
- Les six critères de réussite sont validés.
- Une nouvelle création doit être mise en avant chaque jour.
- La structure fonctionnelle actuelle reste en place; aucune refonte générale n’est justifiée.

### Encore ouvert

- Quelle est la capacité éditoriale réaliste pour renouveler réellement l’activité chaque jour?
- Une activité déjà vue peut-elle réapparaître après une période, ou « nouvelle » signifie-t-elle toujours jamais affichée auparavant?
- Quel contenu doit rester disponible hors connexion si la sélection du jour change?
- Le carnet photo reste-t-il uniquement sur l’appareil au lancement? Comment sera-t-il supprimé ou transféré?
- Refaire une session avec un profil 9–10 ans et un profil 13–14 ans pour vérifier la compréhension aux bords de la cible.
- Lors d’une prochaine session, relever les observations brutes par tâche (premier geste, temps, relances, citations) pour compléter le diagnostic sans inférence.
