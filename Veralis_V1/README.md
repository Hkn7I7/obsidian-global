# Veralis V1 - SaaS Platform for Strategic Analysis

## 1. Project Overview

Veralis V1 is a Software as a Service (SaaS) platform designed for strategic analysis and trend tracking across geopolitical, economic, and psychological domains. The platform enables analysts, researchers, and decision-makers to submit analysis requests for financial symbols, technical indicators, fundamental data, and sentiment analysis, with results stored and retrievable via a RESTful API.

### Primary Purpose
- Provide a centralized platform for strategic analysis across multiple domains
- Enable automated technical, fundamental, and sentiment analysis of financial and market symbols
- Offer trend visualization and summary dashboards
- Support decision-making with data-driven insights

### Problem Solved
Analysts and researchers currently face fragmented tools for different types of analysis. Veralis V1 consolidates technical, fundamental, and sentiment analysis into a single platform with consistent APIs, data models, and reporting.

### Target Audience
- Geopolitical and economic researchers
- Investment analysts and portfolio managers
- Strategic planners in corporations and government
- Financial professionals tracking market trends
- Academics and students in finance, economics, and political science

## 2. Quick Start

### Development Mode
```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your credentials

# 3. Start the development server
./scripts/start.sh
# or: uvicorn app.main:app --reload

# 4. Access the API
# API: http://localhost:8000
# Documentation: http://localhost:8000/api/docs
```

### Production Mode
```bash
# 1. Build and start with Docker
docker compose up -d

# 2. Access the API
# API: http://localhost:8000
# Documentation: http://localhost:8000/api/docs
```

## 3. Prerequisites

### Language Versions
- **Python**: 3.12+ (with `pip` and `venv`)
- **Node.js**: 18+ (for frontend)
- **Docker**: 20.10+ (for containerized deployment)

### Dependencies
- **Python**: 
  - FastAPI
  - Uvicorn
  - SQLAlchemy
  - Pydantic
  - bcrypt
  - PyJWT
  - Ruff (linting/formatting)
  - MyPy (type checking)
  - Pytest (testing)
- **Node.js**:
  - Next.js 14
  - React 18
  - Tailwind CSS
  - shadcn/ui components

### Accounts/Keys
- Anthropic API token (stored in environment variables, never committed)
- PostgreSQL database (local or remote)

## 4. Running

### Development Mode
```bash
# Start the FastAPI development server with auto-reload
uvicorn app.main:app --reload

# Or use the startup script
./scripts/start.sh

# The server will be available at http://localhost:8000
```

### Production Mode
```bash
# Using Docker Compose
docker compose up -d

# Or build and run manually
docker build -t veralis-v1 .
docker run -p 8000:8000 -d veralis-v1
```

### Available API Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check endpoint |
| `/` | GET | API root with version info |
| `/v1/users/` | POST | Create a new user |
| `/v1/users/me` | GET | Get current user profile |
| `/v1/analysis/` | POST | Submit an analysis request |
| `/v1/analysis/{id}` | GET | Get analysis status by ID |

## 5. Available Scripts

| Script | Description |
|--------|-------------|
| `make check` | Run all quality checks (lint + format + type check) |
| `make test` | Run the full test suite with coverage |
| `make lint` | Run ruff linter |
| `make format` | Format code with ruff/black |
| `make type-check` | Run MyPy strict type checking |
| `make docs` | Generate documentation |
| `make up` | Start with Docker Compose |
| `make down` | Stop Docker Compose |

### Script Details

**`make check`**: Executes `ruff check`, `ruff format`, and `mypy` in sequence. Fails if any checks fail.

**`make test`**: Runs `pytest` with coverage reporting. Fails if coverage drops below 80% for standard paths.

**`make lint`**: Runs `ruff check --select=E,W,I` to check for errors, warnings, and import issues.

**`make format`**: Runs `ruff format` to format all Python code to Black standards (88-char line length).

**`make type-check`**: Runs `mypy src/ --strict` for comprehensive type checking.

**`make docs`**: Generates documentation including README and decision log.

**`make up`**: Starts Docker Compose services (development environment).

**`make down`**: Stops and removes Docker Compose services.

## 6. Project Structure

```
Veralis_V1/
├─ .claude/                   (CLAUDE.md, skills.json, rules/, workflows/, templates/)
│  ├─ CLAUDE.md
│  ├─ skills.json
│  ├─ rules/
│  │  ├─ python/
│  │  ├─ typescript/
│  │  ├─ security/
│  │  └─ git/
│  ├─ skills/                 (reusable Claude skills)
│  ├─ workflows/              (pipeline definitions)
│  └─ templates/              (project scaffolding)
├─ src/                       (source code)
│  ├─ app/                    (FastAPI application)
│  │  ├─ main.py              (entry point)
│  │  ├─ core/                (core configuration)
│  │  │  ├─ config.py         (environment settings)
│  │  │  ├─ database.py       (SQLAlchemy setup)
│  │  │  └─ security.py      (auth, password hashing)
│  │  ├─ api/                 (REST API routes)
│  │  │  ├─ v1/               (versioned API)
│  │  │  │  ├─ routes/        (route registrations)
│  │  │  │  ├─ schemas/       (Pydantic models)
│  │  │  │  │  ├─ user.py
│  │  │  │  │  ├─ analysis.py
│  │  │  │  │  └─ trend.py
│  │  │  │  └─ endpoints/     (route handlers)
│  │  │  │     ├─ health.py
│  │  │  │     └─ users.py
│  │  │  └─ __init__.py
│  │  ├─ models/              (SQLAlchemy ORM models)
│  │  │  ├─ user.py
│  │  │  └─ base.py
│  │  └─ utils/               (utility functions)
│  │     └─ calculations.py
│  └─ __init__.py
├─ tests/                     (test suite)
│  ├─ __init__.py
│  ├─ conftest.py             (shared fixtures)
│  ├─ unit/                   (unit tests — isolated, fast)
│  │  ├─ test_calculations.py
│  │  └─ test_user_management.py
│  ├─ integration/             (integration tests — API, database)
│  │  ├─ test_api_endpoints.py
│  │  └─ test_database.py
│  └─ e2e/                    (end-to-end tests — full user flows)
│     └─ test_user_journey.py
├─ docs/                      (project documentation)
│  ├─ decision-log.md         (architecture decisions)
│  └─ decision-logic/        (design decisions)
├─ scripts/                   (project-specific scripts)
│  ├─ start.sh                (startup script)
│  ├─ check.sh                (lint + format + type check)
│  └─ Makefile                (common commands)
├─ .env.example               (environment variables — never commit .env)
├─ requirements.txt           (Python dependencies)
├─ package.json               (Node.js dependencies)
└─ Makefile                   (common commands: make check, make test, make lint)
```

## 7. Configuration

### Environment Variables

All configuration comes from environment variables per CLAUDE.md security guidelines. Never hardcode credentials.

#### Required `.env.example` Variables

```env
# Application
ENVIRONMENT=development
LOG_LEVEL=INFO
DEBUG=false

# Security
SECRET_KEY=your-32-plus-character-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# CORS
CORS_ORIGINS=http://localhost:3000
ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DATABASE_URL=postgresql://localhost/veralis_v1

# Authentication
ANTHROPIC_AUTH_TOKEN=your-anthroptic-auth-token
ANTHROPIC_BASE_URL=http://127.0.0.1:31415

# Feature Flags
ENABLE_ANALYSIS=true
ENABLE_TRENDS=true
```

#### Environment Variable Naming Convention
- **UPPER_SNAKE_CASE**: All environment variables use uppercase with underscores
- **No hardcoded values**: Never commit `.env` files or hardcode credentials
- **Development**: Use `.env` file (included in `.gitignore`)
- **Production**: Use secret manager or deployment platform variables

#### Configuration Files

**`requirements.txt`**: Python dependencies with pinned versions
**`package.json`**: Node.js dependencies with versions
**`tsconfig.json`**: TypeScript strict mode configuration
**`.clause/settings.json`**: Harness configuration (env vars, permissions, hooks)

### Example .env File (created from .env.example)
```bash
cp .env.example .env
# Edit values as needed
```

## 8. License

MIT License

Copyright (c) 2026 Veralis V1

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Co-Authored-By: Claude Code <noreply@anthropic.com>