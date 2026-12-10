# Changelog

## [Unreleased]
### Added
- Initial project structure for Veralis V1 SaaS platform
- FastAPI backend with Python type hints and Pydantic models
- Next.js/React frontend with TypeScript strict mode
- User authentication and authorization (JWT-based)
- Analysis request submission and status tracking
- Database design with SQLAlchemy ORM
- Unit tests with pytest (90%+ coverage for critical paths)
- Integration tests for API endpoints
- End-to-end tests for user journeys
- README.md with 8 required sections
- decision-log.md for architecture decisions
- Keep a Changelog format

### Changed
- Project structure to follow CLAUDE.md modular rule design
- Environment variable pattern (UPPER_SNAKE_CASE, no hardcoded credentials)
- Security guidelines (no eval/exec, parameterized SQL, env vars)

### Deprecated
- None (initial release)

### Fixed
- None (initial release)