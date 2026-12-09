# La Fabrique du Jour — système UI et spécifications

Référence d’intégration pour le prototype haute fidélité de la mission 04. La direction choisie est **Soft Creative**, validée par la testeuse. L’interface reste chaleureuse, calme et adaptée à une préadolescente, avec les informations et actions importantes en contraste sombre.

## 1. Fondations visuelles

### Couleurs

| Jeton | Valeur | Rôle |
|---|---|---|
| Prune douce | `#49384F` | Titres, action principale, navigation sélectionnée, focus |
| Oat | `#FFF8F1` | Fond de l’application |
| Lavande | `#E8DDF7` | Création mise en avant, favoris, sélection douce |
| Pêche | `#FFD8C8` | Repère du jour, accent chaleureux |
| Corail doux | `#D98870` | Remplissage de progression et accent secondaire ponctuel |
| Vert tendre | `#DDEBDD` | Matières, fournitures, succès doux |
| Encre | `#352F38` | Texte principal |
| Gris | `#5C5660` | Texte secondaire et aide |
| Ligne | `#E7DEE8` | Contours et séparateurs |
| Ligne forte (`--line-strong`) | `#948698` | Contour des champs et des interrupteurs (contraste 3:1 sur blanc) |
| Succès | `#356B4D` sur `#E6F1E8` | Réussite, réalisation gardée |
| Attention | `#77521D` sur `#FFF0D5` | Précaution ou information à vérifier |
| Erreur | `#9C3D48` sur `#FBE8E8` | Erreur ou action destructive |

Les pastels sont des fonds, jamais la seule différence entre états. Les textes importants utilisent l’encre ou le prune. Les boutons principaux ont un fond prune et un libellé blanc. Pour les écrans produits, revalider les paires de couleurs au contraste WCAG AA avant la mise en ligne.

### Typographie

- Titres et interface : `Trebuchet MS`, puis `system-ui`, sans police distante à charger.
- Corps : 16 px, interligne 1,5.
- Titre d’écran : `clamp(1.65rem, 7vw, 2.1rem)`, interligne 1,12, graisse 700.
- Titre de carte : 1,04 rem; titre de création du jour : 1,32 rem.
- Aide et métadonnées : 0,82–0,9 rem; ces textes restent secondaires.
- Consigne d’étape : 1,13 rem, graisse 600, interligne 1,5.

### Espacement, formes et relief

- Échelle : 4, 8, 12, 16, 24 et 32 px.
- Contrôles : rayon 14 px; cartes : 22 px; carte vedette : 28 px; boutons pilule : 999 px.
- Ombre légère pour les cartes et plus marquée uniquement pour la création du jour ou une fenêtre modale.
- Contenu principal limité à 560 px sur mobile/tablette et 680 px sur grand écran; le prototype est centré sur ordinateur.
- Cibles tactiles : 44 × 44 px minimum; navigation basse : 52 px de hauteur.

## 2. Composants réutilisables

| Composant | Apparence et usage | États / règles |
|---|---|---|
| Bouton principal (`.primary`) | Prune, texte blanc, pilule | Survol/pression discrets; focus visible; désactivé avec opacité et curseur explicites |
| Bouton secondaire | Fond blanc, bord doux, texte prune | Utilisé pour favoris, retour et actions secondaires |
| Téléchargement (`.download-button`) | Lien au style de bouton secondaire, bord prune 2 px, pleine largeur (440 px max), icône ⇩ et phrase d’aide en dessous | Sur la fiche, sous le matériel, seulement quand l’atelier a un PDF (« Télécharger le coloriage » ou « Télécharger le modèle à imprimer »); focus visible, attribut `download` |
| Bouton texte (`.text`) | Sans fond, libellé visible | Pour les actions moins fréquentes; zone tactile conservée |
| Carte activité (`.activity`) | Photo carrée, titre, durée, difficulté, matériel | Favori avec `aria-pressed`; ouvrir la fiche par un bouton libellé; la photo (`.photo-link`, hors tabulation) ouvre aussi la fiche au toucher |
| Carte vedette (`.today-hero`) | Grande photo, fond lavande, date, badges pratiques, action | Toujours unique sur l’accueil; donne le ton quotidien sans compteur de série |
| Carte catégorie (`.category-row`) | Image illustrative (ou icône `.category-icon` pour les types sans photo), fond pastel et mot | Onze raccourcis sur trois lignes de quatre (Papier, Modelage, Bijoux, Déco, Perles à repasser, Origami, Dessin, Construction, Jeux, Histoires et photos, Couture); la couleur n’est pas le seul repère |
| Badge / chip (`.badge`, `.chip`) | Pastille douce avec texte | Favori, matière, succès; état sélectionné contraste avec texte blanc sur prune |
| Champ (`.field`) | Libellé au-dessus, contour, fond blanc | Libellé toujours visible; placeholder uniquement comme exemple |
| Filtres (`details.filters`) | Bloc repliable « Affiner les idées » avec le nombre de choix actifs; pastilles (`.chip`, `aria-pressed`) pour temps, difficulté, budget et envie; liste pour le matériel | Une pastille se coche ou se décoche d’un toucher, résultats actualisés aussitôt; « Effacer les filtres » visible seulement s’il y a des choix |
| Progression (`.progress`) | Rail lavande, remplissage pêche | Expose `role=progressbar` et ses valeurs accessibles |
| En-tête (`header`, `.brand`) | Logo dessiné par la testeuse (44 px) à gauche du nom et de la promesse; à droite, deux boutons ronds icône seule (`.icon-button`) : Réglages (engrenage) et Favoris (étoile) | Icônes SVG en `currentColor`, libellé accessible par `aria-label` traduit; zone tactile 44 × 44 px |
| Navigation (`.bottom-nav`) | Barre fixe à quatre destinations | Accueil, Explorer, Matériel, Mes créations; page courante signalée par `aria-current` |
| Confirmation (`dialog.confirm-dialog`) | Fenêtre claire, coins doux, fond assombri | À utiliser avant suppression; options explicites « Supprimer » et « Garder » |
| État vide (`.empty`) | Cadre doux, texte d’explication, prochaine action | Décrit pourquoi la page est vide et propose une action utile |
| Message (`.notice`, `.toast`) | Notice persistante ou confirmation temporaire | Toast annoncé avec `aria-live`; erreurs et avertissements différenciés par texte et couleur |
| Emplacement photo (`.image-slot`) | Ratio 4:3, squelette animé puis photo | Texte alternatif utile; respecter `prefers-reduced-motion` |

Les fonctions `slot`, `meta` et `activityRow` fournissent les motifs communs aux vues générées. Les styles des composants sont dans le bloc CSS de `index.html`; les écrans et interactions restent dans le prototype HTML autonome.

## 3. Écrans et adaptations

| Écran | Contenu et hiérarchie | Interactions représentées |
|---|---|---|
| Accueil | Création datée du jour, photo large, titre, description, durée, difficulté, coût, étapes, matériel; accès à l’archive et reprise | Ouvrir l’activité, mettre en favori, explorer autrement, reprendre une étape |
| Explorer | Bandeau « Collections créatives » en haut (`.collections-banner`), recherche, raccourcis par matière, filtres en pastilles et résultats en cartes, 30 à la fois | Recherche instantanée; « Voir les idées suivantes (N) » charge la suite; remise à zéro et état sans résultat |
| Fiche activité | Photo du résultat, résumé, faisabilité, matériel, coût, substitutions et rappel sécurité | Démarrer le tutoriel, revenir à la source, ajouter/retirer un favori |
| Tutoriel | Numéro d’étape, barre de progression, image repère, consigne courte, matériel au début | Précédent, suivant, quitter et reprendre plus tard, terminer |
| Fin d’activité | Signe de réussite, ajout photo facultatif, note facultative | Enregistrer dans le carnet ou terminer sans enregistrer |
| Matériel | Fournitures disponibles et recommandations compatibles | Ajouter, retirer, voir les idées correspondant à une matière |
| Carnet | Galerie privée en deux colonnes (`.notebook-grid`), dates, titres, photos personnelles ou image modèle; « Mes petites fiertés » (`.pride-grid`) | Enregistrer et supprimer après confirmation; état vide si aucune réalisation |
| Favoris | Liste compacte des idées gardées | Ouvrir une fiche ou retirer le favori |
| Collections / défis | Onze collections (dont « À imprimer », « Fête des mères et des pères », « Vacances d’été » et « La rentrée ») tirées des ateliers (saisons et familles), cartes pastel en alternance, nombre d’idées et de réalisations; défi libre et petite fierté | Ouvrir une collection pour voir ses idées (`← Collections` pour revenir); explorer sans échéance |
| Archive | Les sept idées quotidiennes précédentes | Ouvrir une activité antérieure; aucun indicateur de retard ou de série |
| Réglages | Profil enfant, transfert, langue, installation, retours et crédits | Enregistrer le profil, importer/exporter une sauvegarde, changer de langue, partager un retour |

La navigation basse conserve les quatre destinations demandées. Les collections et l’archive sont accessibles depuis l’accueil ou Explorer et ne prennent pas une place permanente dans la barre.

## 4. Interactions et états

- **Favori :** étoile et libellé changent; `aria-pressed` reflète l’état; confirmation courte apparaît.
- **Démarrage :** la progression est enregistrée localement à la première étape.
- **Étapes :** précédent/suivant actualisent le texte et la progression; quitter conserve la dernière étape. Glisser du doigt à gauche ou à droite fait la même chose que les boutons, qui restent visibles. Toucher l’image de l’étape l’ouvre en grand dans une fenêtre (fond prune assombri, bouton ✕, un toucher ou Échap ferme).
- **Séchage :** pour un atelier avec temps d’attente, quitter en cours de route dit quand revenir (« Laisse sécher : reviens dans 1 jour »); l’accueil rappelle le temps restant sans jamais parler de retard.
- **Terminé :** signe de réussite animé une seule fois; option d’ajouter une photo et une note; sauvegarde dans le carnet local. Dans le carnet, la photo s’agrandit au toucher et le titre (lien prune souligné) rouvre l’activité.
- **Idée du jour déjà faite :** bandeau vert tendre « Bravo… » dans la carte du jour, bouton secondaire « Revoir l’activité », puis trois idées des jours passés non faites, sans ton de rattrapage.
- **Petites fiertés :** huit badges dans le carnet (première création, première photo, premier cadeau, trois créations, trois en papier, trois en modelage, cinq sortes de créations, dix créations). Calculés à partir du carnet, sans date, série ni classement; ceux qui restent sont « à découvrir », en pointillés, avec une piste courte, jamais un retard. Une nouvelle fierté : rebond de l’icône, message « Nouvelle fierté : … » et petite fanfare.
- **Profil :** enregistré automatiquement à chaque changement (prénom après une courte pause de frappe), avec « ✓ Profil enregistré » discret; plus de bouton Enregistrer. Le prénom personnalise l’accueil (« Qu’est-ce qu’on fabrique, [prénom] ? »), la fin d’atelier et le message du carnet.
- **Carnet :** les statistiques sont sous la galerie, avant « Mes petites fiertés »; les cases favoris, matériel et étape en cours sont des boutons (créations réalisées reste une simple case).
- **Rappel de sauvegarde :** carte `.backup-reminder` à l’accueil, sous « À reprendre », tous les 30 jours si le carnet contient des créations : « Sauvegarder mon carnet » (exporte) et « Plus tard » (redemande dans 30 jours). Les Réglages affichent la date de la dernière sauvegarde.
- **Réglages :** Exporter (vert) et Importer (rouge doux) côte à côte; « Hors ligne » juste avant la sauvegarde; le bouton « Installer l’application » est toujours visible et montre la marche à suivre quand le navigateur ne propose pas l’installation.
- **Fiche et fin d’atelier :** « Commencer le tutoriel » en grand bouton prune pleine largeur, favori centré dessous; en fin d’atelier, une grande zone « 📷 Ajouter ma photo ».
- **Suppression :** une fenêtre demande confirmation avant d’enlever une entrée du carnet.
- **Recherche et filtres :** résultats actualisés pendant la saisie et au changement des choix; message et bouton d’effacement si rien ne correspond.
- **Profil :** prénom/nom affiché, choix fille/garçon ou non précisé, âge de 6 à 16 ans (boutons − et +; une valeur hors de cette plage est laissée vide) et icône; toutes les valeurs restent dans le stockage local.
- **Statistiques (dans le carnet) :** tutoriels terminés, créations favorites, fournitures enregistrées et étape en cours; aucun suivi de série quotidienne.
- **Transfert :** export JSON versionné avec profil, langue, données du carnet (dont photos), favoris, matériel et progression. L’import limite le fichier à 25 Mo, vérifie les champs et images, puis demande confirmation avant de remplacer les données de l’appareil.
- **Langues :** Français et English, avec les textes des écrans et fiches d’activités, dates et libellés accessibles adaptés au choix.
- **Retour d’expérience :** bouton « Écrire un retour » qui ouvre une fenêtre (type « bug » ou « amélioration » et message); « Envoyer » prépare un email dans la messagerie de la personne, adressé à David, avec le message déjà rempli.
- **Installation :** le bouton apparaît uniquement quand le navigateur annonce que l’installation est disponible; l’état déjà installé est indiqué dans les autres cas.
- **Chargement photo :** fond squelette discret; mouvement supprimé si l’utilisateur a demandé la réduction des animations.
- **Retour tactile :** élévation légère au survol, pression avec petit rebond (échelle 0,95), focus épais et contrasté au clavier; vibration très courte à l’appui d’un bouton sur les téléphones qui le permettent.
- **Mouvement :** il répond à une action. Changement d’écran : retour en haut et courte entrée (220 ms); étape suivante ou précédente du tutoriel : glissement dans le sens du parcours; favori : petit rebond; navigation : onglet actif qui se pose; barre de progression élastique. Un seul moment orchestré au premier affichage : la photo de l’idée du jour. La fin d’activité est la seule fête : signe animé, photo du résultat et confettis (demande de David). Tout est coupé si l’appareil demande moins d’animations.
- **Sons et vibrations :** courts, doux et positifs, jamais pour une erreur : étape suivante, favori, carnet, fin d’activité (petite fanfare). Désactivables séparément dans Réglages → Sons et vibrations (clé `fdj-sensations`).

Dans le prototype, carnet, favoris, matériel et progression sont conservés dans le stockage local du navigateur. Les photos choisies restent dans ce navigateur. Ce comportement est une démonstration locale; la persistance et le traitement des images devront être redéfinis avant une version de production destinée aux enfants.

## 5. Responsive et accessibilité

- Mobile prioritaire, à partir de 320 px; les filtres passent sur une colonne sous 360 px.
- La carte activité réduit sa colonne photo sur petit écran; aucune action ne doit sortir horizontalement de la vue.
- Barre basse adaptée à `safe-area-inset-bottom`; contenu scrollable avec une marge suffisante sous la barre.
- À partir de 700 px, l’application est encadrée, centrée et la navigation reste attachée au prototype; à partir de 900 px, largeur de lecture légèrement élargie.
- Toutes les actions sont des boutons ou champs natifs, accessibles au clavier, avec focus visible et nom explicite.
- Les images décoratives de catégories ont un texte alternatif vide; les photos de création décrivent le résultat montré.
- Les états utilisent des libellés, symboles ou contours en plus des couleurs. L’information utile ne dépend pas d’une image seule.
- Réduction du mouvement respectée via `prefers-reduced-motion`.
- Les choix de profil sont facultatifs et locaux. Les sauvegardes peuvent contenir un prénom et des photos : l’écran explique leur contenu avant transfert.

## 6. Ressources graphiques

Les neuf fichiers WebP du dossier `assets/` (1200 × 900 px, qualité 80) sont les photographies de démonstration :

- `creation-argile.webp` — porte-bague modelé.
- `creation-boite-origami.webp` — boîte en papier plié.
- `creation-bracelet.webp` — bracelet de perles.
- `creation-carte-pop-up.webp` — carte pliée à relief.
- `creation-feutrine.webp` — pochette en feutrine.
- `creation-fleurs-papier.webp` — fleurs en papier.
- `creation-marque-page.webp` — marque-page.
- `creation-pompon.webp` — pompon décoratif.
- `materiel-atelier.webp` — fournitures courantes.

Le prototype utilise des photos générées pour montrer le rendu. Avant intégration finale, associer chaque visuel au tutoriel réellement validé et produire des images optimisées (WebP/AVIF, tailles responsive). Les photos explicatives des étapes restent à fournir; l’image de résultat est actuellement étiquetée comme simple repère. L’icône de la PWA est l’illustration choisie par la testeuse (`assets/icons/source/icone-source-512.png`), déclinée dans `assets/icons/`. Aucun pictogramme externe n’est nécessaire pour la maquette; les symboles utilisés sont accompagnés de texte.

## 7. Fichiers de référence et périmètre

- `index.html` — prototype navigable et système visuel appliqué à toutes les vues.
- `manifest.webmanifest` et `sw.js` — métadonnées et cache PWA de démonstration.
- Mise à jour : plus de bandeau; la nouvelle version s’applique toute seule à un moment sans risque, puis un message court « La Fabrique du Jour a été mise à jour. » s’affiche.
- `assets/` — photographies locales de démonstration (WebP) et icônes; `assets/icons/` contient les icônes PNG tirées de l’illustration choisie par la testeuse.
- `direction-artistique.md` — exploration des trois directions et décision Soft Creative.
- `mission-02-validation.md` et `product-ux.md` — contexte des parcours et validations UX précédentes.

La page Réglages crédite **David RENAUD** comme créateur de l’application, avec son site davidrenaud.fr. Le retour d’expérience n’a pas de serveur : il passe par la messagerie de la personne.

Ce livrable arrête les décisions visuelles et décrit les états nécessaires à l’intégration. Il ne met pas en place de comptes, serveur, synchronisation, calendrier éditorial de production ni gestion distante des données.
