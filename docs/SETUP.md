# Setup and installation

> Technical reference for [EIBO · Employee Impact & Budget Optimizer](../README.md).

## Setup & Installation

### Prerequisites

- Docker ≥ 24.0 and Docker Compose ≥ 2.20 (for containerized deployment)
- Or: Python 3.11+ and Node.js 20+ (for local development)

### Option A — Docker (Recommended)

#### 1. Clone

```bash
git clone https://github.com/OctavioPB/Employee_Impact_Budget_Optimizer.git
cd Employee_Impact_Budget_Optimizer
```

#### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` — required variables:

```bash
POSTGRES_USER=eibo_user
POSTGRES_PASSWORD=<strong-password>
POSTGRES_DB=eibo_db
SECRET_KEY=<64-character-random-hex>
DEMO_MODE_ENABLED=true
LOG_LEVEL=INFO
```

Generate a `SECRET_KEY`:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

#### 3. Start the Full Stack

```bash
docker-compose up -d
```

This starts four services:

| Service | URL | Description |
|---|---|---|
| **frontend** | http://localhost:3000 | React SPA (nginx) |
| **backend** | http://localhost:8000 | FastAPI REST API |
| **postgres** | localhost:5432 | PostgreSQL database |
| **pgadmin** | http://localhost:5050 | DB admin UI (dev profile only) |

First run takes ~2–3 minutes to build images. The app starts in demo mode with pre-loaded synthetic data — no further configuration needed.

#### 4. Seed Demo Data (Optional)

The API generates demo data in-memory on first request — **seeding is not required** to use the app. It only populates the PostgreSQL database for persistence across restarts.

```bash
# Requires the stack to be running first (docker-compose up -d)
docker-compose exec backend python demo_data/seed_demo.py --scenario all --size medium

# Alternatively, run it locally (requires PostgreSQL on localhost:5432 and a .env file)
python demo_data/seed_demo.py --scenario all --size medium
```

---

### Option B — Local Development (Hot Reload)

Best for active development — runs the frontend and backend separately with live reload.

#### 1. Python Backend

```bash
# Create and activate virtual environment
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Start FastAPI with hot reload
uvicorn backend.main:app --reload --port 8000
```

API is now available at http://localhost:8000. Interactive docs at http://localhost:8000/docs.

#### 2. React Frontend

```bash
cd frontend

# Install npm dependencies (first time only)
npm install

# Start Vite dev server with HMR
npm run dev
```

Frontend is now available at http://localhost:5173. The Vite dev server automatically proxies `/api/*` requests to `localhost:8000`.

#### 3. Verify

```bash
curl http://localhost:8000/api/health
# {"status": "ok", "service": "eibo-api"}

curl "http://localhost:8000/api/dashboard?scenario=A&size=small&demo=true" | python -m json.tool | head -20
```

---

### Option D — MCP Server for Claude Desktop / Claude Code

No running services needed. Install the Python requirements, then follow [MCP Server for LLM Clients](API.md#mcp-server-for-llm-clients).

### Option C — Production Deployment

```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## Key Commands

```bash
# ── Docker ────────────────────────────────────────────────────────────────

# Start all services (frontend :3000, backend :8000, postgres :5432)
docker-compose up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Production deployment
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# ── Local Development ─────────────────────────────────────────────────────

# Python backend (hot reload)
uvicorn backend.main:app --reload --port 8000

# React frontend (HMR)
cd frontend && npm run dev

# ── Data & Models ─────────────────────────────────────────────────────────

# Seed demo database into PostgreSQL (optional — API generates data in-memory without this)
python demo_data/seed_demo.py --scenario all --size medium

# Run data pipeline
python workflows/data_pipeline_flow.py --input data/payroll.csv

# Retrain models
python workflows/model_retraining_flow.py --force

# ── API ───────────────────────────────────────────────────────────────────

# Health check
curl http://localhost:8000/api/health

# Dashboard data (Scenario A, small org, demo mode)
curl "http://localhost:8000/api/dashboard?scenario=A&size=small&demo=true"

# Get sandbox API key
curl http://localhost:8000/api/v1/api-keys/sandbox

# Call the public v1 API
curl -H "Authorization: Bearer eibo_demo_sandbox0000000000000000" \
     "http://localhost:8000/api/v1/dashboard?scenario=A&size=small"

# Run simulation
curl -X POST http://localhost:8000/api/simulate \
  -H "Content-Type: application/json" \
  -d '{"scenario":"A","size":"small","budget_pct":80,"force_retain":[],"exclude":[],"leadership_constraint":true,"skills_constraint":true}'

# Interactive API docs
open http://localhost:8000/docs

# ── Testing ───────────────────────────────────────────────────────────────

# Full test suite
pytest tests/ -v

# Frontend type check
cd frontend && npx tsc --noEmit

# Frontend production build
cd frontend && npm run build
```
