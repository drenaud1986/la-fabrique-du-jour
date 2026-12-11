# Alléger creations.js — plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**But :** que chaque téléphone ne télécharge plus les ~128 Ko de textes de génération d’images (`promptImage`, `promptsEtapes`) que l’application n’affiche jamais.

**Architecture :** les deux champs quittent `creations.js` pour un fichier d’outils `outils/prompts-creations.json`, rangé par id d’atelier. Les deux seuls lecteurs (`outils/importer-images.html` et `outils/regenerer-prompts.js`, qui réutilise le générateur de la page) fusionnent ce fichier dans les données avant d’appeler `buildPrompts`. L’application ne change pas.

**Technique :** HTML/JS statique, Node sans paquet npm, testeur `node outils/tester.js`.

**Spécification :** la demande de David (« Alléger creations.js ») et la revue de code du 11 décembre 2026 (point mineur « creations.js porte ~141 Ko de prompts »).

## Contraintes globales

- Aucun framework, aucune dépendance npm, aucune compilation.
- Le dépôt est public : aucun prénom de la testeuse, aucun chemin local dans les fichiers suivis.
- `creations.js` garde sa forme `window.FABRIQUE_CONTENU = {…};` (lue par `index.html`, `importer-images.html`, `corriger-ecarts.html`, `regenerer-prompts.js`, `creer-captures.js`).
- `outils/prompts-images.txt` régénéré doit être identique à celui d’avant, ligne de date exceptée.
- Changer `CACHE` dans `sw.js` (le fichier hors ligne `creations.js` change).
- Ne committer que sur demande de David.

## Revue : points à surveiller

1. Un nouveau lot écrit ses prompts : il faut un seul endroit clair (le JSON), documenté dans README et CLAUDE.md, sinon les prompts reviennent dans `creations.js`.
2. L’import d’images réécrit `creations.js` en entier (`writeContent`) : il ne doit ni recréer les champs ni perdre le JSON.
3. Un atelier sans entrée dans le JSON : `buildPrompts` doit continuer à marcher (repli sur `[]`, déjà prévu par `c.promptsEtapes||[]`).
4. Le JSON doit rester lisible et modifiable à la main (indentation 2, ordre des ateliers de `creations.js`).
5. `importer-images.html` ouvert dans un dossier sans `outils/prompts-creations.json` : message clair, pas de plantage.

---

### Tâche 1 : Sortir les prompts et brancher les outils

**Fichiers :**
- Créer : `outils/prompts-creations.json`
- Modifier : `creations.js` (retirer les deux champs des 254 ateliers, mettre à jour le commentaire d’en-tête)
- Modifier : `outils/regenerer-prompts.js`, `outils/importer-images.html` (`readContent`)
- Test : `outils/tester.js`

**Interfaces :**
- Produit : `outils/prompts-creations.json` = `{ "<id>": { "promptImage": string, "promptsEtapes": string[] }, … }`.
- Produit : dans la partie `PROMPTS-START … PROMPTS-END` d’`importer-images.html`, `function withPrompts(data, prompts)` → les mêmes `data` où chaque création reçoit `promptImage` et `promptsEtapes` de `prompts[c.id]` (rien si absent). `regenerer-prompts.js` l’appelle avant `buildPrompts`.

- [ ] **Étape 1 : écrire le contrôle qui échoue** (dans `tester.js`, avant « Aucune erreur JavaScript »)
  - « Application : creations.js ne transporte plus les prompts d’images » : `projects.length===254` (ou plus) et `!FABRIQUE_CONTENU.creations.some(c=>'promptImage' in c||'promptsEtapes' in c)`.
  - Avant la tâche, garder une copie de `outils/prompts-images.txt` (référence).
- [ ] **Étape 2 : lancer le testeur** — attendu : ce contrôle échoue (« prompts encore présents »).
- [ ] **Étape 3 : script de migration** (dans le dossier temporaire, pas dans le dépôt) : lit `creations.js`, écrit le JSON par id dans l’ordre des ateliers, supprime les deux champs, réécrit `creations.js` avec le même en-tête et `JSON.stringify(…,null,2)`.
- [ ] **Étape 4 : `withPrompts`** dans `importer-images.html` ; `readContent` lit `outils/prompts-creations.json` par `root.getDirectoryHandle('outils')` et appelle `withPrompts` sur une copie servant aux prompts uniquement — `data` écrit par `writeContent` reste sans prompts. Fichier absent : ligne de journal « outils/prompts-creations.json introuvable : les prompts d’étapes seront vides. ».
- [ ] **Étape 5 : `regenerer-prompts.js`** lit le JSON et passe `withPrompts(data, prompts)` à `buildPrompts`.
- [ ] **Étape 6 : vérifier** — `node outils/regenerer-prompts.js`, puis comparer à la référence : seule la ligne de date diffère. `node outils/tester.js` : tout réussi. `creations.js` passe d’environ 680 Ko à environ 550 Ko.
- [ ] **Étape 7 : documentation et cache** — README (lignes 40 et 53), CLAUDE.md (nouveaux lots : prompts dans `outils/prompts-creations.json`), en-tête de `creations.js`, `ETAT_DU_PROJET.md`, `CACHE` de `sw.js`.
- [ ] **Étape 8 : commit** — seulement quand David le demande.
