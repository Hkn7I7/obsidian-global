---
tags: [playbook, liquidite, carrytrade, xauusd, mecanismes]
pole: 02_Economie_et_Marches
date: 2026-12-08
---

# Playbook : Débouclage Carry Trade & Contraction Liquidity → XAU/USD & Indices

> [!important]
> **Checklist Pré-Trade : Scénario Carry Trade Unwind / Liquidity Contraction**
> 
> **Avant tout entry, vérifier ces 4 conditions impératives :**
> 
> - **[ ] Indicateur 1 - Positionnement Carry** : Net positioning des carry trades est-il excessivement unilatéral ? (Vérifier les données CFTC, positions brutes des hedge funds en JPY/USD, CHF/USD, et les ETF or/indice)
> - **[ ] Indicateur 2 - Liquidity Interbancaire** : Les spreads repo se sont-ils élargis anormalement ? Le taux SOFR/Eonia s'est-il détaché du taux directeur ? (Vérifier les indicateurs de tension de liquidité à court terme)
> - **[ ] Indicateur 3 - Niveaux de Stop Cluster** : Le prix approche-t-il des niveaux techniques/psychologiques majeurs où les stops sont connus (XAU/USD 2300/2350, S&P 4800/4750, CAC 7200/7100) ? Y a-t-il un gap potentiel à travers ces niveaux ?
> - **[ ] Indicateur 4 - Sentiment & Confirmation Sociale** : La panique ou l'euphorie est-elle validée par la presse grand public et les réseaux sociaux ? (Signal de contrarian potentiel, mais suivre la tendance en mode trade)
> 
> **Si les 4 cases sont cochées → Probabilité élevée de mouvement asymétrique violent. Attendre la configuration réelle avant d'entrer.**
> 
> **Règle d'or :** En cas de doute, rester à l'écart. La asymétrie des risques est défavorable quand la liquidité se retire des deux côtés du carnet d'ordres.

## Mécanisme de transmission concrète

1. **Déclencheur** : Hausse des taux réels + débouclage carry trade (vente d'actifs risqués, achat devise financement)
2. **Transmission** : Contraction liquidité interbancaire + marge augmentation + sèchage d'un côté du carnet
3. **Déclenchement** : Gap through des stops cluster +activation massive des stops protecteurs
4. **Amplification** : Market makers short gamma forçage selling + contagion psychologie des foules
5. **Résultat** : Mouvement 10-20% en peu de temps sur XAU/USD et indices, avec liquidité thin

## Synthèse croisée des sources

Ce playbook synthetise l'analyse croisée de 4 fiches atomiques dans le graphe de notes :

### Sources directes

- [[Liquidite_Bancaire_Institut|Liquidité institutionnelle : gestion et allocations de réserve]] (02_Economie_et_Marches)
- [[Carry_Trade_Risques|Risques des carries trades et dénouements systémique]] (02_Economie_et_Marches)
- [[Manip_Marché_Mechanisms|Manipulation de marché : mécanismes et déstabilisation systémique]] (02_Economie_et_Marches)
- [[Psych_Foule_Behaviour|Psychologie des foules : dynamique de panique et bulles spéculatives]] (03_Psychologie_et_Nature_Humaine)

### Liens transverses dans le graphe

- [[Taux_Reels|Taux réels et politique monétaire]] (02_Economie_et_Marches)
- [[Cantillon_Effect|Effet Cantillon et transmission de la liquidité]] (02_Economie_et_Marches)
- [[Cycles_de_Dette|Cycles de dette et liquides]] (02_Economie_et_Marches)
- [[Psychologie_des_Bulles|Psychologie des bulles et déstabilisation]] (03_Psychologie_et_Nature_Humaine)
- [[First_Principles|Premiers principes de la création de crédit]] (05_Modeles_Mentaux_et_Strategie)
- [[Loi_de_Pareto_80_20|Pareto et répartition des ressources financières]] (05_Modeles_Mentaux_et_Strategie)
- [[Rasoir_d_Ockham|Simplification des mécanismes de liquidité]] (05_Modeles_Mentaux_et_Strategie)
- [[Peau_dans_le_Jeu_Skin_in_the_Game|Alignement des incitations des gestionnaires de liquidité]] (05_Modeles_Mentaux_et_Strategie)
- [[Aversion_a_la_Perte|Aversion à la perte et liquidation forcée]] (03_Psychologie_et_Nature_Humaine)
- [[Dette_Souveraine|Gestion de la dette souveraine et réserves]] (01_Geopolitique_et_Pouvoir)

## Indicateurs précurseurs à surveiller

| Indicateur | Seuil d'alerte | Source |
|------------|----------------|--------|
| Net positioning carry trades | Historique extrême unilatéral | Carry_Trade_Risks.md |
| Spreads repo 1-week | Élargissement > 20 bps par rapport à moyenne | Liquidity_Bancaire_Institut.md |
| VIX / Volatilité implicite | Montée soutenue sans retour en 5 jours | Psych_Foule_Behaviour.md |
| Position stops acheteur/vendeur | Dissonance > 3 écarts-types par rapport à la norme | Manip_Marché_Mechanisms.md (via order book analysis) |
| Or/XAU-USD vs.rendements réels | Divergence durable 3+ semaines | Analyse croisée |

## Scénarios d'action

###Scénario A : Setup short violent (XAU/USD breakdown)
- Conditions : Indicateur 1 + Indicateur 2 + prix approaching stop level downward
- Action : Entrer short avec stop above le niveau de cluster (2350-2370 zone)
- Gestion : Stop de protection 1-2% au-dessus du niveau déclencheur, cible 38.2-50% fibo du move précédent
- Risk/reward : Viser 1:2 minimum compte tenu de la violence potentielle du move

###Scénario B : Setup long rebound (après vente panique)
- Conditions : Indicateur 1 toujours présent mais épuisement de la vente + signes de rachat par value buyers
- Action : Entrer long avec stop en dessous du niveau de stop cluster cassé (ex: 2280 pour XAU/USD)
- Gestion : Positions de taille réduite, le risque de "dead cat bounce" qui échoue est élevé
- Risk/reward : Only if broader liquidity conditions improve (Indicateur 2 s'inverse)

###Scénario C : Sidelines (pas de configuration claire)
- Condition : Moins de 3 des 4 indicateurs d'alerte cochés
- Action : Rester en cash ou réduite, attendre une configuration plus définie
- Raison : Le risque asymétrique est trop élevé quand le système est en état de tension liquide

---
*Playbook créé le 2026-12-08, mise à jour recommandée après chaque cycle de marché majeur. Respecter la règle d'or de chaque note : en-tête YAML + explication + callout [abstract/important] + 5+ liens [[...]].*