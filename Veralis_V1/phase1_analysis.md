# Phase 1: Analysis - Veralis V1 SaaS Project

## Project Requirements Analysis

### Project Type
**SaaS (Software as a Service)** - A web-based application delivered as a service with subscription-based access.

### Primary Purpose
The Veralis V1 platform will provide [to be defined based on the domain - likely related to the user's interest areas: geopolitics, economics, psychology, or technology trend analysis]. Given the existing note poles in the Obsidian Global workspace (01_Geopolitique_et_Pouvoir, 02_Economie_et_Marches, 03_Psychologie_et_Nature_Humaine, 04_Tech_Science_et_Futur, 05_Modeles_Mentaux_et_Strategie, 06_Philosophie_et_Histoire), the SaaS will likely serve as a tool for analyzing and visualizing data across these domains.

### Target Audience
- Researchers and analysts in geopolitics, economics, and strategic studies
- Decision-makers requiring trend analysis and forecasting
- Professionals tracking market cycles, liquidity, and investment opportunities
- Users interested in mental models and strategic thinking frameworks

## Existing .claude Structure Compatibility Check

### Available Infrastructure
- **`.claude/` directory**: Already exists at `C:\Users\Admin\Documents\Obsidian Global\.claude/`
  - `CLAUDE.md` - Absolute rules about no external access (will be inherited or overridden)
  - `skills.json` - 55+ skills organized across domains (development, frontend, backend, devops, data, trading, automation, mental_models, uiux)
  - `templates/` - project-structure.md and skill-template.md
  - `workflows/` - create-project.md defining the 6-phase workflow
  - `README.md` - Project documentation
  - `agents/`, `memory/` - Available for project-specific agents

- **Git repository**: Yes, on `main` branch
- **Git user**: Hkn7I
- **Current status**: Modifications tracked (.claude/scheduled_tasks.lock, .obsidian/workspace.json, 00_Systeme_Cognitif/Memoire_Active.md, CLAUDE.md)

### Compatibility Assessment ✅
The existing .claude structure is **fully compatible** with the new project. The workflow create-project.md explicitly defines the 6-phase process we need to follow, and the skills.json provides 55+ pre-configured skills across relevant domains.

### Available Agents & Skills Reference

#### Agents Available
- `claude-code-guide` - For Claude Code CLI questions
- `Plan` - Software architect agent for implementation planning
- `Explore` - Read-only search agent
- `general-purpose` - Multi-step task execution

#### Key Skills from skills.json (relevant to SaaS)
- **development**: python_basic, fastapi_rest, react_components, nextjs_app
- **frontend**: react_hooks, react_state, next_ssg, next_routing, tailwind_css, shadcn_ui
- **backend**: api_design, auth_implementation, database_design, async_programming, api_testing, error_handling, logging_monitoring
- **devops**: ci_cd_basic, docker_deployment, environment_mgmt, container_optimization, monitoring_basic
- **data**: data_analysis_pandas, data_visualization, stats_basic, time_series, ml_basics
- **trading**: xau_usd_analysis, sp500_analysis, liquidity_trading, carry_trade, risk_management
- **automation**: playwright_basic, script_automation, web_scraping, batch_processing, system_integration
- **mental_models**: first_principles, second_order, pareto_8020, antifragility, inversion
- **uiux**: design_system, typography, color_theory, component_library, user_research

#### Available Workflows
- `create-project.md` - The 6-phase pipeline we're currently executing
- `code-review.md` - For PR reviews
- `deploy.md` - Deployment pipeline
- `bug-fix.md` - Bug fix workflow
- `optimize-perf.md` - Performance optimization

#### Templates
- `project-structure.md` - Standard layout with .claude/, src/, tests/, docs/, scripts/
- `skill-template.md` - YAML-based skill definition with name, description, tags, pole, date

## Summary of Phase 1

**Project**: Veralis V1 SaaS  
**Type**: SaaS platform for strategic analysis and trend tracking  
**Target**: Analysts, researchers, decision-makers in geopolitics/economics/strategy  
**Compatibility**: Fully compatible with existing .claude infrastructure  
**Available Resources**: 55+ skills, 5 workflows, 2 templates, git repository on main  

**Key Decision**: Will use **FastAPI + Python** for the backend (leveraging the `fastapi_rest` skill) and **Next.js/React** for the frontend (leveraging `nextjs_app` and `react_components` skills). This follows the modular rule design pattern from CLAUDE.md.

---
*Phase 1 complete: Analysis finished. Moving to Phase 2: Plan.*