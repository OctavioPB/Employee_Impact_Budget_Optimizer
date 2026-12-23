# Platform capabilities

> Technical reference for [EIBO · Employee Impact & Budget Optimizer](../README.md).

## Core Design Principles

### 1. Human-in-the-Loop — Non-Negotiable

Every model output supports manual override with annotation and audit trail. The UI presents recommendations as starting points for discussion, not verdicts. Confidence intervals are shown, not hidden. Language is always respectful:

| Never | Always |
|---|---|
| "Terminate employee" | "Not retained in simulation" |
| "Eliminate role" | "Structure optimization" |
| "Cut staff" | "Budget adjustment" |
| "Reduction plan" | "Optimization strategy" |

### 2. Privacy-First, Locally-Deployed

Zero data leaves the deployment host. All computation runs in-process or on local infrastructure. PII is masked at the data layer based on the requesting user's role before it ever reaches the UI.

### 3. Explainability at Every Layer

- ML impact scores expose SHAP breakdowns by dimension
- Attrition predictions show top contributing factors per employee
- ILP decisions link to the specific constraints that drove them
- Infeasible solutions explain which constraints conflict and suggest resolution paths

### 4. 100% Open-Source Stack

Every dependency is MIT, Apache 2.0, or BSD licensed. No vendor lock-in. No usage-based pricing that scales with headcount.

## Platform Capabilities

### Impact Scoring Engine
Computes a 0–100 composite impact score for every employee across four weighted dimensions:

| Dimension | Weight | What it measures |
|---|---|---|
| KPI History & Trend | 40% | Performance trajectory, not just snapshot |
| Collaboration Network Centrality | 30% | Betweenness, eigenvector, degree, and PageRank |
| Skill Criticality & Uniqueness | 20% | How rare and business-critical are their skills |
| Estimated Replacement Cost | 10% | Recruitment cost proxy based on seniority and role |

Each score includes a full SHAP breakdown so reviewers can trace exactly which factors drove the number.

### Budget Optimization (ILP)
Formulates workforce retention as an Integer Linear Programming problem:

- **Objective**: Maximize Σ(impact_score_i × x_i) where x_i ∈ {0, 1}
- **Hard constraints**: Budget ceiling, at least one leader per team, critical skill coverage
- **Configurable constraints**: Minimum team size, succession depth, diversity thresholds
- **Multi-objective**: Pareto frontier showing the budget vs. total impact trade-off curve
- **Sensitivity analysis**: Automatic ±5%, ±10%, ±20% budget scenario comparison
- **Infeasibility diagnosis**: When constraints cannot all be satisfied, EIBO identifies which constraints conflict and proposes resolution options

### Collaboration Network Analysis
Builds an undirected weighted graph from collaboration data using NetworkX:

- Degree, betweenness, eigenvector centrality, and PageRank — all normalized 0–1
- Community detection for natural team clusters: greedy modularity below 1,000 people, label propagation above
- **Organizational Nexus** flag: employees with betweenness centrality ≥ 0.70 or combined centrality above the 85th percentile, whose removal would significantly fragment the information network
- **Team Fragility Score**: how dependent a team is on a small number of individuals

### Attrition Risk Prediction
Classification model with probability calibration:

- Four risk tiers: Low Risk, Moderate Risk, High Risk, Critical Risk
- **Early Warning System**: configurable threshold alerts that fire when high-risk clusters appear in a department
- Trained mode (needs at least 20 labelled departures): XGBoost with SMOTE for class imbalance, Platt calibration and SHAP-explained drivers per employee
- Without labelled departures, which is the case for the demo data, a documented heuristic is used and the drivers shown are illustrative
- A retraining workflow (drift check → retrain → validate → deploy) is included; in the demo its drift score is simulated and it is not scheduled

### Budget Forecasting
Dual-method forecasting with full uncertainty quantification:

- **Prophet time series**: seasonality detection, 80% and 95% confidence intervals
- **Monte Carlo stress testing**: 2,000 simulated 12-month payroll paths returning P10/P50/P90 fan chart trajectories and the probability of overspending each month
- MAPE target: <15% for 3-month horizon

### Strategic Workforce Planning
- **Future State Designer**: model proposed org structures with cost and impact calculations
- **Skills Gap Analysis**: build-vs-buy recommendations with adjacency scoring
- **Transition Planner**: realistic timeline roadmaps with buffer for uncertainty
- **Strategy Comparator**: weighted scoring of multiple transition strategies

### Compensation Intelligence & Pay Equity (Sprint 10)
Market benchmarking and pay-equity analysis across the entire workforce:

- **Comp-ratio benchmarking**: every employee measured against a synthetic market median derived from role, seniority, and department — tiered as Below Market / At Market / Above Market
- **OLS pay-equity regression**: salary modeled on seniority and department; residuals expose structurally unexplained gaps by group
- **Retention ROI**: estimated cost-to-replace vs. salary-correction cost for below-market employees
- Department equity scorecards with P25/P50/P75 distributions

### Knowledge Graph & Institutional Memory (Sprint 11)
Maps the organization's knowledge ownership across 23 domains:

- **Single-Knowledge-Holder (SKH) detection**: flags any domain where only one employee holds critical knowledge
- **Knowledge loss score** per employee: weighted sum of domain criticality that would be lost on departure
- **Transfer roadmap**: ranked successor recommendations with urgency, estimated transfer hours, and estimated cost
- 23 domains spanning legacy systems, regulatory ownership, client relationships, incident playbooks, HIPAA/HL7 logic, ML model ownership, and more

### Internal Talent Mobility (Sprint 12)
Career path intelligence and succession planning:

- **Role affinity scoring**: skill-proximity matching across the full role catalog to surface realistic lateral and upward moves per employee
- **Career stagnation detection**: flags employees with high tenure, flat KPI trend, and below-percentile compensation as flight risk
- **Succession depth mapping**: for each leadership role, how many employees are ready-now, ready-6m, or ready-1y
- Gap cost estimation: per-skill upskilling cost ($4,000 proxy) to price the development investment

### Algorithmic Fairness & Bias Audit (Sprint 13)
Systematic audit of model outputs for disparate impact:

- **EEOC 4/5ths (80%) adverse impact rule** across all three model outputs: impact score, attrition risk prediction, and simulated retention selection
- **Chi-square significance testing** per (protected dimension, model) combination with p-value reporting
- **Counterfactual fairness test**: flip each protected attribute on a sample, recompute scores, report delta and 95% CI
- **Simulation disparity analysis**: checks whether top-40% retention by impact score systematically under-selects any group
- Synthetic proxy groups only — no real demographic data used or inferred

### Collaborative Decision Room (Sprint 14)
Structured multi-stakeholder deliberation with full lifecycle management:

- **Session lifecycle**: Draft → Active → Under Review → Finalized with digital sign-off
- **Participant roles**: Owner, Participant, Observer with permission-scoped actions
- **Override conflict detection**: flags when two participants retain vs. exclude the same employee and offers resolution modes (last-write, owner-wins, vote)
- **Structured deliberation feed**: comment threads, proposals, objections, and votes linked to specific employees
- **Immutable finalization**: signed sessions cannot be modified; full activity log preserved
- JSON-backed persistence — sessions survive disconnect/reconnect cycles

### Workforce Resilience Stress Testing (Sprint 15)
Six-dimension resilience scoring with active disruption simulation:

- **Composite Resilience Score (0–100)**: skill coverage, leadership depth, knowledge redundancy, network robustness, attrition concentration, and team-size buffer — each configurable weight
- **Five disruption scenario types**: targeted departure, department shock, competitive poaching, leadership vacuum, and skill crisis
- **Three-round cascade simulation**: models which primary departures trigger secondary attrition through nexus pressure and leadership gaps
- **Cascade amplifier identification**: surfaces which single departure causes the most downstream disruption
- **Intervention roadmap**: ranked actions by score-improvement-to-cost ROI ratio
- Department-level resilience breakdown with synthetic 12-month trend

### Learning & Development Investment Optimizer (Sprint 16)
ILP-driven L&D budget allocation across the full employee population:

- **15-program training catalog** across 5 tracks (technical, leadership, compliance, communication, domain)
- **Training effectiveness model**: impact-score delta, attrition reduction, and proficiency gain — keyed on inferred learning velocity per employee
- **PuLP ILP allocation**: binary assignment variables (employee × program) optimized for maximum org-wide return under budget ceiling
- **Pareto frontier sweep**: traces the retention-vs-L&D budget split curve
- **Skill gap records**: any skill with fewer than 2 holders flagged as a coverage gap
- Synthetic 12-cohort ROI history with predicted-vs-actual comparison

### Decision Narrative Engine (Sprint 17)
Local LLM-powered plain-language explanations for every model output:

- **Ollama integration** (mistral:7b-instruct) with 30-second hard timeout — no cloud API calls
- **Template-based deterministic fallback** when Ollama is unavailable, ensuring the endpoint always responds
- **Zero PII to the LLM**: names replaced with `[role]-[anonymized_id]` in all prompts before they leave the Python process
- Generates: impact-score explanations, attrition risk summaries, simulation outcome narratives, and manager retention conversation briefs
- SHAP-style heuristic driver breakdown embedded in each explanation

### Organizational Health Index (Sprint 18)
Composite OHI (0–100) across six sub-dimensions with benchmarking and forecasting:

| Sub-index | Weight | What it captures |
|---|---|---|
| Financial Health | 20% | Budget headroom, compensation leverage |
| Talent Risk | 20% | Attrition concentration, critical-role coverage |
| Knowledge Resilience | 20% | SKH exposure, knowledge transfer progress |
| Leadership Pipeline | 15% | Succession depth across leadership tiers |
| Compensation Equity | 15% | Pay-gap magnitude and coverage |
| Collaboration Density | 10% | Network centrality distribution |

- **24-month synthetic time series** with annotated org events and 6-month forward forecast
- **Department-level OHI breakdown** with radar chart comparison
- **Decision impact preview**: OHI delta across budget retention scenarios (60%, 70%, 80%, 90%)
- **Industry benchmark bands**: synthetic P25/P50/P75 percentiles per sub-index

### Workforce Intelligence API (Sprint 19)
Production-ready versioned public API with authentication and eventing:

- **Versioned REST API** at `/api/v1/` with Bearer token authentication
- **API key management**: scoped keys (`viewer`, `analyst`, `manager`, `director`, `executive`, `demo`), SHA-256 key hashing (raw keys never stored), sandbox key for immediate testing
- **Token-bucket rate limiting**: 100 requests/minute per key, in-process with no Redis dependency
- **Webhook event system**: HMAC-SHA256 signed payloads, fan-out delivery, event types covering attrition thresholds, simulation completion, OHI alerts, and notifications
- **Salary data gating**: only `manager`, `director`, and `executive` scoped keys receive exact salary figures
- **Four embeddable vanilla JS widgets** (Web Components / Shadow DOM, no framework dependency):
  - `<eibo-impact-badge>` — employee impact score chip
  - `<eibo-dept-sparkline>` — department engagement sparkline
  - `<eibo-attrition-alert>` — real-time attrition risk banner
  - `<eibo-budget-chip>` — budget utilization indicator
- **Python SDK** (`sdk/python/eibo_client.py`) — stdlib-only, no third-party dependencies
- **JavaScript SDK** (`sdk/js/eibo-client.js`) — ESM module with camelCase mapping and AbortController timeout

### Real-Time Engagement Signal Ingestion & Pulse Monitoring (Sprint 20)
Continuous behavioral signal tracking with anomaly detection and early warning:

- **6 synthetic engagement signals** per employee, sampled at daily resolution over 90 days:
  - `calendar_density_7d` — meeting load (correlated negatively with attrition risk)
  - `cross_team_interaction_7d` — breadth of cross-functional collaboration
  - `response_latency_trend` — communication responsiveness (higher = disengaging)
  - `pto_utilization_rate` — vacation uptake as a wellbeing proxy
  - `after_hours_ratio` — out-of-hours work (high = burnout signal)
  - `collaboration_network_delta` — 7-day change in collaboration breadth
- **IsolationForest anomaly detection**: scores each person's change against their own baseline (last 5 days vs 70-day baseline, in each signal's risk direction), so unusual behaviour is not confused with role or seniority; scores above 0.5 are flagged
- **CUSUM control chart alerting**: directional drift alerting (upper, lower, or both) per signal on AR(1)-whitened series, with k=0.5, h=5.0; a person is alerted when at least two signals drift (1.7 % false alarms, 98.7 % detection on the demo organizations)
- **Adjusted attrition risk**: `base_risk + anomaly_score × 0.30`, clamped to [0,1] — anomalous behavior updates the predictive risk estimate
- **Department heatmap**: z-score grid (department × signal) with direction-aware color encoding
- **Early warning feed**: top-15 employees by anomaly score, with adjusted attrition risk and signal anomaly flags
- **90-day signal timelines**: full per-employee series for the top-15 at-risk, with 70-day baseline marker
- **Team cohesion tracker**: 30-day cross-team interaction trend per department

## Demo Scenarios

EIBO ships with three fully synthetic demo organizations:

### Scenario A — Growing Company
**Industry**: Software & Technology

A fast-growing tech company that scaled headcount 3× in 18 months. Engineering is overbudget, critical architecture knowledge is concentrated in three engineers, and there is no succession plan for the VP of Engineering.

**Key challenges**: DevOps skill gap (single qualified person), engineering overbudget by 25%, no leadership succession.

### Scenario B — Restructuring
**Industry**: Financial Services

A mid-size financial services firm facing a board-mandated 20% cost reduction. Multiple departments have overlapping roles, 60% of the technology team is on legacy COBOL systems, and the Risk & Compliance function has a single expert on a new regulatory framework.

**Key challenges**: Operations redundancy, technology skills mismatch, single-point-of-failure compliance expertise.

### Scenario C — Merger Integration
**Industry**: Healthcare Technology

Two healthcare tech companies completed a merger six months ago. Duplicate leadership structures exist, competing backend implementations are being built by teams that haven't unified, and unique HIPAA expertise from the acquired company is at attrition risk.

**Key challenges**: Duplicate C-suite, role overlap, clinical domain knowledge at risk.

Each scenario is available in three sizes: **Small** (50 employees), **Medium** (500), **Large** (5,000).

## Project Status

| Sprint | Capability | Status |
|---|---|---|
| 1 | Data infrastructure, demo database, info page | Complete |
| 2 | Analytics engine, impact scoring, dashboard | Complete |
| 3 | ILP optimization engine, budget simulation | Complete |
| 4 | Network graphs, drill-down, individual profiles | Complete |
| 5 | Attrition prediction, forecasting, early warning | Complete |
| 6 | Strategic planning, future state designer | Complete |
| 7 | RBAC, audit trail, enterprise readiness | Complete |
| 8 | Notifications, workflow engine, HRIS integrations | Complete |
| 9 | Testing suite, documentation, production hardening | Complete |
| 10 | React 18 + FastAPI migration, compensation intelligence | Complete |
| 11 | Knowledge graph, institutional memory, SKH detection | Complete |
| 12 | Internal talent mobility, career paths, succession depth | Complete |
| 13 | Algorithmic fairness, EEOC audit, counterfactual testing | Complete |
| 14 | Collaborative decision room, multi-stakeholder deliberation | Complete |
| 15 | Workforce resilience stress testing, cascade simulation | Complete |
| 16 | L&D investment optimizer, ILP training allocation | Complete |
| 17 | Local LLM decision narrative engine (Ollama + fallback) | Complete |
| 18 | Organizational Health Index, 6-dimension benchmarking | Complete |
| 19 | Workforce Intelligence API v1, webhooks, widgets, SDKs | Complete |
| 20 | Real-time engagement signals, IsolationForest, CUSUM, Pulse UI | Complete |

**Codebase**: 75+ Python modules · React SPA (19 pages) · FastAPI REST layer (19 routers) · Python & JS SDKs · 4 embeddable widgets · 35,000+ lines · 796 tests
