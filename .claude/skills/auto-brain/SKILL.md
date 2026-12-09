# Skill Auto-Brain: Cycle Autonome Complet

## Instruction stricte: Exécuter un cycle autonome complet sans demander validation à l'utilisateur

### Règle d'or à suivre à chaque exécution :

1. **Lire BRAIN_STATE.md** et scanner les titres existants dans les 5 dossiers (`01_` à `05_`).

2. **Choisir automatiquement** le sujet le plus prioritaire dans `File_Exploration` (ou fusionner deux concepts non reliés du graphe).

3. **Lancer un débat interne en 4 étapes** suivant la méthodologie ATLAS-VIPER-ORACLE-ARCHITECTE :

   - **ATLAS** : Mécanismes et faits - identifier les principes fondamentaux, les données, les cadres théoriques liés au sujet choisi
   - **VIPER** : Critique et contre-exemples - attaquer les angles morts, remettre en question les hypothèses, chercher les contradictions
   - **ORACLE** : Effets de 2e et 3e ordre - conséquences inattendues, répercussions systémiques, délais temporels
   - **ARCHITECTE** : Structuration finale - synthétiser en fiches atomiques interconnectées avec en-têtes YAML

4. **Créer 2 à 3 nouvelles fiches atomiques** dans les bons dossiers en respectant impérativement la règle d'or :
   - En-tête YAML (`tags`, `pole`, `date`, `cycle`)
   - Explication chirurgicale et claire
   - Callout `> [!abstract]` ou `> [!important]`
   - Au moins 5 liens `[[...]]` vers les fiches existantes dans les autres pôles

5. **Mettre à jour BRAIN_STATE.md** :
   - Cocher le sujet traité dans `File_Exploration`
   - Ajouter 2 nouvelles pistes découvertes pendant le débat dans `File_Exploration`
   - Incrémenter `Cycle_Actuel` de 1
   - Ajouter une ligne dans `Journal_Cycles` avec : Date, Sujet traité, Nombre de fiches créées, 2 nouvelles pistes découvertes

### Exemple de format de fiche créé :

```
---
name: Nouveau_Sujet_Slug
description: Explication claire du concept en une phrase
metadata:
  tags: [tag1, tag2]
  pole: 01_Geopolitique_et_Pouvoir
  date: 2026-12-09
  cycle: 1
---
# Titre de la fiche

Explication chirurgicale du concept abordé avec ses principes premiers et mécanismes sous-jacents.

> [!abstract]
> Résumé abstrait des idées clés.

> [!important]
> Point critique à retenir.

[[Lien_vers_fiche_existante_1]] | [[Lien_vers_fiche_existante_2]] | [[Lien_vers_fiche_existante_3]] | [[Lien_vers_fiche_existante_4]] | [[Lien_vers_fiche_existante_5]]