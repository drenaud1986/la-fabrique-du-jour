# La Fabrique du Jour — identité visuelle et écrans

## Recommandation

Adopter **Soft Creative**, choisie par Lucie, avec une attention particulière au contraste et à la lisibilité. Les surfaces pastel, les formes douces et la typographie souple créent un accueil rassurant; la photographie porte la promesse et les actions restent faciles à repérer. Le système parle à une préado sans devenir trop enfantin.

La création du jour est traitée comme une proposition renouvelée : date lisible, grande photo, titre, faisabilité et action claire. Une archive des sept derniers jours garde le plaisir de la découverte sans série, compteur de visites ni sentiment de retard. Les créations personnelles restent dans le carnet privé; aucune comparaison ou publication n’est ajoutée.

## Trois directions explorées

Les trois propositions sont maintenant présentées dans un comparateur visuel interactif : [ouvrir directions.html](</D:/Documents/- Documents David -/Projets ChatGPT/La Fabrique du Jour/directions.html>). Utilise les onglets A, B et C pour afficher le même écran d’accueil mobile dans chaque identité; les palettes, la typographie, les composants et les arguments s’actualisent avec la proposition.

| Direction | Intention | Palette proposée | Typographie | Formes / photos | Avantages et limites |
|---|---|---|---|---|---|
| **A — Creative Lifestyle éditorial** | Petit magazine d’atelier, moderne et expressif; chaque création est une couverture de jour. | Crème `#FFFDF9`, aubergine `#402848`, corail `#EF705B`, lilas `#EBE2F6`, sauge `#DDECE4`, beurre `#FFE5A5`. | Titres Georgia; interface et lecture en système sans sérif. | Grandes photos naturelles, petites étiquettes typographiques, cartes généreuses et coins doux. | Rend la création désirable sans pousser à l’achat; équilibre personnalité et lisibilité. Éviter la surcharge éditoriale et les photos trop « parfaites ». |
| **B — Colorful Studio** | Atelier énergique, color-blocking et contrastes assumés; accent sur le geste et la personnalisation. | Ivoire `#FFF9E9`, bleu cobalt `#2852E8`, mandarine `#F06A3B`, jaune citron `#DDF05B`, encre `#202026`, blanc `#FFFFFF`. | Titres sans sérif très gras; corps system-ui. | Blocs francs, pastilles, motifs géométriques rares, photo détourée ou très contrastée. | Fort impact et mémorisation; le cobalt/mandarine peut vite prendre le dessus sur les photos et fatiguer l’interface si chaque écran est coloré. |
| **C — Soft Creative** *(choisie par Lucie)* | Cocooning tactile, doux, simple et rassurant. | Oat `#FFF8F1`, lavande `#E8DDF7`, pêche `#FFD8C8`, vert doux `#DDEBDD`, prune `#49384F`, gris `#5C5660`. | Titres arrondis type Trebuchet; corps system-ui. | Grandes surfaces pastel, bordures douces, photos claires avec matières naturelles. | Très accessible et chaleureux; risque d’un résultat trop petit-enfant ou trop peu contrasté si les pastels servent aussi aux textes et aux boutons. |

## Identité choisie

**Nom :** La Fabrique du Jour.  
**Signature :** « Chaque jour, une nouvelle idée à fabriquer ! »  
**Personnalité :** créative, complice, débrouillarde, encourageante, jamais compétitive.  
**Voix :** tutoiement, consignes directes, phrases courtes, humour léger, vocabulaire concret. Féliciter l’initiative (« À toi de choisir les couleurs ») plutôt que la perfection (« Réussite parfaite »).

### Couleurs et usages — direction C

| Jeton | Hex | Usage |
|---|---|---|
| Prune douce | `#49384F` | Action principale, titres, navigation sélectionnée |
| Pêche | `#FFD8C8` | Repère journalier et accents doux |
| Oat | `#FFF8F1` | Fond principal |
| Lavande | `#E8DDF7` | Favoris, découverte et création du jour |
| Vert tendre | `#DDEBDD` | Fournitures et catégories matière |
| Encre | `#352F38` | Texte principal |
| Gris | `#5C5660` | Texte secondaire |
| Ligne | `#E7DEE8` | Contours et séparateurs |

Rapport d’usage : environ 70% de surfaces neutres et 30% de surfaces pastel. Le prune doux sert aux textes importants et aux boutons avec texte blanc; les pastels servent de fonds, accompagnés d’un libellé ou d’une icône textuelle. Les contrastes restent portés par les tons sombres, jamais par du texte clair sur pastel.

### Typographie

- **Titres de section et titres éditoriaux :** Trebuchet MS, system-ui, poids 700, taille fluide `clamp(1.65rem, 7vw, 2.1rem)`; les formes arrondies renforcent l’accueil doux et restent faciles à lire.
- **Interface, tutoriels, boutons :** Trebuchet MS et system-ui, 16px minimum pour le corps, ligne 1.5; les consignes de tutoriel peuvent monter à 18px.
- **Métadonnées :** 13–14px en étiquette contrastée, jamais seule pour une information indispensable.
- **Longueur de consigne :** une action principale par étape, vocabulaire simple, paragraphes courts.

### Composants et règles

- **Bouton principal :** prune, texte blanc, pilule, cible minimale 44px, un par groupe d’action.
- **Action secondaire :** surface blanche et bord fin; lien texte réservé à une action moins fréquente.
- **Carte de création :** photo 4:3 ou carré dans les résultats, coins 16–22px, titre, temps et difficulté visibles; ombre discrète seulement pour l’objet principal.
- **Étiquettes :** fond pastel + texte sombre; jamais une couleur seule pour exprimer l’état.
- **Recherche / filtres :** contrôle simple, contour contrasté et libellé toujours visible.
- **Navigation :** quatre destinations fixes en bas sur mobile (Accueil, Explorer, Matériel, Mes créations); favoris dans l’en-tête et les fiches, aucun changement du parcours validé.
- **Icônes :** symboles textuels simples et cohérents tant qu’un jeu d’icônes vectorielles accessible n’est pas choisi; ne pas substituer une icône au libellé.
- **Rayons :** 13px champs, 16–18px cartes secondaires, 22–24px contenu principal, boutons 999px.
- **Ombres :** `0 8px 24px rgba(73,56,79,.07)` pour faire ressortir une carte d’entrée; pas d’ombre sur chaque ligne.
- **Mouvement :** retour tactile discret (150–180ms) sur hover/pression; progression du tutoriel; pas d’animation à boucle ni de confettis systématiques; respecter `prefers-reduced-motion`.

### Tokens CSS

```css
:root {
  --color-plum: #49384F;
  --color-oat: #FFF8F1;
  --color-lilac: #E8DDF7;
  --color-peach: #FFD8C8;
  --color-coral: #D98870;
  --color-sage: #DDEBDD;
  --color-ink: #352F38;
  --color-muted: #5C5660;
  --color-line: #E7DEE8;
  --color-success: #356B4D;
  --color-success-bg: #E6F1E8;
  --color-warning: #77521D;
  --color-warning-bg: #FFF0D5;
  --color-error: #9C3D48;
  --color-error-bg: #FBE8E8;
  --font-display: "Trebuchet MS", system-ui, sans-serif;
  --font-ui: "Trebuchet MS", system-ui, sans-serif;
  --text-body: 1rem;
  --text-step: 1.125rem;
  --text-title: clamp(1.65rem, 7vw, 2.1rem);
  --radius-control: 14px;
  --radius-card: 22px;
  --radius-feature: 28px;
  --shadow-feature: 0 8px 24px rgba(73, 56, 79, .07);
}
```

Le guide détaillé de composants, états, interactions et responsive est dans [systeme-ui.md](</D:/Documents/- Documents David -/Projets ChatGPT/La Fabrique du Jour/systeme-ui.md>).

## Écrans et application du système

| Écran | Hiérarchie et traitement visuel retenus |
|---|---|
| Accueil / création du jour | Photo dominante dans une carte lavande douce, repère « L’idée du jour » daté, titre, durée, difficulté, matériel et bouton « Je me lance ! ». Lien séparé vers les jours passés. Reprise visible uniquement quand une activité est en cours. |
| Explorer | Recherche immédiatement lisible, raccourcis matière/catégories, filtres repliés dans une surface distincte, résultats avec vraie miniature et métadonnées courtes. |
| Fiche activité | Grande photo du résultat, infos de faisabilité groupées, matériel et substitutions, précautions visibles, bouton commencer. |
| Tutoriel | Étape et progression au-dessus de l’image repère; consigne courte; précédent et suivant ancrés au bas du contenu. La photo de démonstration est explicitement le résultat final, pas une photo de cette étape. |
| Mon matériel | Liste de fournitures avec pastilles matière, ajout/suppression; recommandations photo après la liste. |
| Mon carnet | Galerie privée avec photo personnelle quand elle existe; si aucune photo n’a été ajoutée, l’image de modèle est marquée « image du modèle ». Date et note restent légères. |
| Collections / défis | Écran secondaire à parcourir sans date limite; progrès basé sur les créations, pas sur la fréquence de visite. À maintenir comme expérience V2, hors navigation principale du MVP. |
| Réglages | Profil enfant, statistiques locales, import/export de sauvegarde, Français/English, installation PWA lorsque proposée, formulaire de retour et crédits en bas. Accessible par le bouton réglages de l’en-tête. |

## Rendez-vous quotidien et archive

- Une activité nouvelle et datée doit être choisie depuis un calendrier de contenu éditorial en production.
- À chaque changement de date, remplacer l’entrée du jour et mettre à jour le cache hors connexion. Garder au minimum les sept derniers jours disponibles.
- Un lien « Voir les idées des jours passés » conserve la consultation sans faire de la fréquentation quotidienne un objectif.
- Le prototype fait tourner ses huit projets de démonstration selon la date; les sept jours archivés sont distincts. Ce n’est pas un vrai calendrier éditorial et un projet peut réapparaître après huit jours.
- Pas de série, de compteur manqué, de rappel punitif ni d’avantage perdu en cas d’absence.

## Direction photo et assets

**Style :** photographie de création en lumière de fenêtre, couleurs naturelles et franches, textures des matériaux visibles, cadrage 4:3, objet terminé au premier plan, traces légères de fabrication en bord de cadre. Pas de visage; pas de mise en scène qui exige des fournitures coûteuses. Le résultat présenté doit rester réalisable avec les étapes écrites.

Huit visuels de démonstration ont été créés pour le prototype : porte-bague en argile, pochette en feutrine, marque-page, bracelet de perles, fleurs en papier, carte pop-up, boîte origami et pompon. Ce sont des images générées pour la maquette, pas des preuves que chaque objet est identique au tutoriel. Avant lancement, remplacer ou valider chaque photo avec le projet et ses étapes réels. Les photos des étapes doivent être prises pendant la vraie réalisation et différenciées des photos de résultat.

## Responsive et accessibilité

- Conception mobile en premier; contenu limité à 560px pour l’expérience d’application et élargissement adapté sur tablette/desktop.
- Cibles tactiles de 44px minimum, navigation basse sécurisée par la zone système, focus visible, libellés accessibles, texte de corps 16px et états actifs distingués autrement que par la couleur.
- Pas d’animation essentielle; mouvement réduit pour les préférences système.
- Les photos sont optimisées en JPEG local pour le prototype; prévoir WebP/AVIF, versions responsive et texte alternatif utile en production.

## Fichiers réalisés

- `index.html` — prototype haute fidélité navigable, réglages, profil, statistiques locales, transfert JSON, langue Français/English, partage de retour et crédits.
- `systeme-ui.md` — guide de référence des composants, écrans, états, interactions et responsive.
- `assets/creation-*.jpg` — huit photos du projet de démonstration, versions 1200×900.
- `assets/materiel-atelier.jpg` — vue d’ensemble des fournitures courantes, version 1200×900.
- `sw.js` — cache hors ligne de la coque et des visuels.
- Le présent document — synthèse des écrans, directions explorées, décisions de conception et périmètre visuel.
