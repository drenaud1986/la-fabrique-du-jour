# Récap mensuel, partage depuis la fin, raccourci matériel — plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**But :** les trois fonctions de la conception approuvée le 11 décembre 2026.

**Architecture :** tout dans `index.html` (CSS, JS, chaînes EN dans le dictionnaire `english`), écrans dessinés en chaînes HTML comme les autres (`main.innerHTML=…`), clics gérés par le gestionnaire délégué existant (`b.dataset.…`). L’image du mois se dessine sur un canvas comme `drawShareImage` et passe par la fenêtre `#shareDialog`.

**Technique :** HTML/CSS/JS sans dépendance ; testeur `node outils/tester.js` (contrôles `controle(nom, avec(\`…\`))`, aides `$`, `$$`, `clic`, `attendre`).

**Spécification :** `docs/superpowers/specs/2026-12-11-recap-partage-materiel-design.md`.

## Contraintes globales

- Aucune dépendance, aucun framework ; palette Soft Creative (`systeme-ui.md`) : pêche `#FFD8C8` pour les jours actifs, prune `#49384F` pour les boutons.
- Toute chaîne visible en FR et EN ; contenus saisis (titres, notes, prénom) échappés par `esc`.
- Rien ne quitte l’appareil ; format de sauvegarde inchangé.
- Pas de croix, de rouge ni de compteur de jours d’affilée ; mots doux jamais comparatifs ni « premier ».
- Écrire les contrôles dans un script du dossier temporaire avec un remplacement par fonction (`s.replace(a,()=>b)`) : un remplacement en chaîne transforme `$$` en `$`.
- Fin : `CACHE` de `sw.js` (v32 non publiée couvre déjà ces changements tant que rien n’est poussé), README, CLAUDE.md, ETAT_DU_PROJET.md, captures de présentation si l’accueil ou le carnet changent d’apparence. Commit seulement sur demande de David.

## Revue : points à surveiller

1. Créations anciennes sans `day` et date illisible (« 3 janv. 2027 », texte libre importé) : ignorées par le récap, sans erreur → contrôle dans la tâche 2.
2. Carnet vide et aucun atelier terminé : la carte « Mon mois » s’affiche quand même et l’écran montre le mois en cours vide avec l’idée du jour → contrôle dans la tâche 2.
3. Liste de fournitures vide : le raccourci mène à l’écran Matériel → contrôle dans la tâche 3.
4. Saisie libre de fourniture (« Argile », « boutons », « glue » en anglais) : rapprochée du nom de la fiche → contrôle dans la tâche 3.
5. Partage depuis la fin quand l’enregistrement échoue (stockage plein) : aucune fenêtre de partage, boutons réactivés → contrôle dans la tâche 1.

---

### Tâche 1 : Partager depuis la fin d’atelier

**Fichiers :** modifier `index.html` (écran de fin vers la ligne 659, gestionnaire `saveCreation` vers 895-900, dictionnaire `english`) ; test `outils/tester.js`.

**Interfaces :**
- Consomme : `openShare(index:number)` existant.
- Produit : bouton `<button data-save-creation="share">Partager</button>` (EN « Share ») dans la rangée `Garder dans mon carnet` / `Pas maintenant`.

- [ ] **Étape 1 : contrôles rouges**
  - « Fin d’atelier : Partager garde la création et ouvre l’image » : finir un atelier, `clic('[data-save-creation="share"]')`, attendre jusqu’à 3 s → `state.created.length===avant+1 && $('#shareDialog').open`.
  - « Fin d’atelier : partage refusé si l’enregistrement échoue » : remplacer temporairement `localStorage.setItem` par une fonction qui lève une erreur, cliquer Partager → `!$('#shareDialog').open && state.created.length===avant && !$('[data-save-creation="share"]').disabled` ; rétablir `setItem`.
- [ ] **Étape 2 :** `node outils/tester.js` → les deux échouent (bouton absent).
- [ ] **Étape 3 : réaliser.** Ajouter le bouton ; dans le gestionnaire, désactiver/réactiver tous les `[data-save-creation]` (pas seulement `b`) ; après `creations(fresh,true)`, si `b.dataset.saveCreation==='share'`, appeler `openShare(state.created.length-1)` (pas de bandeau en plus du dialogue : `creations(fresh,false)` dans ce cas).
- [ ] **Étape 4 :** testeur → tout réussi.

### Tâche 2 : Récap mensuel

**Fichiers :** modifier `index.html` (fonctions nouvelles près de `creations()`, carte en haut de `creations()`, gestionnaire de clics, CSS, `english`) ; test `outils/tester.js`.

**Interfaces :**
- Produit : `dayOf(c) -> 'AAAA-MM-JJ' | ''` — `c.day` s’il est valide, sinon lecture de `c.date` en format long FR (« 3 janvier 2027 ») ou EN (« January 3, 2027 »), sinon `''`.
- Produit : `monthActivity(ym:'AAAA-MM') -> {days:Set<string>, items:[{id, day, created:object|null}]}` — union sans doublon (par id d’atelier et jour) des créations du carnet (`dayOf`) et de `state.finished` (`{id:'AAAA-MM-JJ'}`) dont le jour tombe dans le mois.
- Produit : `firstActiveMonth() -> 'AAAA-MM'` (mois en cours si aucune activité).
- Produit : `monthNote(items) -> string` (déjà traduit) ; `drawMonthImage(ym) -> Promise<Blob>`.
- Produit : écran `recap(ym)`, état `state.recapMonth`, boutons `data-open-recap`, `data-recap-month="AAAA-MM"`, `data-share-month`.
- Généraliser la fenêtre de partage : `openShare` accepte déjà un index ; ajouter `openShareImage(drawer:()=>Promise<Blob>, title:string)` que `openShare` réutilise, pour que `data-share-month` passe par la même fenêtre (envoyer / enregistrer PNG / fermer).

- [ ] **Étape 1 : contrôles rouges**
  - « Récap : jours lus dans les anciennes dates » : `dayOf({date:'3 janvier 2027'})==='2027-01-03' && dayOf({date:'January 3, 2027'})==='2027-01-03' && dayOf({date:'3 janv. 2027'})==='' && dayOf({day:'2027-02-01',date:'x'})==='2027-02-01'`.
  - « Récap : carnet et ateliers terminés réunis sans doublon » : `state.created=[{id:A,title:'t',date:'',day:'2027-01-03'}]; state.finished={[A]:'2027-01-03',[B]:'2027-01-10',[C]:'2027-02-01'}` → `monthActivity('2027-01')` a `days.size===2` et `items.length===2`.
  - « Récap : carte dans Mes créations, mois en cours même vide » : carnet et `finished` vides, aller dans Mes créations → `$('[data-open-recap]')` existe ; clic → titre contenant le mois en cours, aucune case marquée, lien vers l’idée du jour présent, flèche suivante désactivée.
  - « Récap : flèches entre les mois » : activité en novembre 2026 et mois en cours ; ouvrir → `[data-recap-month]` précédent existe ; cliquer jusqu’au bout → la flèche précédente est désactivée sur novembre 2026 ; aucune flèche vers un mois futur.
  - « Récap : calendrier sans série ni reproche » : sur un mois avec 2 jours actifs → 2 cases `.recap-day.active`, chaque case a un `aria-label`, le texte de l’écran ne contient ni « d’affilée », ni « premier », ni « moins ».
  - « Récap : image du mois partagée » : clic `[data-share-month]` → `#shareDialog` ouvert et `#shareImage` chargée (`naturalWidth>0`) en moins de 4 s.
  - « Anglais : récap traduit » : langue EN, ouvrir le récap → libellés et mois en anglais (`January` etc.), aucun mot de la liste FR de l’écran.
- [ ] **Étape 2 :** testeur → ces contrôles échouent.
- [ ] **Étape 3 : réaliser** `dayOf`, `monthActivity`, `firstActiveMonth`, puis l’écran : en-tête « Mon mois de <mois année> » (`Intl.DateTimeFormat(locale(),{month:'long',year:'numeric'})`), flèches, grille 7 colonnes commençant le lundi (en-têtes de jours par `Intl`), chiffres (ateliers du mois, sortes = types distincts), mosaïque (photo IndexedDB ou `photoData`, sinon `p.image` ; 9 au plus), mot doux, liste des ateliers (chacun `data-open`), bouton « Partager mon mois ». Mots doux FR/EN, toujours vrais, par ordre de priorité : cadeau fabriqué (occasion `cadeau`), « Tu as essayé <type> ce mois-ci ! » (type le plus récent), « N sortes d’ateliers essayées », mois vide (« Ce mois-ci t’attend : voici l’idée du jour » pour le mois en cours, « Un mois tranquille. » pour un mois passé).
- [ ] **Étape 4 : image** `drawMonthImage` : même gabarit que `drawShareImage` (fond oat, logo et nom en bas, prénom échappé dans le titre si renseigné), petit calendrier, mosaïque, nombre, mot doux.
- [ ] **Étape 5 :** testeur → tout réussi ; vérifier à l’œil dans le panneau navigateur (FR, EN, mobile 375 px) et regarder l’image produite.

### Tâche 3 : Raccourci « Avec mon matériel »

**Fichiers :** modifier `index.html` (`filtered()` ligne ~634, `activityRow` ~585, raccourci ~890, écran `materials()` ~762, sélecteur de matériel d’Explorer, `english`) ; test `outils/tester.js`.

**Interfaces :**
- Produit : `supplyKey(name:string) -> string` (minuscules, sans accents, `s`/`x` final retiré) et `missingFor(p) -> string[]` (noms de matériel de la fiche non couverts par `state.supplies`). Une fourniture couvre un matériel si leurs clés sont égales, ou si la clé de la fourniture égale celle de `labels[fourniture]`, ou celle du nom anglais (`projectEnglish[matériel]`).
- Produit : valeur spéciale `state.material==='__mine__'`, option « Avec mon matériel » (EN « With my supplies ») en tête du sélecteur d’Explorer.

- [ ] **Étape 1 : contrôles rouges**
  - « Matériel : rapprochement des noms » : `state.supplies=['Argile','boutons','glue']` → `missingFor` d’une fiche demandant `['argile autodurcissante','bouton','colle']` est `[]`.
  - « Matériel : le raccourci montre faisable puis il manque une chose » : `state.supplies=['papier','ciseaux','colle','feutres','crayon']`, clic `[data-shortcut]` du matériel → Explorer, au moins 18 résultats, les premiers sans mention, puis des cartes avec « Il te manque : » suivi d’un seul élément ; aucun atelier avec deux manquants.
  - « Matériel : liste vide mène à l’écran Matériel » : `state.supplies=[]`, clic raccourci → `state.page==='material'`.
  - « Matériel : même règle sur l’écran Matériel » : la section « Idées avec ton matériel » contient une carte « Il te manque : ».
  - « Anglais : il te manque traduit » : EN → « You still need: » avec le nom anglais du matériel.
- [ ] **Étape 2 :** testeur → ces contrôles échouent.
- [ ] **Étape 3 : réaliser** `supplyKey`, `missingFor` ; `filtered()` : avec `__mine__`, garder `missingFor(p).length<=1`, trier faisables d’abord (ordre existant conservé à égalité) ; `activityRow(p)` ajoute `<p class="missing">Il te manque : <noms traduits></p>` quand le filtre `__mine__` est actif (ou sur l’écran Matériel) et qu’un élément manque ; raccourci : `state.supplies.length?state.material='__mine__':go('material')` ; écran Matériel : même règle, 4 cartes.
- [ ] **Étape 4 :** testeur → tout réussi.

### Tâche 4 : Finitions

- [ ] Captures : `node outils/creer-captures.js` si l’accueil, la fin ou le carnet ont changé d’apparence ; regarder les images.
- [ ] Docs : README (fonctions), CLAUDE.md (récap mensuel et règle du matériel), ETAT_DU_PROJET.md (section datée, nombre de contrôles).
- [ ] Testeur complet deux fois : tout réussi ; relecture indépendante de l’ensemble.
- [ ] Commit et publication : seulement quand David le demande.
