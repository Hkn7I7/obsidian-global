# Veralis V1

## Project Overview
Veralis V1 is a SaaS platform designed for financial data analysis and trading automation. The platform provides users with tools for market analysis, trade execution, and risk management through a modern web interface.

## Quick Start
```bash
# Clone the repository
git clone <repository-url>
cd VeralisV1

# Install dependencies
make install

# Start development mode
make dev

# Access the application at http://localhost:8000
```

## Prerequisites
- Python 3.12+
- Node.js 18+ (if using React frontend)
- Docker (optional, for containerized deployment)
- ANTHROPIC_AUTH_TOKEN (stored in settings.json, not committed)

## Running
### Development Mode
```bash
make dev
# or
uvicorn app.main:app --reload
```

### Production Mode
```bash
make start
# or
docker compose up -d
```

## Available Scripts
| Script | Description |
|--------|-------------|
| `make check` | Lint + format + type check |
| `make test` | Run test suite |
| `make lint` | Run linter (ruff check) |
| `make format` | Format code (ruff format) |
| `make docs` | Generate documentation |

## Project Structure
```
src/
  ├─ app/              (main application entry point)
  ├─ core/             (core logic, configuration)
  ├─ models/           (Pydantic models for API validation)
  └─ utils/            (utility functions)
tests/
  ├─ __init__.py
  ├─ conftest.py       (shared fixtures)
  ├─ unit/             (unit tests — isolated, fast)
  └─ integration/      (integration tests — API, database)
docs/
  ├─ decision-log.md   (architecture decisions)
  └─ changelog.md      (keep a changelog format)
.env.example          (never commit .env)
requirements.txt      (Python dependencies)
package.json          (Node.js dependencies, if frontend)
Makefile              (common commands)
```

## Configuration
- Environment variables are configured via .env.example and loaded from settings.json
- Never commit .env files or credential files
- All secrets come from environment or secret manager

## License
MIT