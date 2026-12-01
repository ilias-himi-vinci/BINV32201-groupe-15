# Scénarios E2E — recherche d'offres (EF-30)

Les scénarios utilisent le seed intact, l'année académique courante 2026-2027 et le
profil étudiant de Lucas Dupont. Dans cette vue, seules les offres publiées sont
visibles; la recherche porte sur le titre.

## Scénario 1 — Nominal : recherche avec résultat

**Offres du seed nécessaires et résultat attendu :**

| Titre exact | Visibilité dans le catalogue étudiant | Résultat de la recherche |
|---|---|---|
| Application React de gestion de flotte | Publiée | Affichée |
| API REST de facturation | Publiée | Absente : le titre ne contient pas « application » |
| Tableau de bord de qualité des données | Publiée | Absente : le titre ne contient pas « application » |
| Assistant conversationnel interne | Publiée | Absente : le titre ne contient pas « application » |
| Refonte du portail client | Non publiée (soumise) | Absente : l'étudiant ne voit pas les offres non publiées |
| Automatisation des tests de bout en bout | Non publiée (en attente) | Absente : l'étudiant ne voit pas les offres non publiées |
| Migration d'une application vers le cloud | Non publiée (attribuée) | Absente : l'étudiant ne voit pas les offres non publiées |
| Outil de planification des consultants | Non publiée (soumise) | Absente : l'étudiant ne voit pas les offres non publiées |

**Actions dans l'interface :**
1. Se connecter comme étudiant **Lucas Dupont** et ouvrir « Offres de stage ».
2. Laisser « Période » sur « Toutes les périodes ».
3. Dans « Rechercher par titre », saisir ` APPLICATION `, avec les espaces indiqués.

**Résultat attendu :** une seule offre est affichée : **Application React de gestion
de flotte**. Les trois autres offres publiées ne sont pas affichées car leurs titres
ne correspondent pas au terme. Les quatre offres non publiées restent absentes,
y compris **Migration d'une application vers le cloud**, dont le titre correspond.

## Scénario 2 — Limite : recherche sans résultat

**Offres du seed nécessaires et résultat attendu :**

| Titre exact | Visibilité dans le catalogue étudiant | Résultat de la recherche |
|---|---|---|
| Application React de gestion de flotte | Publiée | Absente : aucune correspondance |
| API REST de facturation | Publiée | Absente : aucune correspondance |
| Tableau de bord de qualité des données | Publiée | Absente : aucune correspondance |
| Assistant conversationnel interne | Publiée | Absente : aucune correspondance |
| Refonte du portail client | Non publiée (soumise) | Absente : l'étudiant ne voit pas les offres non publiées |
| Automatisation des tests de bout en bout | Non publiée (en attente) | Absente : l'étudiant ne voit pas les offres non publiées |
| Migration d'une application vers le cloud | Non publiée (attribuée) | Absente : l'étudiant ne voit pas les offres non publiées |
| Outil de planification des consultants | Non publiée (soumise) | Absente : l'étudiant ne voit pas les offres non publiées |

**Actions dans l'interface :**
1. Se connecter comme étudiant **Lucas Dupont** et ouvrir « Offres de stage ».
2. Laisser « Période » sur « Toutes les périodes ».
3. Dans « Rechercher par titre », saisir `inexistant`.

**Résultat attendu :** aucune offre n'est affichée; les quatre offres publiées de
l'année courante sont absentes parce qu'aucun titre ne contient « inexistant ». Les
offres non publiées restent également absentes. Le message d'état vide exact est :
**« Aucune offre ne correspond à la recherche. »**

## Justification

Le cas nominal combine une recherche avec espaces périphériques et majuscules à une
vérification de visibilité : le terme correspond aussi à l'offre attribuée, qui ne
doit pas apparaître pour Lucas. Le cas limite vérifie qu'une recherche sans
correspondance ne montre aucune offre et produit le message d'état vide adapté,
distinct de celui utilisé lorsque la recherche est vide.
