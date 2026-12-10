export const meta = {
  name: 'code-review',
  description: 'Review code changes for correctness, security, and convention compliance',
  phases: [{ title: 'Review' }, { title: 'Verify' }],
}

const DIMENSIONS = [
  { key: 'bugs', prompt: 'Review code changes for bugs and correctness issues. Look for: unhandled edge cases, type mismatches, logic errors, infinite loops, off-by-one errors. Verify all public functions have type hints and Google style docstrings. Check for eval()/exec() usage, SQL injection vulnerabilities, and hardcoded credentials.' },
  { key: 'perf', prompt: 'Review code for performance improvements. Look for: O(n^2) patterns that could be optimized, inefficient database queries (N+1 problem), unnecessary string concatenation, missing caching opportunities. Check that functions are under 50 lines ideally. Verify async/await is used properly for I/O-bound operations.' },
  { key: 'style', prompt: 'Review code style and conventions. Check: ruff check --select=E, F, I errors, ruff format compliance, mypy type errors (Python) or npx tsc errors (TypeScript). Verify imports are ordered stdlib→third-party→local. Check 88-char line length compliance (Black). Ensure no bare except clauses.' },
]

async function phase(title) {
  const dimension = DIMENSIONS.find(d => d.key === title.toLowerCase().replace(/ /g, '') || d.key === title) || DIMENSIONS[0]
  const result = await agent(dimension.prompt, { label: `review:${dimension.key}`, phase: 'Review' })
  return { findings: result.findings || [], verdict: result.verdict || 'PLAUSIBLE' }
}

// Execute pipeline across dimensions - bugs verify first, then perf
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