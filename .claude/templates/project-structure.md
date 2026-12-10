# Template de Structure de Projet

## Standards Appliqués

### Arborescence
```
project-root/
├─ .claude/
│  ├─ CLAUDE.md
│  ├─ skills.json
│  └─ templates/
├─ src/
├─ tests/
├─ docs/
├─ scripts/
├─ .gitignore
├─ package.json (pour Node/React/Next.js)
├─ requirements.txt (pour Python)
├─ README.md
└─ Makefile (optionnel)
```

### CLAUDE.md requis
- Règle absolue d'interdiction d'accès extérieur
- Pôles de notes (00_ à 06_)
- Tags, pole, date en en-tête YAML pour chaque note
- Callout `> [!abstract]` dans chaque note
- Minimum 5 liens `[[...]]` vers d'autres notes

### Skills à Activer
Selon le type de projet :
- **SaaS/IA** : développement, backend, tests, DevOps
- **React/Next.js** : frontend, UI/UX, SEO
- **Python/Finance** : backend, finance, analyse de données
- **Automatisation** : automation, playwright, git
- **Dashboards** : data viz, UI/UX

### Workflow Obligatoire
1. **Analyse** - Comprendre les besoins, auditer l'existant
2. **Plan** - Définir l'architecture, les technologies
3. **Architecture** - Concevoir la structure
4. **Développement** - Construire selon les standards
5. **Tests** - Valider la fonctionnalité
6. **Corrections** - Coriger les problèmes détectés
7. **Optimisation** - Améliorer les performances
8. **Documentation** - Tout documenter selon les règles