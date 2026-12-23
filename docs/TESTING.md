# Testing

> Technical reference for [EIBO · Employee Impact & Budget Optimizer](../README.md).

## Testing

```bash
# Full Python test suite
pytest tests/ -v

# By suite
pytest tests/unit/ -v                   # fast, no infrastructure
pytest tests/integration/ -v            # end-to-end pipeline flows
pytest tests/performance/ -v            # wall-clock benchmark thresholds
pytest tests/security/ -v              # RBAC boundaries, injection prevention

# With coverage
pytest tests/ --cov=. --cov-report=html

# Frontend type check + build
cd frontend && npm run build

# Frontend lint
cd frontend && npx tsc --noEmit
```

CI (`.github/workflows/ci.yml`) runs on every push to `master` and on every pull request:

| Job | What it checks |
|---|---|
| Lint | `ruff check .` |
| Tests | Full `pytest tests/` suite on Python 3.11 and 3.12, coverage floor 55% |
| Frontend | `npm ci`, `npm run type-check`, `npm run build` |
| Security | `bandit` (medium+), `pip-audit`, `npm audit` (high+) |
| Docker build | Builds backend and frontend images (no push), after lint/tests/frontend pass |

Dependabot (`.github/dependabot.yml`) opens weekly update PRs for pip and npm and monthly ones for GitHub Actions.

Performance thresholds (small org, 50 employees):

| Operation | Threshold |
|---|---|
| Demo data generation | ≤ 5 seconds |
| Network centrality metrics | ≤ 5 seconds |
| Impact scoring | ≤ 5 seconds |
| ILP solve (70% budget) | ≤ 10 seconds |
| Attrition prediction | ≤ 5 seconds |
| Pulse signal generation (90-day × 50 emp × 6 signals) | ≤ 3 seconds |
| API dashboard endpoint | ≤ 200ms |
| React build | ≤ 2 minutes |
