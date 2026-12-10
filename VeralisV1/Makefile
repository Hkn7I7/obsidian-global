# Veralis V1 - Makefile
.PHONY: all check test lint format dev start clean

all: check test

check: ## Lint + format + type check
	ruff check .
	ruff format .

test: ## Run test suite
	pytest --cov=src --cov-report=term-missing --cov-fail-under=80

lint: ## Run linter
	ruff check .

format: ## Format code
	ruff format .

dev: ## Start development mode
	uvicorn app.main:app --reload

start: ## Start production mode
	docker compose up -d

clean: ## Clean up
	rm -rf __pycache__
	rm -rf .pytest_cache