# Environment Management Skill

## Description
Environment management: .env, secrets, configuration, and best practices for managing settings across environments.

## When to Use
- Setting up new project environments
- Managing configuration across dev/staging/prod
- Handling secrets and sensitive data

## Key Concepts
- .env files and loading strategies
- Environment variable naming conventions (UPPER_SNAKE_CASE)
- Secret management (Vault, AWS Secrets Manager, etc.)
- Configuration files (yaml, json, toml)
- Environment-specific settings
- Secure secret handling
- .gitignore for .env files
- Runtime environment detection

## Tags
environment, .env, secrets, config

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```bash
# .env file example
DB_HOST=localhost
DB_PORT=5432
DB_NAME=myapp
DB_USER=admin
API_KEY=sk-abc123

# Load in Python
from dotenv import load_dotenv
load_dotenv()

import os
db_host = os.getenv("DB_HOST")
```