export const meta = {
  name: 'optimize-perf',
  description: 'Performance optimization: profile, analyze, and improve code efficiency',
  phases: [{ title: 'Profile' }, { title: 'Analyze' }, { title: 'Optimize' }, { title: 'Verify' }],
}

const DIMENSIONS = [
  { key: 'profile', prompt: 'Profile the code: run `python -m cProfile -s tottime script.py` or `line_profiler` for detailed analysis. Identify hotspends: O(n^2) patterns, inefficient loops, database N+1 queries, unnecessary string operations. Check memory usage with `tracemalloc`.' },
  { key: 'analyze', prompt: 'Analyze profile results: distinguish between time spent in I/O vs CPU, identify algorithmic inefficiencies vs implementation bottlenecks. Check for redundant computations, cache misses, and suboptimal data structures. Verify Python version and interpreter optimizations.' },
  { key: 'optimize', prompt: 'Apply optimizations: refactor O(n^2) to O(n log n) or O(n), add memoization/caching for repeated computations, optimize database queries (select only needed columns, add indexes), replace string concatenation with join(), use async/await for I/O-bound operations.' },
  { key: 'verify', prompt: 'Verify optimizations: rerun profiler to confirm hotspends reduced, run full test suite with `pytest --cov=src` to ensure no regressions, measure wall-clock improvement. Document before/after metrics.' },
]

async function phase(title) {
  const dimension = DIMENSIONS.find(d => d.key === title.toLowerCase().replace(/ /g, '') || d.key === title) || DIMENSIONS[0]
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