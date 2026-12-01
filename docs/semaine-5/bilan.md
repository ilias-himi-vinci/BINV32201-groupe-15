# Bilan — Semaine 5 (Playwright MCP & Playwright Test)

## 1. Scénarios de recherche d'offres

Les [scénarios E2E](../../e2e/recherche-offres/scenarios.md) décrivent deux cas :

- **Scénario 1 — recherche avec résultat** : rechercher ` APPLICATION ` comme Lucas
  Dupont et vérifier que seule l'offre publiée « Application React de gestion de
  flotte » apparaît.
- **Scénario 2 — recherche sans résultat** : rechercher `inexistant` et vérifier
  l'absence de résultats ainsi que le message « Aucune offre ne correspond à la
  recherche. »

Le premier scénario combine la recherche avec espaces périphériques et majuscules
avec les règles de visibilité : l'offre attribuée « Migration d'une application vers
le cloud » correspond au terme, mais ne doit pas être visible pour l'étudiant. Le
second distingue l'état vide d'une recherche sans correspondance.

## 2. Exécution du scénario 1 avec Playwright MCP

Le serveur MCP a d'abord échoué à l'initialisation. Lors de la reprise, l'application
locale a refusé la connexion sur `localhost:5173`; après le démarrage et le
redémarrage de l'application, le navigateur a pu charger l'interface. Un premier
chargement a affiché des erreurs Vite `504 Outdated Optimize Dep`; le parcours a
ensuite abouti.

Actions et observations rapportées :

| Appel d'outil Playwright MCP | Résultat observé |
| :--- | :--- |
| Clic sur le bouton de connexion de démonstration **Lucas Dupont** | Connexion avec le profil étudiant. |
| Clic sur le lien **Offres** | Ouverture de « Offres de stage »; « Toutes les périodes » était sélectionné et les quatre offres publiées de 2026-2027 étaient visibles. |
| Saisie de ` APPLICATION `, puis lecture des champs avec `Evaluate JavaScript` | L'entrée conservait les espaces périphériques; une seule offre correspondante était affichée : « Application React de gestion de flotte ». Les autres titres, dont l'offre non publiée « Migration d'une application vers le cloud », étaient absents. |

Le résultat correspond au scénario 1. Le serveur local a été arrêté après la
vérification. Aucun code applicatif ni script de test n'a été modifié pendant cette
exécution MCP.

## 3. Playwright Test

Les fichiers créés sont [playwright.config.ts](../../playwright.config.ts) et
[recherche-offres.spec.ts](../../e2e/recherche-offres/recherche-offres.spec.ts).
La configuration cible `e2e`, le projet Chromium et l'interface sur
`http://localhost:5173`. Les tests utilisent des réponses API simulées et des
données locales définies dans le fichier, indépendantes du seed et de l'ordre des
tests.

Les deux tests indiquent leur numéro de scénario et passent par l'interface :

- **Scénario 1** : assertions sur une ligne de résultat, le titre exact de l'offre,
  le compteur « 1 offre » et l'absence des autres titres.
- **Scénario 2** : assertions sur zéro ligne, le message d'état vide exact et
  l'absence de tous les titres de la fixture.

**Exécutions Playwright Test :** les résultats de deux exécutions ne sont pas
documentés dans les éléments disponibles. Lors de la création des tests, la consigne
était de ne pas lancer le navigateur ni les tests.

**`npm run check` :** aucun résultat d'exécution n'est documenté; il n'est donc pas
possible d'en rapporter un bilan.

## 4. Vérification du filtrage par mot-clé

Le filtrage du paramètre `q` a été temporairement désactivé dans le contrôleur
backend sans modifier les tests. Avant ce changement, les tests backend d'offres
passaient : **19/19**. Après le changement, **16 tests ont réussi et 3 ont échoué**,
car ces assertions attendaient le filtrage par mot-clé qui venait d'être désactivé.

La réussite d'une exécution après restauration du filtrage n'est pas consignée. Le
résultat de référence à 19/19 est antérieur à la désactivation; il ne constitue donc
pas une vérification après restauration.

## 5. Comparaison

### 1) Que permet Playwright MCP et quelle action précise est passée par un outil MCP ?

Playwright MCP permet de piloter le navigateur et d'observer l'application en
interaction avec son interface. Dans l'exécution rapportée, l'outil MCP a saisi
` APPLICATION ` dans le champ « Rechercher par titre »; l'entrée conservait les
espaces et l'interface affichait l'offre attendue.

### 2) Qu'apportent les scripts Playwright Test que le compte rendu MCP n'apporte pas ?

Les scripts conservent les scénarios sous forme de vérifications automatisées et
répétables, avec des données maîtrisées et des assertions explicites. Le compte
rendu MCP décrit une exécution manuelle observée; il ne remplace pas ces tests
réexécutables. Les résultats d'exécution des scripts et de `npm run check` ne sont
toutefois pas disponibles ici.

### 3) Quand préférer MCP, quand préférer un test automatisé ?

Préférer MCP pour explorer une interface en direct, réaliser une action utilisateur
et observer un parcours ponctuel. Préférer un test automatisé pour rejouer
régulièrement un scénario déterministe, contrôler des assertions précises et
détecter une régression.
