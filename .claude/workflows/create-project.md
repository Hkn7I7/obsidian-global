export const meta = {
  name: 'create-project',
  description: 'Initialize a new project from requirements to structured setup',
  phases: [{ title: 'Analysis' }, { title: 'Plan' }, { title: 'Architecture' }, { title: 'Development' }, { title: 'Tests' }, { title: 'Documentation' }],
}

const DIMENSIONS = [
  { key: 'structure', prompt: 'Analyze requirements and define project structure following the standard layout: src/, tests/, docs/, scripts/, .env, requirements.txt, package.json, Makefile. Ensure modular rule design with rules/ subdirectories. Check for existing CLAUDE.md and skills.json compatibility.' },
  { key: 'skills', prompt: 'Identify needed skills from the 55+ available domains (development, frontend, backend, devops, data, trading, automation, mental_models, uiux). Tag with poles and complexity levels. Ensure no duplication with existing skills.' },
  { key: 'architecture', prompt: 'Design project architecture with type hints, Google style docstrings, 88-char line length (Black), imports ordered stdlib→third-party→local. Define API endpoints with Pydantic models (FastAPI) or React components (Next.js/React). Set up environment variables pattern.' },
  { key: 'development', prompt: 'Implement code following PEP 8 (Python), TypeScript strict mode (JS), functional components with hooks (React), Tailwind CSS (styling). Run ruff check --select=SEC, mypy, and ensure no eval()/exec(). Use parameterized SQL queries.' },
  { key: 'tests', prompt: 'Write unit tests (pytest) with 90%+ coverage for critical paths, 80%+ for standard, 50%+ for basic. Ensure test independence, determinism, and proper fixtures in conftest.py. Mark tests with @pytest.mark.unit, @pytest.mark.integration, @pytest.mark.slow as appropriate.' },
  { key: 'documentation', prompt: 'Generate README.md with 8 required sections (Project Overview, Quick Start, Prerequisites, Running, Available Scripts, Project Structure, Configuration, License). Create decision-log.md for architecture decisions. Follow Keep a Changelog format. Ensure all public functions have Google-style docstrings.' },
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