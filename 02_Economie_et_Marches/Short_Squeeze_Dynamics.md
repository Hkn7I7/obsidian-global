---
tags: [short squeeze, gamma, gamma exposure, mécanismes]
pole: 02_Economie_et_Marches
date: 2026-12-08
---

## Dynamics of short squeezes and gamma exposure loops : mécanismes de feedback spéculatif

### Explication chirurgicale

Les short squeezes et les boucles d'exposition gamma sont des mécanismes de feedback positif qui peuvent provoquer des mouvements de prix violents et disorderés sur les marchés financiers :

1. **Short squeeze classique** : Lorsqu'un nombre important d'investisseurs ont vendu à découvert un actif (short saisi), et que le prix commence à monter, ces derniers sont contraints d'acheter pour couvrir leurs positions (covering/buyback). Cette demande d'achat pousse le prix encore plus haut, forçant d'autres shortellers à couvrir à leur tour, créant un effet domino.

2. **Exposition gamma (Gamma exposure)** : Dans les options, le gamma mesure le taux de changement du delta par rapport au prix de l'actif sous-jacent. Les market makers d'options doivent hedger leurs positions en achetant ou vendant l'actif sous-jacent à mesure que le prix bouge. Lorsque le marché approche du prix d'exercice (strike) des options heavily traded, les market makers doivent effectuer des rééquilibrages dramatiques qui amplifient les mouvements de prix.

3. **Boucles gamma short / long** : Il existe deux configurations principales :
   - **Gamma long** : Les market makers sont long gamma, ils achètent lorsque le prix monte et vendent lorsque le prix descend, amortissant les mouvements.
   - **Gamma court** : Les market makers sont short gamma, ils font l'inverse : vendent lorsque le prix monte, achètent lorsque le prix descend, amplifiant les mouvements. C'est cette configuration qui crée les "cliffs" de prix observés sur certains actifs.

4. **Effet de concentration des strikes** : Lorsque la plupart des options vanille ont leurs strikes concentrés autour d'un prix particulier, les market makers ont une exposition gamma massive à ce niveau. Le passage à travers ce "gamma corridor" peut provoquer des mouvements de prix soudains et violent.

5. **Rôle des ETF et produits structurés** : Les produits d'investissement passif (SPY, autres ETF) et les produits structurés à option intégrée augmentent l'exposition gamma globale du système, car les market makers de ces produits doivent hedger activement.

6. **Meurtriers de volatilité** : Les fonds de vente de volatilité (volatility selling strategies) qui collectent la prime de volatilité quotidienne mais s'exposent à des pertes catastrophiques en cas de gros mouvements, souvent liés aux mécanismes de short squeeze.

### Abstract

> [!abstract]
> **Mécanismes de feedback positif sur les marchés** : Les short squeezes et l'exposition gamma représentent des points de rupture potentielle où les dynamics de marché normales laissent place à des mouvements dislocataires. La concentration de l'exposition gamma autour de certains niveaux de prix crée des "zones sensibles" où même de petites variations peuvent déclencher des réactions en chaîne disproportionnées. Les participants bien informés peuvent exploiter ces mécanismes, mais l'ignorance de ceux-ci a coute cher lors des événements historiques (volatility burst 2008, GameStop 2021, etc.).

### Liens transverses

- [[Liquidite_Bancaire_Institut|Liquidité institutionnelle et capacité de couverture]] (02_Economie_et_Marches)
- [[Asymetrie_Information|Asymétries d'information dans le positioning des traders]] (02_Economie_et_Marches)
- [[Psychologie_des_Bulles|Psychologie des bulles et débordement spéculatif]] (03_Psychologie_et_Nature_Humaine)
- [[Second_Order_Thinking|Deuxième ordre des boucles de feedback gamma/short squeeze]] (05_Modeles_Mentaux_et_Strategie)
- [[Inversion_Mentale|Inversion : comment les market makers peuvent se protéger ?]] (05_Modeles_Mentaux_et_Strategie)
- [[Peau_dans_le_Jeu_Skin_in_the_Game|Alignement des incitants des market makers et risque systémique]] (05_Modeles_Mentaux_et_Strategie)
- [[Rasoir_d_Ockham|Simplification des mécanismes de detection de gamma exposure]] (05_Modeles_Mentaux_et_Strategie)
- [[Aversion_a_la_Perte|Aversion à la perte comme déclencheur de covering forcé]] (03_Psychologie_et_Nature_Humaine)
- [[Loi_de_Pareto_80_20|Pareto et concentration des positions extrêmes]] (05_Modeles_Mentaux_et_Strategie)
- [[Effet_Cumule|Effets cumulés de multiple compressions de short interest]] (05_Modeles_Mentaux_et_Strategie)

### Points d'exploration ultérieure

- Indicateurs de précoce : taux de short interest, days to cover, gamma delta neutral levels
- Différence entre short squeeze sur actions individuelles vs indices/ETF
- Rôle des algorithmes de trading haute fréquence dans l'amplification
- Évolution réglementaire post-GameStop (2021) et limitations du short selling
- Comparison des mécanismes gamma entre marché américain et européen