---
tags: [tech, cryptographie, sécurité]
pole: 04_Tech_Science_et_Futur
date: 2026-12-08
---

# Cryptographie

> [!abstract]
> La cryptographie est l'art et la science de techniques de communication en présence d'adversaires. Elle vise à garantir la confidentialité, l'intégrité, l'authentification et la non-répudiation des informations dans les systèmes numériques.

**Principes premiers :**
1. **Chiffrement symétrique** : Même clé pour chiffrement et déchiffrement, rapide mais nécessite échange sécurisé de la clé.
2. **Chiffrement asymétrique (RSA, ECC)** : Clé publique pour chiffrement, clé privée pour déchiffrement. Résout le problème d'échange de clé.
3. **Fonctions de hachage** : Transformation unidirectionnelle produisant une empreinte de taille fixe, utilisée pour l'intégrité et les signatures.

**Second-order effects :**
- Guerre cryptographique : À mesure que les capacités de calcul croissent (loi de Moore), les méthodes doivent évoluer en permanence.
- Post-quantique : Les ordinateurs quantiques menacent les schémas RSA/ECC existants, motivant la cryptographie post-quantique.
- Négociation de clé : Protocoles comme TLS/SSL sécurisent les communications quotidiennes mais dépendent de la confiance dans les autorités de certification.
- Zero-knowledge proofs : Permettent de prouver quelque chose sans révéler l'information elle-même, nouvelles applications en confidentialité.

**Liens transversaux :**
- [[Loi_de_Moore]] (pole: 04) - La puissance de calcul croissante remet constamment en question les schémas existants
- [[Entropie]] (pole: 04) - L'entropie est la ennemie de la compression et de la sécurité parfaits
- [[Systemes_Complexes]] (pole: 04) - La sécurité des systèmes repose sur des propriétés mathématiques complexes
- [[Calcul_Quantique]] (pole: 04) - Le calcul quantique représente à la fois une menace et une opportunité
- [[Biotech_et_Longevite]] (pole: 04) - La cryptographie biométrique et la sécurité génétique émergent
- [[Singularity]] (pole: 04) - À la singularité, les schémas cryptographiques doivent repenser fondamentalement
- [[Effet_Reseau]] (pole: 04) - Les réseaux sécurisés dépendent de primitives cryptographiques solides
- [[Loi_de_Pareto_80_20]] (pole: 05) - Souvent 20% des vecteurs d'attaque représentent 80% des violations
- [[Second_Order_Thinking]] (pole: 05) - Les effets non intentionnels des mises à jour cryptographiques
- [[Inversion_Mentale]] (pole: 05) - Inverser : quel système serait sécurisé dans un monde post-confidentialité ?
---
Historical evolution: From Caesar cipher (shift 3), Enigma (WWII), public-key cryptography (Diffie-Hellman 1974), RSA (1977), elliptic curve cryptography (1985), to post-quantum candidates (2020s).

**Current standards (2026):** AES-256 for symmetric, post-quantum candidates (Kyber, Dilithium) being standardized by NIST, TLS 1.3 universal deployment, cryptocurrency signature schemes.

**Quantum threat timeline:** Estimated 2030s-2040s where sufficiently powerful quantum computers could break RSA/ECC, though symmetric key sizes can be doubled for quantum resistance.

---
[[Loi_de_Moore]]
[[Entropie]]
[[Systemes_Complexes]]
[[Emergence]]
[[Calcul_Quantique]]
[[Biotech_et_Longevite]]
[[Singularity]]
[[Effet_Reseau]]
[[Loi_de_Pareto_80_20]]
[[Second_Order_Thinking]]