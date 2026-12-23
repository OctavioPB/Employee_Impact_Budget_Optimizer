# Public API and MCP server

> Technical reference for [EIBO · Employee Impact & Budget Optimizer](../README.md).

## Public API (v1)

The v1 API exposes a read-only subset of EIBO analytics for integration into external dashboards, BI tools, and custom workflows.

### Authentication

All `/api/v1/*` endpoints (except `/api/v1/health`) require a Bearer token:

```
Authorization: Bearer eibo_<scope>_<32-hex-chars>
```

Obtain a sandbox key instantly — no registration needed:

```bash
curl http://localhost:8000/api/v1/api-keys/sandbox
# {"key": "eibo_demo_sandbox0000000000000000", "scope": "demo", "label": "Sandbox Demo Key"}
```

### Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/v1/health` | None | Service health check |
| GET | `/api/v1/dashboard` | Bearer | KPIs: headcount, avg impact, attrition risk, budget |
| GET | `/api/v1/impact` | Bearer | Per-employee impact scores (salary gated by scope) |
| GET | `/api/v1/attrition-summary` | Bearer | Attrition risk distribution by tier and department |
| GET | `/api/v1/ohi` | Bearer | OHI score and 6-dimension breakdown |
| GET | `/api/v1/forecast` | Bearer | 6-month payroll forecast with an 80 % band (same model as `/api/forecast/budget`; the response says whether Prophet or the linear fallback produced it) |
| GET/POST | `/api/v1/api-keys` | Bearer | List / create API keys |
| DELETE | `/api/v1/api-keys/{id}` | Bearer | Revoke a key |
| POST | `/api/v1/api-keys/verify` | None | Verify a key and return its scope |
| GET/POST | `/api/v1/webhooks` | Bearer | List / register webhooks |
| PATCH/DELETE | `/api/v1/webhooks/{id}` | Bearer | Update active state / remove webhook |
| POST | `/api/v1/webhooks/{id}/test` | Bearer | Send a test delivery to the endpoint |

### Webhook Events

| Event type | Fires when |
|---|---|
| `attrition.risk.threshold_crossed` | An employee crosses a risk tier boundary |
| `impact.score.updated` | Impact scores are recalculated |
| `simulation.completed` | A budget simulation run finishes |
| `ohi.alert` | The OHI score drops below a configured threshold |
| `notification.created` | A system notification is created |

Webhook payloads are HMAC-SHA256 signed. Verify with the `X-EIBO-Signature` header:

```python
import hmac, hashlib

def verify_signature(secret: str, body: bytes, header: str) -> bool:
    expected = "sha256=" + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, header)
```

### Embeddable Widgets

Drop any widget into an existing page — no build step required:

```html
<script src="http://localhost:8000/widgets/eibo-impact-badge.js"></script>
<script src="http://localhost:8000/widgets/eibo-dept-sparkline.js"></script>
<script src="http://localhost:8000/widgets/eibo-attrition-alert.js"></script>
<script src="http://localhost:8000/widgets/eibo-budget-chip.js"></script>

<eibo-impact-badge    api-key="eibo_demo_sandbox0000000000000000" scenario="A" size="small"></eibo-impact-badge>
<eibo-dept-sparkline  api-key="eibo_demo_sandbox0000000000000000" department="Engineering"></eibo-dept-sparkline>
<eibo-attrition-alert api-key="eibo_demo_sandbox0000000000000000" scenario="A" size="small"></eibo-attrition-alert>
<eibo-budget-chip     api-key="eibo_demo_sandbox0000000000000000" scenario="A" size="small"></eibo-budget-chip>
```

## MCP Server for LLM Clients

Managers and people analysts can use EIBO from Claude Desktop, Claude Code or any [Model Context Protocol](https://modelcontextprotocol.io) client, asking questions in plain language instead of navigating the UI. The server is read-only and applies the same role-based access as the platform.

### 1. Install

```bash
git clone https://github.com/OctavioPB/Employee_Impact_Budget_Optimizer.git
cd Employee_Impact_Budget_Optimizer
pip install -r requirements.txt        # Python 3.11+; includes the mcp SDK
```

No database, backend or frontend needs to be running: the server calls EIBO's analytics in-process on the bundled demo organizations.

### 2. Choose who you are

The server returns only what your role may see. Pick a demo identity with `EIBO_MCP_USER`:

| ID | Role | Scope | Salary shown |
|---|---|---|---|
| `U004` | Manager | Engineering | exact |
| `U005` | People analyst | Engineering, Analytics | band (e.g. $140k–$160k) |
| `U003` | Director | all departments | exact |
| `U002` | Executive | all departments | exact |
| `U006` | Viewer | Operations | hidden |

To define your own role instead, set `EIBO_MCP_ROLE` (for example `manager`) and `EIBO_MCP_DEPARTMENTS` (for example `Sales,Marketing`).

### 3. Connect your client

**Claude Code**

```bash
claude mcp add eibo --scope user --env EIBO_MCP_USER=U004 \
  -- python /path/to/Employee_Impact_Budget_Optimizer/mcp_server/__main__.py
```

**Claude Desktop.** Open Settings → Developer → Edit Config, add the server to `claude_desktop_config.json`, then restart Claude Desktop:

```json
{
  "mcpServers": {
    "eibo": {
      "command": "python",
      "args": ["/path/to/Employee_Impact_Budget_Optimizer/mcp_server/__main__.py"],
      "env": { "EIBO_MCP_USER": "U004" }
    }
  }
}
```

Use absolute paths. If `python` on your `PATH` is not the environment where you installed the requirements, put that interpreter's full path in `command`.

### 4. Check it works

Ask: *"Use the eibo tools: who am I and what can I see?"* The assistant should call `whoami` and report your role and departments.

### 5. Use it

**Managers**
- "Which of my people need a retention conversation, and what's driving it?"
- "Prepare me for a 1:1 with 5AC236BE." (or run the `prepare_retention_conversation` prompt)
- "Which knowledge in my team has no backup holder?"
- "Who could step in if our engineering manager left?"

**People analysts**
- "Compare 70%, 80% and 90% budgets with leadership and skills coverage on."
- "At 80%, how many top-impact people does the plan keep? What changes with headcount cost 25?"
- "Run the fairness audit and tell me which flags need investigation." (or the `review_budget_scenario` prompt)
- "What happens to resilience if the top 5 people by impact left?"

| What's available | |
|---|---|
| **13 tools** | `whoami`, `org_overview`, `list_employees`, `employee_profile`, `retention_risks`, `simulate_budget`, `compare_budget_scenarios`, `org_health`, `knowledge_risks`, `succession_depth`, `resilience_stress_test`, `fairness_audit`, `pay_equity` |
| **3 prompts** | `prepare_retention_conversation`, `team_health_check`, `review_budget_scenario` |
| **2 resources** | `eibo://guide/methodology`, `eibo://guide/language` |

Every tool takes an optional `scenario` (`A`/`B`/`C`) and `size` (`small`/`medium`/`large`); set the defaults with `EIBO_MCP_SCENARIO` and `EIBO_MCP_SIZE`.

### Privacy

Tool results go to the model your client uses, which may be a hosted model.

- **Names are redacted by default.** People appear as `<role> #<ID>`. Set `EIBO_MCP_SHARE_NAMES=1` only if your organization approves sending names to the model provider.
- **Salaries follow your role.**
- **Every call is written to the audit trail** (`audit_logs/audit.jsonl`).

### Optional: HTTP instead of stdio

```bash
export EIBO_MCP_USER=U005
export EIBO_MCP_TOKEN="$(python -c 'import secrets; print(secrets.token_urlsafe(32))')"
python -m mcp_server --transport http      # http://127.0.0.1:8790/mcp
```

- **Authentication.** Clients must send `Authorization: Bearer $EIBO_MCP_TOKEN`.
- **One identity per server.** Everyone with the token sees what that identity sees.
- **Binding.** The server listens on localhost by default; expose it only behind TLS.

Full reference (all variables, role matrix, limitations): [docs/MCP_SERVER.md](MCP_SERVER.md).
