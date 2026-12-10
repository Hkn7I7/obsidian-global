export const meta = {
  name: 'deploy',
  description: 'Deploy project to production with CI/CD pipeline',
  phases: [{ title: 'Build' }, { title: 'Test' }, { title: 'Staging' }, { title: 'Production' }],
}

const DIMENSIONS = [
  { key: 'build', prompt: 'Build the project: for Python/FastAPI run `poetry build` or `python -m build`, for Node/Next.js run `npm run build`, for Docker run `docker compose build`. Verify build artifacts exist and are valid. Run `ruff check --select=SEC` and `ruff format` to ensure code quality before deployment.' },
  { key: 'test', prompt: 'Run test suite: `pytest --cov=src --cov-report=term-missing --cov-fail-under=80` for Python projects. For Node, run `npm test -- --coverage`. Ensure 90%+ coverage for critical paths, 80%+ for standard. All tests must pass deterministically with no ordering dependence.' },
  { key: 'staging', prompt: 'Deploy to staging environment: `docker compose -f docker-compose.yml.staging up -d` or equivalent. Run smoke tests against staging endpoints. Verify health check endpoints respond 200. Check environment variables are correctly set (not hardcoded).' },
  { key: 'production', prompt: 'Deploy to production: `docker compose up -d` or `git checkout main && git merge --no-ff development && git tag -a "v<version>" -m "Release version" && git push origin v<version>`. Verify production health checks. Monitor logs for first 15 minutes. Ensure rollback plan is documented.' },
]

async function phase(title) {
  const dimension = DIMENSIONS.find(d => d.key === title.toLowerCase().replace(/ /g, '_') || d.key === title) || DIMENSIONS[0]
  const result = await agent(dimension.prompt, { label: `review:${dimension.key}`, phase: 'Review' })
  return { findings: result.findings || [], verdict: result.verdict || 'PLAUSIBLE' }
}

// Execute pipeline across dimensions
const results = await pipeline(
  DIMENSIONS,
  d => phase(d.key),
  review => parallel(review.findings.map(f => () =>
    agent(`Adversarially verify: ${f.title}`, { label: `verify:${f.file}`, phase: 'Verify', schema: { verdict: { type: 'string', enum: ['CONFIRMED', 'PLAUSIBLE'] } } })
      .then(v => ({ ...f, verdict: v.verdict }))
  ))
)

const confirmed = results.flat().filter(Boolean).filter(f => f.verdict?.isReal)
return { confirmed }