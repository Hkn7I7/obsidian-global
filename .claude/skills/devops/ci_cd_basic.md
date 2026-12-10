# CI/CD Basic Skill

## Description
CI/CD basics: GitHub Actions, automated testing, deployment pipelines, and continuous integration.

## When to Use
- Setting up automated CI/CD pipelines
- Running tests on every commit
- Deploying applications automatically

## Key Concepts
- GitHub Actions workflows
- Trigger events (push, pull request)
- Job and step structure
- Caching dependencies
- Artifact upload
- Deployment to various environments
- Environment-specific configurations
- Badge integration

## Tags
ci cd, github actions, automation, deployment

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: "3.11"
      - name: Install dependencies
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt
      - name: Run tests
        run: pytest
      - name: Upload coverage
        uses: actions/upload-artifact@v3
        with:
          name: coverage-report
          path: htmlcov/
```