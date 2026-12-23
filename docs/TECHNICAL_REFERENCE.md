# Technical reference

> Technical reference for [EIBO · Employee Impact & Budget Optimizer](../README.md).

## Technical Architecture

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  PRESENTATION LAYER (React 18 + TypeScript + Vite)                           │
│                                                                              │
│  Dashboard · Simulation · Drill-Down · Predictive · Forecast · Strategic     │
│  Compensation · Knowledge · Mobility · Fairness · Decision Room              │
│  Resilience · L&D · Narrative · OHI · Pulse · Notifications · Admin         │
├──────────────────────────────────────────────────────────────────────────────┤
│  API LAYER (FastAPI + Pydantic v2)                                           │
│                                                                              │
│  Internal API: /api/dashboard · /api/simulate · /api/predictive/attrition   │
│    /api/forecast · /api/compensation · /api/knowledge · /api/mobility        │
│    /api/fairness · /api/decision-room · /api/resilience · /api/ld            │
│    /api/narrative · /api/ohi · /api/pulse · /api/notifications               │
│                                                                              │
│  Public API v1: /api/v1/dashboard · /api/v1/impact · /api/v1/attrition      │
│    /api/v1/ohi · /api/v1/forecast · (Bearer token + rate limiting)           │
│                                                                              │
│  Infra: /api/v1/api-keys · /api/v1/webhooks · /api/health                   │
├──────────────────────────────────────────────────────────────────────────────┤
│  ANALYTICS & DECISION LAYER                                                  │
│                                                                              │
│  Impact Scorer        (scikit-learn + SHAP)                                  │
│  Network Analysis     (NetworkX · Louvain)                                   │
│  ILP Optimizer        (PuLP · CBC solver)                                    │
│  Attrition Predictor  (Random Forest · SMOTE · calibration)                 │
│  Forecasting          (Prophet · Monte Carlo · NumPy)                        │
│  Strategic Planner    (skills gap · adjacency · transition)                  │
│  Compensation Engine  (OLS pay equity · comp-ratio · retention ROI)          │
│  Knowledge Graph      (SKH detection · transfer roadmap)                     │
│  Talent Mobility      (skill proximity · stagnation · succession)            │
│  Fairness Auditor     (EEOC 4/5ths · chi-square · counterfactual)           │
│  Decision Room        (session lifecycle · conflict resolution · sign-off)   │
│  Resilience Engine    (cascade simulation · intervention ROI)                │
│  L&D Optimizer        (ILP allocation · Pareto sweep · gap analysis)         │
│  Narrative Engine     (Ollama LLM · deterministic fallback · zero-PII)       │
│  OHI Engine           (6-dimension · benchmarks · decision delta preview)    │
│  Pulse Monitor        (IsolationForest · CUSUM · 6-signal · 90-day series)  │
├──────────────────────────────────────────────────────────────────────────────┤
│  DATA LAYER (Medallion Architecture)                                         │
│  Bronze (raw ingestion) → Silver (cleansed) → Gold (DuckDB views)            │
├──────────────────────────────────────────────────────────────────────────────┤
│  PLATFORM SERVICES                                                           │
│  Auth (RBAC · OAuth2/OIDC · local fallback)                                  │
│  API Key Service (SHA-256 · token-bucket rate limiting · scopes)             │
│  Webhook Service (HMAC-SHA256 · fan-out · delivery log)                      │
│  Audit Logger (immutable event trail)                                        │
│  Notifications (engine · channels · bundler)                                 │
│  Workflow Engine (Prefect-compatible @task/@flow)                            │
│  Integration Hub (Workday · SuccessFactors · BambooHR · generic)            │
├──────────────────────────────────────────────────────────────────────────────┤
│  EXTERNAL INTEGRATIONS (read-only — no data egress)                         │
│  Embeddable Widgets (4 × Web Components · Shadow DOM · no framework)         │
│  Python SDK (stdlib-only · eibo_client.py)                                   │
│  JavaScript SDK (ESM · eibo-client.js · AbortController timeout)             │
│  Ollama (local LLM — zero PII — deterministic fallback if unavailable)       │
├──────────────────────────────────────────────────────────────────────────────┤
│  INFRASTRUCTURE                                                              │
│  PostgreSQL (persistent data · audit logs · user management)                 │
│  DuckDB (in-process analytics · millisecond query latency)                   │
│  Redis (optional · session cache · prediction cache)                         │
│  Docker Compose (single-command deployment)                                  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Data Flow

```
HRIS / CSV Upload
      │
      ▼ Bronze: raw ingestion (no transformation)
      │
      ▼ Silver: cleansing, normalization, validation
      │
      ▼ Gold: DuckDB aggregated views (fast query layer)
      │
      ├──► Impact Scorer ──► ILP Optimizer ──► FastAPI ──► React UI
      │
      ├──► Network Analysis ──► Drill-Down / Graph UI
      │
      ├──► Attrition Predictor ──► Predictive UI / Alerts / Pulse
      │
      ├──► Pulse Monitor (IsolationForest + CUSUM) ──► Pulse UI
      │
      ├──► Narrative Engine (Ollama / fallback) ──► Narrative UI
      │
      └──► Forecasting ──► Budget / Headcount Forecast UI
```

## Tech Stack

### Frontend
| Layer | Technology | Version | License |
|---|---|---|---|
| UI Framework | React | 18.3 | MIT |
| Language | TypeScript | 5.5 (strict) | Apache 2.0 |
| Build Tool | Vite | 5.4 | MIT |
| State Management | Zustand | 4.5 | MIT |
| Fonts | Plus Jakarta Sans, Fraunces | — | OFL |

No external UI component library — all styling is inline `React.CSSProperties` via the OPB design token system.

### Backend (API Layer)
| Layer | Technology | Version | License |
|---|---|---|---|
| API Framework | FastAPI | ≥0.111 | MIT |
| ASGI Server | Uvicorn | ≥0.29 | BSD |
| Schema Validation | Pydantic v2 | built-in | MIT |

### Analytics Engine (Python)
| Layer | Technology | Version | License |
|---|---|---|---|
| Analytics DB | DuckDB | ≥0.10 | MIT |
| Relational DB | PostgreSQL | ≥15 | PostgreSQL |
| Session Cache | Redis | ≥7 (optional) | BSD |
| ML Framework | scikit-learn | ≥1.4 | BSD |
| Optimization | PuLP (CBC) | ≥2.7 | MIT |
| Graph Analysis | NetworkX | ≥3.2 | BSD |
| Forecasting | Prophet | ≥1.1 | MIT |
| Anomaly Detection | scikit-learn IsolationForest | ≥1.4 | BSD |
| Statistical Testing | SciPy | ≥1.12 | BSD |
| Explainability | SHAP | ≥0.45 | MIT |
| Local LLM | Ollama (mistral:7b-instruct) | — | MIT |
| HTTP Client | httpx | ≥0.27 | BSD |
| Data Processing | pandas, numpy | ≥2.0 / ≥1.26 | BSD |
| Containerization | Docker Compose | ≥2.20 | Apache 2.0 |

All dependencies are permissively licensed. No proprietary or usage-metered libraries.

## Project Structure

```
eibo/
│
├── frontend/                        # React 18 + TypeScript SPA
│   ├── src/
│   │   ├── App.tsx                  # Page routing (useState, no router lib)
│   │   ├── pages/
│   │   │   ├── InfoPage.tsx         # Landing page (Business + Engineering views)
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── SimulationPage.tsx
│   │   │   ├── DrillDownPage.tsx
│   │   │   ├── PredictivePage.tsx
│   │   │   ├── ForecastPage.tsx
│   │   │   ├── StrategicPage.tsx
│   │   │   ├── CompensationPage.tsx # Pay equity, market benchmarking
│   │   │   ├── KnowledgePage.tsx    # Knowledge graph, SKH detection, transfer roadmap
│   │   │   ├── MobilityPage.tsx     # Career paths, stagnation, succession depth
│   │   │   ├── FairnessPage.tsx     # EEOC audit, counterfactual fairness
│   │   │   ├── DecisionRoomPage.tsx # Multi-stakeholder deliberation sessions
│   │   │   ├── ResiliencePage.tsx   # Resilience score, cascade simulation
│   │   │   ├── LDPage.tsx           # L&D budget optimizer, Pareto frontier
│   │   │   ├── NarrativePage.tsx    # LLM-generated decision narratives
│   │   │   ├── OHIPage.tsx          # Organizational Health Index
│   │   │   ├── PulsePage.tsx        # Real-time engagement signals, anomaly detection
│   │   │   ├── NotificationsPage.tsx
│   │   │   └── AdminPage.tsx        # API keys, webhooks, widget embed codes
│   │   ├── components/
│   │   │   ├── Nav.tsx              # Sticky top nav — 5 grouped hover-open dropdowns
│   │   │   ├── Footer.tsx
│   │   │   └── Eyebrow.tsx          # Gold rule + label component
│   │   ├── hooks/
│   │   │   └── useTheme.ts          # Dark/light mode (localStorage)
│   │   ├── stores/
│   │   │   └── demoStore.ts         # Zustand: scenario, size, demo flag
│   │   ├── services/
│   │   │   └── api.ts               # All HTTP calls (no direct fetch in components)
│   │   └── styles/
│   │       └── tokens.css           # OPB design tokens (CSS custom properties)
│   ├── public/
│   │   └── widgets/                 # Embeddable Web Component widgets
│   │       ├── eibo-impact-badge.js
│   │       ├── eibo-dept-sparkline.js
│   │       ├── eibo-attrition-alert.js
│   │       └── eibo-budget-chip.js
│   ├── index.html
│   ├── vite.config.ts               # /api/* proxied to localhost:8000
│   ├── tsconfig.json                # Strict TypeScript
│   ├── package.json
│   ├── Dockerfile                   # Multi-stage: build → nginx
│   └── nginx.conf                   # /api/* → backend:8000, SPA fallback
│
├── backend/                         # FastAPI REST API
│   ├── main.py                      # FastAPI app + CORS + router registration
│   ├── routers/
│   │   ├── dashboard.py             # GET /api/dashboard
│   │   ├── simulation.py            # POST /api/simulate
│   │   ├── predictive.py            # GET /api/predictive/attrition
│   │   ├── forecast.py              # GET /api/forecast
│   │   ├── compensation.py          # GET /api/compensation
│   │   ├── knowledge.py             # GET /api/knowledge
│   │   ├── mobility.py              # GET /api/mobility
│   │   ├── fairness.py              # GET /api/fairness
│   │   ├── decision_room.py         # CRUD /api/decision-room/sessions
│   │   ├── resilience.py            # GET /api/resilience
│   │   ├── ld.py                    # GET /api/ld
│   │   ├── narrative.py             # POST /api/narrative/*
│   │   ├── ohi.py                   # GET /api/ohi
│   │   ├── pulse.py                 # GET /api/pulse
│   │   ├── notifications.py         # GET/POST /api/notifications
│   │   ├── admin.py                 # GET /api/admin
│   │   ├── api_keys.py              # CRUD /api/v1/api-keys
│   │   ├── webhooks.py              # CRUD /api/v1/webhooks
│   │   └── v1.py                    # Public API: /api/v1/* (Bearer auth)
│   ├── services/
│   │   ├── data_service.py          # DemoGenerator wrapper (lru_cache)
│   │   ├── compensation_service.py
│   │   ├── knowledge_service.py
│   │   ├── mobility_service.py
│   │   ├── fairness_service.py
│   │   ├── decision_room_service.py
│   │   ├── resilience_service.py
│   │   ├── ld_service.py
│   │   ├── narrative_service.py
│   │   ├── ohi_service.py
│   │   ├── pulse_service.py
│   │   ├── api_key_service.py       # SHA-256 keys, token-bucket rate limiting
│   │   └── webhook_service.py       # HMAC-SHA256 signing, async fan-out
│   └── Dockerfile
│
├── mcp_server/                      # MCP server for LLM clients (docs/MCP_SERVER.md)
│   ├── server.py                    # 13 read-only tools, 2 resources, 3 prompts
│   ├── access.py                    # RBAC scope, salary masking, name redaction
│   ├── config.py                    # identity + options from EIBO_MCP_* env vars
│   └── __main__.py                  # stdio / Streamable HTTP (bearer token) entry point
│
├── sdk/
│   ├── python/
│   │   └── eibo_client.py           # Python SDK (stdlib-only, typed dataclasses)
│   └── js/
│       └── eibo-client.js           # JavaScript SDK (ESM, camelCase mapping)
│
├── models/                          # ML models
│   ├── impact_scorer.py
│   ├── network_analysis.py
│   ├── attrition_predictor.py
│   └── early_warning.py
│
├── optimization_engine/             # ILP workforce optimization
│   ├── ilp_solver.py
│   ├── constraints.py
│   ├── multi_objective.py
│   └── sensitivity.py
│
├── forecasting/
│   ├── budget_forecaster.py
│   └── monte_carlo.py
│
├── strategic_planner/
│   ├── future_state.py
│   ├── skills_gap.py
│   ├── transition_planner.py
│   └── strategy_comparator.py
│
├── data_pipeline/                   # Medallion ETL
│   ├── bronze_ingest.py
│   ├── silver_cleanse.py
│   ├── gold_aggregate.py
│   └── validators.py
│
├── demo_data/                       # Synthetic org generator
│   ├── generator.py                 # DemoGenerator class
│   ├── scenarios.py                 # Scenario config loader
│   ├── seed_demo.py                 # CLI database seeder
│   └── organizations/               # Scenario JSON configs (A, B, C)
│
├── auth/
│   ├── rbac.py
│   └── session_manager.py
│
├── audit/
│   ├── logger.py
│   ├── trail_viewer.py
│   └── compliance_reports.py
│
├── notifications/
│   ├── engine.py
│   └── channels/
│
├── workflows/
│   ├── engine.py
│   ├── data_pipeline_flow.py
│   └── model_retraining_flow.py
│
├── integration_hub/
│   ├── base_connector.py
│   ├── workday_connector.py
│   ├── bamboohr_connector.py
│   └── generic_api_connector.py
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── performance/
│   └── security/
│
├── ui/                              # Legacy Streamlit UI (kept for reference)
│   └── main.py
│
├── planning/                        # Local planning notes (git-ignored, not in the repo)
│   ├── CLAUDE.md                    # Development guide and core principles
│   ├── PLAN.md                      # Sprint plan and backlog
│   ├── BRAND.md                     # OPB visual identity guide
│   ├── DECISIONS.md                 # Engineering decisions with tech stack deep-dive and business value
│   ├── Business.md                  # Business justification — people analytics concepts for stakeholders
│   ├── UI_Decisions.md              # Complete UI system reference: hero, nav, footer, charts
│   └── UI_migration.md              # Guide for migrating a Streamlit app to this UI stack
│
├── docker-compose.yml               # postgres + backend + frontend + pgadmin
├── docker-compose.prod.yml
├── demo.ps1                         # Windows one-command demo launcher (PowerShell)
├── .env.example
├── requirements.txt                 # Python deps (includes fastapi, uvicorn)
└── requirements-dev.txt
```

## RBAC Permission Model

Six-tier role hierarchy enforcing data isolation at both the permission and department level:

| Role | Level | Key Capabilities |
|---|---|---|
| **Viewer** | 1 | Dashboards only, masked salary, masked PII |
| **Analyst** | 2 | Run simulations, create scenarios, salary ranges (not exact) |
| **Manager** | 3 | Full access within own department(s), overrides with annotation |
| **Director** | 4 | Cross-department access, strategic planning |
| **Executive** | 5 | Org-wide access, audit log visibility |
| **Admin** | 6 | User management, system config, full audit export |

Data isolation is enforced at query time: a Manager with `department="Engineering"` cannot access, simulate, or export data for any other department.

## Data Architecture

EIBO uses a three-layer medallion architecture:

```
Source Data (CSV / HRIS API)
        │
        ▼
   Bronze Layer — Raw ingestion, no transformation. Original format preserved.
        │
        ▼
   Silver Layer — Cleansing, type coercion, normalization, PII tokenization.
        │
        ▼
   Gold Layer — DuckDB materialized views. Pre-aggregated for millisecond latency.
        │
        ▼
   FastAPI — Serves aggregated data to the React frontend
```

**Key invariants**:
- Bronze data is write-once, never modified
- Silver cleansing is idempotent and replayable
- Gold views can be rebuilt from Silver at any time
- Demo data uses a separate schema prefix — it can never mix with real data

## Optimization Engine

```
Maximize:    Σ (impact_score_i × x_i)    for all employees i

Subject to:
  Budget:    Σ (cost_i × x_i) ≤ available_budget

  Leadership: for each team t:
              Σ (x_i × is_leader_i) ≥ 1

  Critical skills: for each skill s:
              Σ (x_i × has_skill_s_i) ≥ min_holders_s

  Domain:    x_i ∈ {0, 1}
```

The CBC (Coin-or Branch and Cut) solver handles problems up to 5,000 employees within a configurable time limit. For infeasible problems, EIBO identifies conflicting constraints and proposes resolution paths.

The web Simulation page optimizes **rank-weighted impact with a per-person headcount cost**: maximize Σ (impact_percentile_i − λ)·x_i. Impact scores cluster in a narrow band, so summing raw scores would favor keeping the most people rather than the highest-impact ones. λ (default 10, adjustable on the page) makes every seat cost something. See [Applied AI §4](APPLIED_AI.md#4-budget-optimization-ilp).

The backend falls back to a constraint-aware greedy heuristic when PuLP is unavailable, ensuring the simulation endpoint always returns a result.

The same ILP framework is reused in the L&D optimizer: binary `y_{i,t}` variables assign employees to training programs to maximize org-wide return under a separate L&D budget ceiling.

## Security & Privacy

| Control | Implementation |
|---|---|
| No external data transfer | All computation is local; zero API calls with employee data |
| Zero PII to LLM | Names replaced with `[role]-[anonymized_id]` before any Ollama prompt |
| Input sanitization | SQL injection, XSS, path traversal detection at all entry points |
| PII masking | Role-based, applied at query time before UI rendering |
| API key storage | SHA-256 hash only — raw key shown once at creation, never stored |
| Webhook signing | HMAC-SHA256 on every delivery — receivers can verify payload integrity |
| Secrets validation | Startup check rejects placeholder values and enforces minimum entropy |
| Audit trail | Every simulation, override, login, and config change is logged |
| RBAC enforcement | `AccessControl.require()` raises `PermissionError` before any data access |
| Department isolation | Query filters applied server-side based on `user.departments` scope |
| CORS | FastAPI CORS middleware — only configured origins accepted |
