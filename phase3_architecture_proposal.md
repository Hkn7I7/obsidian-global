# Phase 3 - Architecture Proposal

## Current Issues Identified

### 1. Skills: 12 → 50 Specialized
Current skills are too broad. Need concrete, actionable skills that can be directly invoked.

### 2. Architecture: Need Modularity
Current .claude/ is flat. Need modular structure with clear separation of concerns.

### 3. Templates: Golden Rule Compliance
All notes must follow: YAML (`tags`, `pole`, `date`) + 1 explanation + `> [!abstract]` + 5+ `[[...]]` links.

### 4. CLAUDE.md: Redundancies & Clarity
Current CLAUDE.md has good content but can be improved for evolution and clarity.

### 5. Workflows: Standardized 8-step
Already good structure but needs to be more professional and documentable.

---

## Proposed Architecture

### .claude/ Directory (Modular)

```
.claude/
├─ CLAUDE.md                  # Core rules + evolution guidelines
├─ skills.json                # 50 specialized skills (categorized)
├─ templates/                 # Reusable templates
│  ├─ note-template.md        # Note golden rule template
│  ├─ project-template.md     # Project structure template
│  └─ skill-template.md       # Skill documentation template
├─ agents/                    # Specialized agents definitions
│  ├─ development/
│  ├─ frontend/
│  ├─ backend/
│  ├─ devops/
│  └─ ...
├─ workflows/                 # Professional workflows
│  ├─ pipeline.yml           # Analysis→Plan→Arch→Dev→Tests→Corr→Optim→Doc
│  └─...
├─ memory/                    # Persistent memory
│  ├─ Memoire_Active.md
│  └─ Regles_Apprises.md
└─ skills/                    # Individual skill definitions
   ├─ python/
   │  ├─ fastapi.md
   │  └─...
   ├─ react/
   └─...
```

### 50 Skills Structure (Grouped by Domain)

#### Development (10 skills)
1. python_basic - Python fundamentals
2. fastapi_rest - FastAPI REST APIs
3. react_components - React component design
4. nextjs_app - Next.js application structure
5. docker_basic - Docker basics
6. docker_advanced - Docker advanced (compose, volumes)
7. git_basic - Git basics
8. git_workflow - Git workflow (feature branch, PR)
9. testing_basic - Basic testing
10. debugging_basic - Debugging techniques

#### Frontend (8 skills)
1. react_hooks - React hooks
2. react_state - React state management
3. next_ssg - Next.js SSG/SSR
4. next_routing - Next.js routing
5. tailwind_css - Tailwind CSS
6. shadcn_ui - shadcn/ui components
7. responsive_design - Responsive design
8. accessibility - Web accessibility

#### Backend (7 skills)
1. api_design - API design principles
2. auth_implementation - Authentication implementation
3. database_design - Database design
4. async_programming - Async programming
5. api_testing - API testing
6. error_handling - Error handling
7. logging_monitoring - Logging and monitoring

#### DevOps (5 skills)
1. ci_cd_basic - CI/CD basics
2. docker_deployment - Docker deployment
3. environment_mgmt - Environment management
4. container_optimization - Container optimization
5. monitoring_basic - Basic monitoring

#### Data & Analytics (5 skills)
1. data_analysis_pandas - Pandas data analysis
2. data_visualization - Data visualization
3. stats_basic - Basic statistics
4. time_series - Time series analysis
5. ml_basics - Machine learning basics

#### Trading & Finance (5 skills)
1. xau_usd_analysis - XAU/USD analysis
2. sp500_analysis - S&P 500 analysis
3. liquidity_trading - Liquidity trading
4. carry_trade - Carry trade
5. risk_management - Risk management

#### Automation & Tools (5 skills)
1. playwright_basic - Playwright basics
2. script_automation - Script automation
3. web_scraping - Web scraping
4. batch_processing - Batch processing
5. system_integration - System integration

#### Mental Models (5 skills)
1. first_principles - First principles thinking
2. second_order - Second-order thinking
3. pareto_8020 - Pareto principle
4. antifragility - Antifragility concepts
5. inversion - Mental inversion

#### UI/UX (5 skills)
1. design_system - Design system creation
2. typography - Typography principles
3. color_theory - Color theory
4. component_library - Component library design
5. user_research - User research methods

---

### Workflows (8-Step Standardized)

```
WORKFLOW: Analysis → Plan → Architecture → Development → Tests → Corrections → Optimization → Documentation
```

Each step has defined inputs, outputs, and success criteria.

### Templates (Golden Rule Compliant)

#### Note Template
```markdown
---
name: <slug>
description: <one-line explanation>
tags: [<tag1>, <tag2>, ...]
pole: <pole-category>
date: YYYY-MM-DD
---

> [!abstract]
> <Chirurgical explanation of the concept, principle, or finding>

##### Liens vers d'autres pôles
- [[01_Geopolitique_et_Pouvoir/...]]
- [[02_Economie_et_Marches/...]]
- [[03_Psychologie_et_Nature_Humaine/...]]
- [[04_Tech_Science_et_Futur/...]]
- [[05_Modeles_Mentaux_et_Strategie/...]]
- [[06_Philosophie_et_Histoire/...]]
```

#### Project Template
Standardized project structure with .claude/ integration.

---

### CLAUDE.md Improvements

#### Core Rules (Consolidated)
- Absolute prohibition outside C:\Users\Admin\Documents\Obsidian Global
- Evolution guidelines for the architecture
- Skill invocation standards
- Workflow enforcement

#### Pole Documentation
- Clear descriptions of each pole
- Cross-reference guidelines
- Evolution tracking

#### Auto-Learning Protocol
- Memoire_Active.md update procedure
- Regles_Apprises.md maintenance
- Cross-session learning preservation