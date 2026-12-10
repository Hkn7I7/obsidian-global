# Regles Apprises - Phase 3 Complete (2026-12-10)

## Règles Critiques Conservées
- INTERDICTION STRICTE d'accéder, lire, modifier ou exécuter quoi que ce soit en dehors de `C:\Users\Admin\Documents\Obsidian Global`. Cette règle est irrévocable et s'applique à tous les contextes d'exécution.

## Architecture Modulaire
- Rules split into `rules/` subdirectories (python, typescript, security, git, testing, documentation)
- Skills organized in `.claude/skills/` by domain (9 categories, 50+ skills)
- Workflows in `.claude/workflows/` (5 professional pipelines)
- Agents in `.claude/agents/` (9 specialized definitions)

## Standards Intégrés
- Python: PEP 8, type hints, Google docstrings, 88-char line length (Black)
- TypeScript/React: strict mode, camelCase, functional components with hooks
- FastAPI: type hints, Pydantic models, OpenAPI documentation
- Git: branch strategy (main/development/feature/*/hotfix/*/release/), commit format
- Security: least privilege, secret management, input validation, no hardcoded credentials
- Testing: pytest with 80-90% coverage thresholds, test independence, determinism
- Documentation: README with 8 sections, Google-style docstrings, decision log, Keep a Changelog

## Evolution Guidelines
- Rule changes: Modify specific rule file in `rules/`, not central CLAUDE.md
- New domains: Add rule files to `rules/` and skill templates to `skills/`
- Deprecation: Mark deprecated rules with `DEPRECATED:` prefix; keep for 2 major versions
- Quarterly review: assess relevance, add/remove rules as domain evolves

## Golden Rule per Note
- En-tête YAML (`tags`, `pole`, `date`) + 1 explication chirurgicale + 1 callout `> [!abstract]` + au moins 5 liens `[[...]]` pointant vers des notes d'autres pôles pour créer un maillage dense partout dans le graphe.

## Phase 3 Deliverables
All Phase 3 components successfully implemented within authorized directory.