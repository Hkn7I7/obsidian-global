export const meta = {
  name: 'bug-fix',
  description: 'Systematic bug fixing: identify, analyze, and resolve code defects',
  phases: [{ title: 'Identify' }, { title: 'Analyze' }, { title: 'Fix' }, { title: 'Verify' }],
}

const DIMENSIONS = [
  { key: 'identify', prompt: 'Identify the bug: review recent changes, error logs, and test failures. Locate the exact code causing the issue. Check git diff for recent modifications. Reproduce the bug with a minimal test case.' },
  { key: 'analyze', prompt: 'Analyze the root cause: trace execution flow, check type mismatches, verify edge case handling. Confirm the bug is not pre-existing by checking git blame and related issues. Document the failure scenario.' },
  { key: 'fix', prompt: 'Implement the fix: apply the minimal change needed to resolve the bug. Preserve existing code structure where possible. Add proper error handling and edge case protection. Ensure type hints and Google style docstrings are maintained.' },
  { key: 'verify', prompt: 'Verify the fix: run the reproduction test case to confirm the bug is resolved. Run related existing tests to ensure no regressions. Check with `pytest --cov=src` and verify 100% pass rate on bug-related tests.' },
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