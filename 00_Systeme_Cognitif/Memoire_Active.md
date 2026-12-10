---
name: Memoire_Active
description: Mémoire active des connaissances générées par le cycle autonome
metadata:
  type: user
  date: "2026-12-10"
---

## Règles Système Déployées

### Installation Workstation IA
- OS: Windows 11 Pro v10.0.26300
- Node.js: v24.15.0.0
- Python: 3.14.4
- Git: 2.49.0.windows.1
- Docker: Desktop
- FFmpeg: 9.1-full_build
- Claude Code: npm package

### Architecture .claude/
- CLAUDE.md (règles absolues et documentation)
- skills.json (catalogage des skills - 55 skills, 9 domains)
- templates/ (templates projets et skills)
- workflows/ (5 pipelines: create-project, deploy, code-review, bug-fix, optimize-perf)
- README.md (architecture overview)

### Skills Déployées (9 catégories, 50+ skills)
- development: python_basic, fastapi_rest, react_components, nextjs_app, docker_basic, docker_advanced, git_basic, git_workflow, testing_basic, debugging_basic
- frontend: react_hooks, react_state, next_ssg, next_routing, tailwind_css, shadcn_ui, responsive_design, accessibility
- backend: api_design, auth_implementation, database_design, async_programming, error_handling, logging_monitoring
- devops: ci_cd_basic, docker_deployment, environment_mgmt, container_optimization, monitoring_basic
- data: data_analysis_pandas, data_visualization, stats_basic, time_series, ml_basics
- trading: xau_usd_analysis, sp500_analysis, liquidity_trading, carry_trade, risk_management
- automation: playwright_basic, script_automation, web_scraping, batch_processing, system_integration
- mental_models: first_principles, second_order, pareto_8020, antifragility, inversion
- uiux: design_system, typography, color_theory, component_library, user_research

### Workflow Standardisé
1. Analyse → 2. Plan → 3. Architecture → 4. Développement
5. Tests → 6. Corrections → 7. Optimisation → 8. Documentation

### Phase 3 Complete (2026-12-10)
- 5 professional workflows created in `.claude/workflows/`
- 9 specialized agents in `.claude/agents/`
- All skills verified and structured per golden rule template

### Règles Critiques
- INTERDICTION STRICTE hors `C:\Users\Admin\Documents\Obsidian Global`
- Règle d'or YAML + explication + callout abstract + 5+ liens [[...]]
- Mise à jour Memoire_Active + Regles_Apprises à chaque session importante