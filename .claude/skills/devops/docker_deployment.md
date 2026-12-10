# Docker Deployment Skill

## Description
Docker deployment: multi-stage builds, production images, and deployment best practices.

## When to Use
- Containerizing applications for deployment
- Building production-ready Docker images
- Optimizing image size and build efficiency

## Key Concepts
- Dockerfile fundamentals
- Multi-stage builds for smaller images
- Base image selection (alpine, python, node)
- .dockerignore for excluding files
- Layer caching strategies
- ENTRYPOINT vs CMD
- Environment variables in Docker
- Health checks
- Port exposure
- Registry push and pull

## Tags
docker, deployment, multi-stage, production

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```dockerfile
# Multi-stage build
FROM python:3.11-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --user -r requirements.txt

FROM python:3.11-slim AS final
WORKDIR /app
COPY --from=builder /root/.local /root/.local
COPY . .

ENV PATH=/root/.local/bin:$PATH
CMD ["python", "app.py"]

# Health check
HEALTHCHECK --interval=30s --timeout=3s \
  CMD curl -f http://localhost:8000/health || exit 1
```