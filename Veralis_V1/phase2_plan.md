# Phase 2: Plan - Veralis V1 SaaS Project

## Project Plan with Task Breakdown

### Modular Structure Following CLAUDE.md Project Layout Standard

Based on the CLAUDE.md project structure standard, the Veralis V1 project will follow this layout:

```
Veralis_V1/
├─ .claude/           (this CLAUDE.md, rules/, skills/, workflows/, templates/)
│  ├─ CLAUDE.md
│  ├─ skills.json
│  ├─ rules/           (modular rule directories)
│  │  ├─ python/
│  │  ├─ typescript/
│  │  ├─ security/
│  │  ├─ git/
│  │  └─ testing/
│  ├─ skills/          (reusable Claude skills)
│  ├─ workflows/       (reusable pipeline definitions)
│  └─ templates/       (project scaffolding)
├─ src/                (source code)
├─ tests/              (test suite)
├─ docs/               (project documentation)
├─ scripts/            (project-specific scripts)
├─ .env                (environment variables — never commit)
├─ requirements.txt    (Python dependencies)
├─ package.json        (Node.js dependencies)
└─ Makefile            (common commands: make check, make test, make lint)
```

### Task Breakdown by Phase

| Phase | Key Tasks | Deliverables |
|-------|-----------|--------------|
| **1: Analysis** | - Define project type, purpose, target audience<br>- Audit existing .claude structure<br>- Identify compatible skills and workflows | phase1_analysis.md |
| **2: Plan** | - Create project plan with task breakdown<br>- Define modular structure<br>- Identify needed skills from 55+ available | phase2_plan.md, project plan |
| **3: Architecture** | - Design architecture with type hints/TS strict<br>- Set up FastAPI or Next.js/React<br>- Define API endpoints with Pydantic models<br>- Set up env vars pattern (no hardcoded credentials) | phase3_architecture.md |
| **4: Development** | - Implement core code following PEP 8/TS conventions<br>- Create main application structure<br>- Implement core functions with type hints and Google docstrings | phase4_development.md |
| **5: Tests** | - Write unit tests with pytest (≥80% coverage standard)<br>- Ensure test independence and determinism<br>- Use proper fixtures from conftest.py<br>- Mark tests appropriately | phase5_tests.md |
| **6: Documentation** | - Generate README.md with 8 required sections<br>- Create decision-log.md for architecture decisions<br>- Follow Keep a Changelog format<br>- Ensure all public functions have Google-style docstrings | phase6_documentation.md |

### Required Skills Identification

From the 55+ available skills in skills.json, the following will be needed for Veralis V1:

#### Core Skills (Required)
1. **fastapi_rest** (development) - REST API development with FastAPI
   - Tags: [fastapi, api, rest, python]
   - Pole: 02_Economie_et_Marches
   - Complexity: intermediate

2. **nextjs_app** (frontend) - Next.js application structure and routing
   - Tags: [next.js, routing, ssr, ssg]
   - Pole: 04_Tech_Science_et_Futur
   - Complexity: intermediate

3. **react_components** (frontend) - React component design and composition
   - Tags: [react, components, js]
   - Pole: 04_Tech_Science_et_Futur
   - Complexity: intermediate

4. **environment_mgmt** (devops) - Environment management: .env, secrets, configuration
   - Tags: [environment, .env, secrets, config]
   - Pole: 02_Economie_et_Marches
   - Complexity: beginner

5. **api_design** (backend) - REST API design principles, endpoints, request/response formats
   - Tags: [api design, rest, endpoints, json]
   - Pole: 02_Economie_et_Marches
   - Complexity: intermediate

6. **database_design** (backend) - Database design: schemas, relationships, migrations
   - Tags: [database, schema, migrations, sql]
   - Pole: 02_Economie_et_Marches
   - Complexity: intermediate

7. **testing_basic** (development) - Basic testing principles and pytest setup
   - Tags: [testing, pytest, basics]
   - Pole: 04_Tech_Science_et_Futur
   - Complexity: beginner

8. **data_visualization** (data) - Data visualization: charts, graphs, dashboards
   - Tags: [visualization, charts, matplotlib, plotly]
   - Pole: 02_Economie_et_Marches
   - Complexity: intermediate

#### Supporting Skills
- **shadcn_ui** (frontend) - shadcn/ui component library usage and customization
- **tailwind_css** (frontend) - Tailwind CSS utility-first styling approach
- **docker_deployment** (devops) - Docker deployment: multi-stage builds, production images
- **ci_cd_basic** (devops) - CI/CD basics: GitHub Actions, automated testing, deployment
- **first_principles** (mental_models) - First principles thinking: breaking down problems to fundamentals
- **second_order** (mental_models) - Second-order thinking: considering second-order effects
- **risk_management** (trading) - Risk management: position sizing, stop loss, risk/reward ratio

### Directory Structure Plan

Following the CLAUDE.md standard and the create-project workflow:

```
Veralis_V1/
├─ .claude/
│  ├─ CLAUDE.md                    (inherits from Obsidian Global or project-specific)
│  ├─ skills.json                    (project skills, merged with global)
│  ├─ rules/
│  │  ├─ python/                     (PEP 8, type hints, docstrings)
│  │  ├─ typescript/                 (TypeScript strict mode)
│  │  ├─ security/                   (security guidelines)
│  │  └─ git/                        (git workflow rules)
│  ├─ skills/                        (project-specific skills)
│  ├─ workflows/                     (project workflows)
│  └─ templates/                     (project scaffolding)
├─ src/
│  ├─ app/                           (FastAPI application)
│  │  ├─ main.py                     (entry point)
│  │  ├─ api/                        (API routes)
│  │  ├─ models/                     (Pydantic models)
│  │  ├─ core/                       (configuration, security)
│  │  └─ schemas/                    (API schemas)
│  ├─ core/                          (core business logic)
│  ├─ api/                           (REST API endpoints)
│  ├─ models/                        (SQLAlchemy or Pydantic models)
│  ├─ utils/                         (utility functions)
│  └─ templates/                     (HTML/email templates)
├─ tests/
│  ├─ __init__.py
│  ├─ conftest.py                    (shared fixtures)
│  ├─ unit/                         (unit tests — isolated, fast)
│  │   └─ test_{module}.py
│  ├─ integration/                    (integration tests — API, database)
│  │   └─ test_{feature}.py
│  └─ e2e/                          (end-to-end tests — full user flows)
├─ docs/
│  ├─ decision-log.md                (architecture decisions)
│  └─ decision-logic/               (design decisions)
├─ scripts/
│  ├─ start.sh                       (startup script)
│  ├─ check.sh                       (lint + format + type check)
│  └─ test.sh                        (run test suite)
├─ .env.example                      (never commit .env)
├─ requirements.txt                  (Python dependencies)
├─ package.json                      (Node.js dependencies)
└─ Makefile                          (common commands)
```

### Git Strategy for Veralis V1

Following the CLAUDE.md git rules:

- **Branch strategy**:
  - `main` - Production-ready code only (protected)
  - `development` - Integration branch for features (default PR target)
  - `feature/*` - New features (branch from development, PR back to development)
  - `hotfix/*` - Production fixes (branch from main, PR to main + development)
  - `release/*` - Release candidates (branch from development, PR to main)

- **Commit format**: `<type>: <short description> (<optional scope>)`
  - `feat: add user authentication system`
  - `fix: crash on invalid input validation`
  - `docs: update README with setup instructions`
  - `style: format code with ruff`
  - `refactor: simplify authentication loop`
  - `test: add unit tests for auth flow`
  - `chore: update dependencies`

- **PR process**:
  1. Create feature branch from `development`
  2. Implement and test
  3. Push and create PR against `development`
  4. Minimum 1 review required
  5. All checks must pass: ruff check, ruff format, mypy, pytest
  6. Address feedback — push new commits to same branch
  7. Squash merge or rebase into `development`
  8. After integration, create release branch to `main` for tagging

### Environment Variables Pattern

Following the CLAUDE.md security guidelines:

- **Never hardcode credentials** — All credentials must come from environment or secret manager
- **Use `settings.json` env vars for development** — Already configured with gateway token
- **Environment variable naming convention**: `UPPER_SNAKE_CASE`
- **.env file**: Never commit — included in .gitignore
- **Required env vars for Veralis V1**:
  - `ANTHROPIC_AUTH_TOKEN` — Gateway auth token (treating as sensitive)
  - `ANTHROPIC_BASE_URL` — Local gateway only: `http://127.0.0.1:31415`
  - `DATABASE_URL` — For any database connections
  - `SECRET_KEY` — For FastAPI/JWT signing
  - `ENVIRONMENT` — `development`, `staging`, or `production`

### Confirmed Skills Matrix

| Skill | Category | Complexity | Pole | Purpose in Veralis V1 |
|-------|----------|------------|------|----------------------|
| fastapi_rest | development | intermediate | 02_Economie_et_Marches | Core REST API |
| nextjs_app | frontend | intermediate | 04_Tech_Science_et_Futur | Frontend structure |
| react_components | frontend | intermediate | 04_Tech_Science_et_Futur | UI components |
| environment_mgmt | devops | beginner | 02_Economie_et_Marches | .env management |
| api_design | backend | intermediate | 02_Economie_et_Marches | API endpoint design |
| database_design | backend | intermediate | 02_Economie_et_Marches | Schema design |
| testing_basic | development | beginner | 04_Tech_Science_et_Futur | pytest setup |
| data_visualization | data | intermediate | 02_Economie_et_Marches | Charts/graphs |
| shadcn_ui | frontend | intermediate | 04_Tech_Science_et_Futur | UI components |
| tailwind_css | frontend | intermediate | 04_Tech_Science_et_Futur | Styling |
| docker_deployment | devops | intermediate | 04_Tech_Science_et_Futur | Container deployment |
| ci_cd_basic | devops | intermediate | 04_Tech_Science_et_Futur | CI/CD pipeline |
| first_principles | mental_models | beginner | 05_Modeles_Mentaux_et_Strategie | Problem decomposition |
| second_order | mental_models | intermediate | 05_Modeles_Mentaux_et_Strategie | Consequence analysis |
| risk_management | trading | intermediate | 02_Economie_et_Marches | Risk controls |

## Phase 2 Summary

**Project**: Veralis V1 SaaS  
**Structure**: Modular following CLAUDE.md standard (src/, tests/, docs/, scripts/)  
**Core Stack**: FastAPI (Python) + Next.js/React (TypeScript)  
**Skills Needed**: 14 skills identified from 55+ available  
**Git Strategy**: Full branch protection, PR workflow with checks  
**Env Vars**: UPPER_SNAKE_CASE, never hardcode, .env.example included  

**Key Decisions**:
1. **Backend**: FastAPI with Python type hints and Pydantic models
2. **Frontend**: Next.js 14 with App Router and React 18
3. **Styling**: Tailwind CSS + shadcn/ui components
4. **Database**: To be defined (SQLAlchemy ORM for parameterized queries)
5. **Deployment**: Docker with multi-stage builds

**Phase 2 complete: Plan finished. Moving to Phase 3: Architecture.**