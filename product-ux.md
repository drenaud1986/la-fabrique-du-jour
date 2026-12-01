# La Fabrique du Jour — dossier UX, mission 01

**Statut :** proposition de conception à confronter à des enfants et aux adultes qui les accompagnent.  
**Périmètre :** expérience fonctionnelle mobile web PWA, sans direction artistique.  
**Recherche :** audit heuristique à distance des pages publiques consultables, réalisé le 29 novembre 2026. Ce n’est pas un test utilisateur ni un audit exhaustif de chaque page.

**Mise à jour après test utilisateur :** voir le [compte rendu de la mission 02](</D:/Documents/- Documents David -/Projets ChatGPT/La Fabrique du Jour/mission-02-validation.md>). Lucie (11 ans) a validé les scénarios A à E et les six critères de réussite sans hésitation signalée. Elle demande une nouvelle création mise en avant chaque jour. Le MVP est révisé en conséquence : le carnet simple passe en indispensable; inventaire permanent, favoris, collections et badges sont différés.

**Direction visuelle — mission 03 :** les trois pistes, le système d’identité et les décisions de design sont documentés dans [direction-artistique.md](</D:/Documents/- Documents David -/Projets ChatGPT/La Fabrique du Jour/direction-artistique.md>); les écrans visuels sont appliqués au prototype `index.html`.

## 1. Synthèse

La Fabrique du Jour aide une enfant à passer de « j’ai envie de faire quelque chose » à une création terminée, avec peu de recherches et du matériel courant. Le produit doit réduire le choix avant d’enrichir le catalogue : proposer une idée du jour, puis faire choisir selon l’envie, le temps disponible, le matériel déjà présent et le fait d’être seule ou à deux.

La création du jour est une bonne porte d’entrée, pas le seul chemin d’accueil. Elle doit être accompagnée de quelques raccourcis explicites (« 20 minutes », « avec de l’argile », « à deux », « un petit cadeau ») et d’une reprise visible. Les filtres doivent rester progressifs : d’abord deux ou trois choix compréhensibles, puis affiner si nécessaire.

Le MVP doit surtout réussir trois moments : choisir une activité faisable, suivre des étapes lisibles les mains occupées, et garder une trace privée de ce qui a été fabriqué. Le carnet personnel apporte une valeur émotionnelle distincte des catalogues concurrents. L’inventaire complet du matériel, les badges, les collections et un calendrier quotidien peuvent attendre.

## 2. Recherche et audit concurrentiel

### Méthode et limites

Lecture des pages d’accueil, de catégories et des descriptions publiques indexées; observation de l’organisation et des contenus visibles, sans compte ni test avec des enfants. Les sites changent selon la saison, le pays et le navigateur. Les commentaires sur la facilité de trouver une activité ou les irritants ci-dessous sont des **inférences heuristiques** fondées sur les structures observées, pas des témoignages d’utilisatrices.

| Solution | Proposition, public et organisation | Découverte et tutoriels observés | Personnalisation / fidélité | Forces | Limites et opportunités |
|---|---|---|---|---|---|
| [Tête à modeler](https://teteamodeler.ouest-france.fr/) | Bibliothèque éditoriale familiale, annoncée pour les parents, grands-parents et professionnels; activités, coloriages, jeux imprimables, recettes et contenus éducatifs. Le site indique 15 000 tutoriels de bricolage, pour des enfants de 2 à 11 ans. | Classement par support (papier, carton, pâte à sel), geste (découper, coller, peindre), thème et fêtes. Liens vers vidéos et tutoriels; l’accueil mêle plusieurs types de contenus. | Recherche par dossiers et saisonnalité; newsletter; pas de carnet personnel visible dans les pages consultées. | Grande profondeur, nombreuses entrées thématiques, activités gratuites et idées saisonnières. | Abondance pouvant déplacer l’effort vers le tri; cible souvent plus jeune et adulte prescripteur. Opportunité : réduire le choix et expliciter d’emblée durée, âge autonome, budget et matériel manquant. |
| [10 Doigts](https://www.10doigts.fr/) | Boutique de matériel et bibliothèque de tutoriels pour familles, écoles et collectivités; techniques et fournitures couvrent plusieurs âges. | Mise en avant saisonnière et commerciale, rayons par matériel / technique, tutoriels pas à pas et listes d’articles. La page d’accueil associe achats, nouveautés et inspirations. | Conseils par âge/envie via expertise client; points de fidélité liés aux achats. | Savoir-faire matériel, tutoriels annoncés étape par étape, variété et listes de matériel. | Parcours de découverte voisin d’un catalogue marchand; certains matériaux ou kits peuvent sembler nécessaires. Opportunité : ne jamais faire de l’achat une condition et signaler les substitutions maison. |
| [Mômes](https://momes.parents.fr/activites) | Média d’activités et ressources familiales, annoncé pour les enfants de 2 à 12 ans; bricolages à côté de jeux, sorties, recettes et apprentissages. | Rubriques et listes éditoriales; les pages de bricolage regroupent des idées par saison, thème ou type. La promesse inclut des explications pas à pas. | Contenus saisonniers et dossiers; aucune personnalisation par inventaire ni collection privée observée dans les pages consultées. | Large choix, variété d’activités, contexte familial et thèmes événementiels. | Grande amplitude d’âge et de sujets; l’activité manuelle peut être une rubrique parmi beaucoup. Opportunité : interface resserrée sur l’action de créer, avec résultats adaptés à l’âge 9–14. |
| [Krokotak](https://krokotak.com/) | Site international centré sur les idées de bricolage enfant, avec une forte présence de démonstrations vidéo. | Catégories d’activités et vidéos courtes; la page vidéo consultée présente des projets tels que papier, carton et modelage. | Pas de personnalisation personnelle observée. | Démonstration visuelle immédiate; utile pour voir le geste et le résultat. | Dépendance à la vidéo, au son et à une connexion; contenu et vocabulaire pas toujours francophones; durée/matériel ne sont pas toujours la première information. Opportunité : étapes écrites consultables hors ligne, vidéo facultative. |
| [DIY.org](https://www.diy.org/apps) | Plateforme créative pour enfants de 7 à 15 ans, couvrant plus de 50 outils / sujets, et mettant en avant une communauté sans publicité selon sa page publique. | Outils créatifs, projets et contenus d’apprentissage; orientation vers l’exploration de compétences et la réalisation. | Défis, progression et badges mis en avant dans la présentation publique; partage communautaire. | Public d’âge plus proche, énergie de défi et reconnaissance du progrès. | Périmètre très large et dimension communautaire éloignée du besoin de bricolage rapide; partager des créations est exclu du présent produit. Opportunité : progression privée, légère, sans classement ni profil public. |
| [Crayola Crafts](https://www.crayola.com/crafts/) | Bibliothèque de projets liée à une marque de fournitures, destinée aux familles et enfants. | Une fiche type affiche des fournitures et des instructions pour réaliser un projet. | Personnalisation davantage liée aux produits de la marque qu’à un profil personnel (inférence à partir du site marchand). | Fiches de projet structurées et listes de matériel explicites. | Risque de dépendance aux produits de marque; opportunité : équivalents génériques et matériel déjà à la maison. |

### Bonnes pratiques à reprendre

- Des fiches avec résultat attendu, matériel concret et étapes séparées.
- Des entrées par matière, geste, thème, saison ou projet cadeau.
- Une aide visuelle courte pour clarifier un geste difficile, sans rendre la vidéo obligatoire.
- Des activités à plusieurs niveaux et des projets réalisables avec des fournitures familières.

### Différenciation recommandée

1. **Découverte orientée situation** : « Je m’ennuie », « j’ai 20 minutes », « avec une copine », « j’ai de l’argile », « je veux offrir quelque chose ».
2. **Faisabilité avant clic** : durée active, matériel obligatoire vs facultatif, coût additionnel, besoin d’aide adulte, et substituts.
3. **Mode fabrication** : une étape à la fois, gros libellé d’action, progression explicite, écran qui reste éveillé si possible, reprise exactement à l’étape quittée.
4. **Carnet privé** : photo facultative, date et note personnelle, stockées sur l’appareil dans le MVP; pas de profil public, commentaire partagé, messagerie ou classement.
5. **Promesse de sobriété** : l’app sert à commencer une activité, pas à maximiser le temps d’écran.

## 3. Compréhension des utilisatrices

Ces profils et situations sont des hypothèses de conception dérivées du brief. Ils ne remplacent pas des entretiens.

### Profil principal : Lina, 11 ans

Elle aime personnaliser ses affaires, fabriquer de petits objets et offrir des cadeaux à ses copines. Elle veut choisir seule, mais peut avoir besoin d’un adulte pour une lame, une cuisson ou une colle particulière. Elle tolère mal une longue lecture avant de voir si le résultat lui plaît.

**Motivations :** exprimer son style, réussir quelque chose de visible, offrir un cadeau, fabriquer à plusieurs, obtenir une idée sans demander à un adulte de chercher.  
**Freins :** projet trop enfantin, liste de matériel longue, résultat trop parfait, étape imprécise, temps sous-estimé, peur de rater ou de salir.  
**Besoins :** choix rapide, résultat clair, liberté de personnaliser, durée réaliste, solutions de remplacement et retour en arrière sans perdre sa progression.

### Profils secondaires

- **Enfant autonome (9–10 ans)** : sait suivre des consignes courtes; a besoin d’un repère explicite lorsqu’une étape nécessite un adulte ou un outil particulier.
- **Préado exploratrice (12–14 ans)** : veut des idées moins enfantines, la possibilité de détourner le modèle et un résultat qui reflète son goût. Laisser la personnalisation ouverte plutôt que présenter un seul résultat « correct ».
- **Copine / binôme** : aime répartir, comparer et combiner les idées; aucun compte secondaire requis. Le mode duo doit clarifier le matériel partagé et les tâches possibles à deux.
- **Adulte accompagnant** : veut comprendre en un coup d’œil la sécurité, le coût, la durée et l’aide requise; rôle d’appui, sans transformer l’app en espace parental intrusif.

### Situations clés → réponse produit

| Situation | Besoin immédiat | Réponse proposée | Risque à vérifier |
|---|---|---|---|
| « Je m’ennuie » | Une bonne idée, sans catalogue interminable. | Carte du jour + bouton « Une autre idée » + accès « selon mon envie ». | Le choix du jour peut sembler imposé ou répétitif. |
| « Je veux faire un petit cadeau » | Objets adaptés à la personne et au temps restant. | Raccourci Cadeau, puis destinataire / temps en filtre facultatif. | Ne pas pousser à acheter du matériel. |
| « J’ai de l’argile » | Voir ce qui est faisable avec cette matière. | « Avec mon matériel » accepte une matière saisie en un geste, sans inventaire préalable. | La recherche par matière doit gérer synonymes et types de pâte. |
| « J’ai 20 minutes » | Éviter un projet long ou dont le séchage surprend. | Filtre durée et distinction **temps de fabrication** / **attente de séchage**. | Durée sous-estimée, temps total confondu avec temps actif. |
| « Avec une copine » | Une activité réalisable ensemble, avec assez de rôles. | Filtre « à deux » et indications de tâches parallèles. | Créer une expérience sociale publique inutile. |
| « Je veux retrouver cette idée » | Retrouver sans mémoriser le titre. | Favoris visibles et recherche simple; historique récent plus tard. | Favoris perdus si stockage local effacé. |
| « Garder une photo » | Conserver la fierté et se souvenir de la date. | Enregistrement privé, facultatif, aperçu avant validation, suppression facile. | Consentement, présence de visages/données EXIF, espace et sauvegarde. |

## 4. Proposition de valeur consolidée

> **Une idée de création faisable maintenant, expliquée simplement et gardée dans ton carnet privé.**

La promesse « Chaque jour, une nouvelle idée à fabriquer ! » peut rester une signature éditoriale. Fonctionnellement, l’application ne doit pas dépendre d’une nouveauté quotidienne : elle doit aider une enfant à trouver une idée qui lui convient aujourd’hui, même hors connexion ou quand l’activité du jour ne lui plaît pas.

## 5. Architecture fonctionnelle

Navigation principale à quatre destinations : **Accueil**, **Explorer**, **Matériel**, **Mes créations**. Les favoris sont accessibles depuis l’accueil et Explorer, sans onglet séparé au lancement. Le tutoriel est un mode plein écran temporaire, avec sortie et reprise.

```text
Accueil
├─ Création du jour → Fiche → Tutoriel → Terminer → Ajouter au carnet
├─ Reprendre mon activité → Tutoriel à l’étape enregistrée
├─ Favoris
└─ Raccourcis par envie / temps / duo

Explorer
├─ Recherche (titre, matière, type de création)
├─ Catégories (déco, bijoux, cadeaux, papier, modelage, récup…)
├─ Filtres (temps, matériel, coût, difficulté, solo/duo)
└─ Résultats → Fiche → Tutoriel

Matériel
├─ Matières fréquentes (recherche + sélection)
├─ Mes fournitures (ajout / retrait)
└─ Idées compatibles → Fiche

Mes créations
├─ Créations réalisées (date, activité, photo facultative)
├─ Ajouter une photo / note
└─ Retirer une photo ou une entrée
```

### Décisions de cadrage

- **Accueil :** création du jour en premier, mais pas en écran imposé. Sous la proposition principale : reprendre, favoris, puis quatre raccourcis maximum. Catégories immédiatement accessibles dans la navigation Explorer; aperçu de quelques entrées sur l’accueil seulement.
- **Matériel :** utile comme raccourci de découverte, mais l’inventaire exhaustif coûte cher à saisir. MVP : filtre « J’ai… » et matière favorite facultative; V2 : inventaire persistant, quantité et alertes de substitution.
- **Filtres :** chips ou sélecteurs à choix multiples; temps, matière et occasion en tête. Difficulté, coût et duo sont des affinements. Bouton « Voir X idées », bouton « Effacer » et compte de filtres actifs.
- **Fiche :** montrer la compatibilité avant le démarrage; distinguer « nécessaire » et « tu peux remplacer par ». Sécurité visible avant le bouton Commencer.
- **Tutoriel :** une étape par écran, texte action + image, précédent/suivant, progression « 2 sur 5 », pause/reprise automatique; bouton « J’ai terminé » à la dernière étape.
- **Carnet :** photo non obligatoire, locale/privée par défaut, date éditable? Recommandation MVP : date automatique avec correction simple; note courte facultative. Ne pas demander nom, âge, école, localisation ou compte.
- **Fidélité :** pas de série quotidienne ni de pénalité d’absence. Un progrès individuel et des collections peuvent encourager sans comparaison ni pression; V2 après tests.

## 6. Cartographie des écrans

| Écran | Rôle | Contenu / contrôles | État vide ou erreur |
|---|---|---|---|
| Accueil | Démarrer vite | Création du jour, durée, difficulté, matériel essentiel, reprise, raccourcis, favoris | Proposer Explorer si aucune activité sauvegardée |
| Explorer | Trouver / filtrer | Recherche, catégories, filtres, résultats en liste | « Aucun résultat » + retirer un filtre |
| Fiche activité | Décider si faisable | Résultat, temps actif et attente, difficulté, matériel, coût, sécurité, favori, commencer | Montrer substituts et étapes si besoin d’aide |
| Tutoriel | Faire | Une étape, visuel, actions précédent/suivant, compteur, quitter/reprendre | Connexion absente : contenu déjà consulté reste disponible |
| Fin d’activité | Reconnaître / garder trace | « C’est fait », photo facultative, commentaire, enregistrer / plus tard | Autoriser terminer sans photo |
| Matériel | Trouver par fournitures | Ajouter / retirer des matières, suggestions | Recherche matière inconnue → proposer Explorer |
| Mes créations | Se souvenir | Entrées datées, photo locale, note, détail, suppression | « Ta première création t’attend » + démarrer une activité |
| Favoris | Reprendre une idée | Liste, retirer un favori, ouvrir fiche | Suggérer Explorer |
| Onboarding léger | Configurer sans bloquer | Choix d’âge en tranche facultative? préférences matière/envies; ignorer | Doit être entièrement évitable |

## 7. Parcours utilisateur détaillés

### 1. Première ouverture

- **Départ :** ouverture PWA installée ou navigateur.
- **Actions / écrans :** écran d’accueil explique « Trouve une idée, fabrique-la, garde-la »; boutons « Voir l’idée du jour » et « Choisir selon mon envie ». Option facultative pour sélectionner quelques matières préférées; « Plus tard » reste visible.
- **Informations :** fonctionnement, aucun compte requis, photos privées sur cet appareil (si stockage local retenu).
- **Friction à surveiller :** un onboarding qui demande âge, mail ou permissions avant de montrer une activité.
- **Résultat :** l’enfant atteint une activité en un geste.

### 2. Consulter la création du jour

- **Départ :** Accueil.
- **Actions / écrans :** lire le résultat et le temps; vérifier deux ou trois fournitures; ouvrir la fiche; mettre en favori ou commencer.
- **Informations :** photo du résultat, durée active, nombre d’étapes, matière principale, coût éventuel et sécurité.
- **Friction :** la proposition ne correspond pas à son humeur ou matériel.
- **Résultat :** démarrer ou accéder à une alternative sans impasse.

### 3. Trouver une activité avec une matière disponible

- **Départ :** raccourci « Avec mon matériel » ou onglet Matériel.
- **Actions / écrans :** rechercher/sélectionner argile; voir les idées compatibles; ajouter un filtre de durée ou de coût; ouvrir une fiche.
- **Informations :** résultat « tout le matériel nécessaire est là » ou « il manque X (remplaçable par Y) ».
- **Friction :** matériaux nommés différemment, inventaire trop long à renseigner.
- **Résultat :** une activité faisable est identifiée en quelques actions sans créer un inventaire complet.

### 4. Consulter une fiche

- **Départ :** résultat, favori ou création du jour.
- **Actions / écrans :** examiner le résultat, temps, matériel et sécurité; basculer favori; commencer.
- **Informations :** matériel requis/facultatif, substituts, coût, temps actif et attente, supervision adulte.
- **Friction :** infos importantes cachées sous une longue description.
- **Résultat :** décision informée de commencer ou revenir aux résultats.

### 5. Réaliser un tutoriel

- **Départ :** bouton Commencer.
- **Actions / écrans :** préparer matériel; parcourir une étape à la fois; précédent/suivant; pause/fermeture; terminer.
- **Informations :** une consigne courte, visuel correspondant, étape actuelle/total; rappel sécurité au moment opportun.
- **Friction :** texte trop long, action ambiguë, navigation difficile avec les mains occupées, téléphone qui s’éteint.
- **Résultat :** enfant suit ou demande explicitement de l’aide, sans perdre sa progression.

### 6. Interrompre et reprendre

- **Départ :** fermeture, retour accueil ou perte de connexion au milieu du tutoriel.
- **Actions / écrans :** progression sauvegardée automatiquement; Accueil affiche « Reprendre — étape 3/5 »; reprise directe.
- **Informations :** titre de l’activité et dernière étape; possibilité de recommencer.
- **Friction :** reprise trop discrète ou état obsolète après réinitialisation.
- **Résultat :** retour à la bonne étape, données conservées hors ligne une fois le tutoriel ouvert.

### 7. Enregistrer une création personnelle

- **Départ :** « J’ai terminé » ou ajout manuel depuis Mes créations.
- **Actions / écrans :** marquer réalisé; choisir éventuellement une photo; ajouter une note; confirmer.
- **Informations :** activité, date, photo locale/privée, note privée.
- **Friction :** demande de permission caméra au mauvais moment ou photo obligatoire.
- **Résultat :** souvenir personnel enregistré; l’enfant peut ignorer photo et texte.

### 8. Consulter le carnet

- **Départ :** onglet Mes créations.
- **Actions / écrans :** parcourir les créations par date; ouvrir entrée; corriger note/date; supprimer photo/entrée.
- **Informations :** date, activité et aperçu éventuel.
- **Friction :** carnet vide, perte locale, incompréhension sur la confidentialité.
- **Résultat :** retrouver une création et son souvenir, en sachant comment supprimer.

### 9. Trouver une idée à deux

- **Départ :** raccourci « À deux ».
- **Actions / écrans :** résultats compatibles duo; fiche indique matériel partagé et suggestions de rôles; suivre le tutoriel ensemble.
- **Informations :** temps, étapes où deux personnes peuvent contribuer et niveau de supervision.
- **Friction :** activité qui ne permet pas réellement de participer à deux.
- **Résultat :** activité partagée sans compte ou échange social dans l’application.

## 8. Priorisation MVP / V2

| Fonction | Priorité | Motif / condition |
|---|---|---|
| Accueil avec idée du jour, alternative, reprise | MVP | Répond à l’ennui et à l’interruption. L’idée du jour peut être éditoriale et fonctionner sans personnalisation complexe. |
| Explorer avec recherche, catégories, filtres durée/matériel | MVP | Couvre le besoin de choix ciblé; limiter les filtres visibles au départ. |
| Fiche activité structurée, sécurité et substituts | MVP | Décision de faisabilité, confiance enfant/adulte. |
| Tutoriel étape par étape et reprise locale | MVP | Cœur d’exécution; doit fonctionner hors connexion après ouverture. |
| Favoris | MVP | Faible coût, aide à retrouver une idée. Stockage local. |
| Marquer « terminé » et carnet daté | MVP | Ferme la boucle et crée la valeur de mémoire personnelle. |
| Photo facultative, privée, suppression | MVP simple | Prévoir stockage local uniquement et avertir que supprimer les données du navigateur peut effacer le carnet. Confirmer politique avec responsable légal avant test réel. |
| Inventaire détaillé, quantités, suggestions automatiques | V2 | Saisie trop coûteuse avant validation du bénéfice. Lancer le filtre matière sans inventaire préalable. |
| Commentaires longs, albums/export/synchronisation cloud | V2 / décision privacy | Demande stockage et politique de conservation plus lourds; ne pas les inclure sans besoin validé et base de consentement claire. |
| Collections thématiques | V2 | Peut organiser le contenu, mais une catégorie simple suffit au lancement. |
| Badges et progression | V2, sous réserve | À tester sans séries, score public ou pression de terminer. L’accomplissement réel prime. |
| Défis quotidiens personnalisés | V2 | « Idée du jour » suffit pour tester la proposition; défi quotidien ajoute une charge éditoriale et une incitation de retour à prouver. |
| Compte / social / messagerie / profil public / publicité | Exclu | Incompatible avec le brief et inutile au cœur d’usage. |

## 9. Liste de test avec une enfant de 11 ans

Faire des sessions courtes avec l’accord de l’enfant et du responsable légal; expliquer qu’on teste l’application, pas l’enfant. Préférer une activité fictive sûre et ne pas demander de vraies photos ou données identifiantes pendant le prototype.

1. À l’ouverture, « À quoi sert cette application ? » Que penses-tu pouvoir faire ici ?
2. « Tu as 20 minutes et de l’argile. Trouve une activité que tu peux commencer. » Observer les filtres utilisés.
3. « Tu veux faire un petit cadeau pour une copine. Que fais-tu ? »
4. « Est-ce que tu as tout ce qu’il faut ? Qu’est-ce qui manque ? » Observer si requis/facultatif est compris.
5. « Montre-moi comment tu commencerais. » Observer la compréhension des durées, sécurité et matériel.
6. Faire suivre deux étapes sans aide : quel mot ou visuel pose problème ? Peut-elle revenir en arrière ?
7. Interrompre au milieu, revenir à l’accueil, reprendre : retrouve-t-elle la bonne étape ?
8. Terminer et conserver une trace : photo nécessaire ou non ? Comprend-elle où elle reste et qui peut la voir ?
9. Retrouver une activité favorisée puis une création terminée.
10. Faire choisir une activité à deux : les rôles sont-ils clairs et équitables ?
11. Demander ce qu’elle enlèverait de l’accueil, quel raccourci manque, et si l’idée du jour lui donne envie de commencer.

**Mesures qualitatives :** réussite sans aide, temps pour choisir, hésitations, filtres compris, retour à la bonne étape, confiance sur la sécurité, perception de la confidentialité, envie de commencer (pas seulement d’explorer). Tester des profils 9–10 et 13–14 ensuite.

## 10. Recommandations et questions ouvertes

### Recommandations

- Garder l’activité du jour comme première suggestion; ne pas en faire une obligation ni une séquence journalière punitive.
- Afficher immédiatement un accès aux catégories via Explorer et quelques raccourcis contextuels sur l’accueil.
- Prioriser matière + temps + occasion; offrir le matériel comme filtre léger avant de construire un inventaire.
- Concevoir la fiche comme une décision (« est-ce faisable maintenant ? »), pas un article éditorial.
- Pour le tutoriel, privilégier une seule action principale par écran, grosses commandes accessibles, progression conservée et média léger.
- Encourager l’achèvement par étapes courtes, célébration discrète et personnalisation libre; pas de streaks ni de classement.
- Faire du carnet un espace privé et local au lancement; limiter les données et rendre la suppression évidente.
- Préparer un corpus éditorial avec âge indicatif, autonomie, temps actif, temps d’attente, prix, matériel substituable, sécurité et qualité de chaque étape.

### Questions ouvertes

1. Les photos doivent-elles rester uniquement sur l’appareil, ou un responsable légal souhaite-t-il sauvegarde/synchronisation? Cela change la conception privacy et la gouvernance.
2. Comment le contenu du jour est-il choisi et renouvelé? Quelle cadence éditoriale est soutenable?
3. Quel niveau d’autonomie cible pour les 9–10 ans et quelles règles pour outils chauds/coupants?
4. Quelles catégories parlent spontanément aux enfants plutôt qu’aux adultes?
5. Les enfants acceptent-ils de saisir quelques matières favorites, ou préfèrent-ils une recherche libre à chaque session?
6. Quelle politique pour une photo où apparaissent un visage, un nom ou un lieu? Recommandation : éviter les visages dans le MVP et rappeler de photographier l’objet seul.
7. Besoin de contenu traduit ou niveau de lecture adapté? Tester phrases, pictos et audio optionnel avant décision.
8. Quelles obligations locales de consentement et conservation s’appliquent à une mise en production destinée aux mineurs? À valider juridiquement avant collecte réelle.

## Sources

- Tête à modeler, présentation, publics, catégories et volume annoncé : [teteamodeler.ouest-france.fr](https://teteamodeler.ouest-france.fr/) (consulté le 29 novembre 2026).
- Mômes, activités et bricolages : [momes.parents.fr/activites](https://momes.parents.fr/activites), [momes.parents.fr/bricolages-diy](https://momes.parents.fr/bricolages-diy) (consulté le 29 novembre 2026).
- 10 Doigts, accueil, tutoriels, familles et écoles : [10doigts.fr](https://www.10doigts.fr/), [activités créatives](https://www.10doigts.fr/u/activites-creatives-u125.aspx) (consulté le 29 novembre 2026).
- Krokotak, [vidéos](https://krokotak.com/videos/) et [site](https://krokotak.com/) (consulté le 29 novembre 2026; la page vidéo a échoué au chargement pendant l’observation, analyse appuyée sur l’index public et le site).
- DIY.org, [apps et outils](https://www.diy.org/apps), [fiche Google Play](https://play.google.com/store/apps/details?id=org.diy.www) (consulté le 29 novembre 2026; caractéristiques de la plateforme tirées de ses pages publiques, pas d’un test d’un compte enfant).
- Crayola, [Crafts](https://www.crayola.com/crafts/) et [exemple de fiche projet](https://www.crayola.com/crafts/all-about-me-poster-craft) (consulté le 29 novembre 2026).
