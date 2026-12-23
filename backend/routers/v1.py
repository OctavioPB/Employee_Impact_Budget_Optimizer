"""
Sprint 19 — Public versioned API layer (/api/v1/).
All data endpoints require Authorization: Bearer <api-key>.
"""

from typing import Annotated

from fastapi import APIRouter, Depends, Header, HTTPException, Query

from backend.services.api_key_service import ApiKey, authenticate, key_allows_salary
from backend.services.data_service import build_total_forecast, get_org
from backend.services.ohi_service import build_ohi_data
from backend.services.scoring import add_scores

router = APIRouter()


# ── Auth dependency ────────────────────────────────────────────────────────────

def _require_key(authorization: str = Header(default="")) -> ApiKey:
    raw = authorization.removeprefix("Bearer ").strip()
    key = authenticate(raw)
    if not key:
        raise HTTPException(
            status_code=401,
            detail="Invalid, revoked, or rate-limited API key. "
                   "Pass your key as: Authorization: Bearer eibo_<scope>_<token>",
        )
    return key


KeyDep    = Annotated[ApiKey, Depends(_require_key)]
ScenarioQ = Annotated[str, Query(pattern="^[ABCabc]$")]
SizeQ     = Annotated[str, Query(pattern="^(small|medium|large)$")]


# ── Shared score computation ───────────────────────────────────────────────────

def _scored_df(scenario: str, size: str):
    try:
        df = get_org(scenario.upper(), size.lower()).employees.copy()
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    return add_scores(df.reset_index(drop=True))


# ── Endpoints ──────────────────────────────────────────────────────────────────

@router.get("/v1/health")
def v1_health() -> dict:
    return {"status": "ok", "version": "v1", "service": "eibo-api"}


@router.get("/v1/dashboard")
def v1_dashboard(key: KeyDep, scenario: ScenarioQ = "A", size: SizeQ = "small") -> dict:
    """Org-level KPI summary."""
    df = _scored_df(scenario, size)
    return {
        "scenario":         scenario.upper(),
        "size":             size.lower(),
        "headcount":        len(df),
        "departments":      int(df["department"].nunique()),
        "avg_impact_score": round(float(df["impact_score"].mean()), 1),
        "avg_attrition":    round(float(df["attrition_risk"].mean()), 3),
        "nexus_count":      int(df["_is_nexus"].sum()),
        "total_payroll":    round(float(df["annual_salary"].sum()), 0),
        "scope":            key.scope,
    }


@router.get("/v1/impact")
def v1_impact(key: KeyDep, scenario: ScenarioQ = "A", size: SizeQ = "small", limit: int = Query(default=100, ge=1, le=500)) -> dict:
    """Impact scores for up to `limit` employees. Salary masked unless key scope ≥ Manager."""
    df = _scored_df(scenario, size)
    show_salary = key_allows_salary(key.scope)

    records = []
    for _, row in df.head(limit).iterrows():
        rec: dict = {
            "employee_id":    row["employee_id"],
            "role_title":     row["role_title"],
            "department":     row["department"],
            "seniority":      row["seniority_level"],
            "impact_score":   round(float(row["impact_score"]), 1),
            "attrition_risk": round(float(row["attrition_risk"]), 3),
            "is_nexus":       bool(row["_is_nexus"]),
        }
        if show_salary:
            rec["annual_salary"] = int(row["annual_salary"])
        records.append(rec)

    return {
        "scenario":  scenario.upper(),
        "size":      size.lower(),
        "scope":     key.scope,
        "count":     len(records),
        "employees": records,
    }


@router.get("/v1/attrition-summary")
def v1_attrition_summary(key: KeyDep, scenario: ScenarioQ = "A", size: SizeQ = "small") -> dict:
    """Org-level attrition risk distribution."""
    df = _scored_df(scenario, size)
    risks = df["attrition_risk"]
    bins  = {
        "critical": int((risks >= 0.81).sum()),
        "high":     int(((risks >= 0.61) & (risks < 0.81)).sum()),
        "moderate": int(((risks >= 0.31) & (risks < 0.61)).sum()),
        "low":      int((risks < 0.31).sum()),
    }
    nexus_at_risk = int((df["_is_nexus"] & (risks > 0.60)).sum())
    return {
        "scenario":      scenario.upper(),
        "size":          size.lower(),
        "headcount":     len(df),
        "avg_risk":      round(float(risks.mean()), 3),
        "distribution":  bins,
        "nexus_at_risk": nexus_at_risk,
    }


@router.get("/v1/ohi")
def v1_ohi(key: KeyDep, scenario: ScenarioQ = "A", size: SizeQ = "small") -> dict:
    """OHI composite score and department breakdown."""
    try:
        data = build_ohi_data(scenario.upper(), size.lower())
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    summary = data.get("summary", {})
    depts   = data.get("dept_breakdown", [])
    return {
        "scenario":        scenario.upper(),
        "size":            size.lower(),
        "composite_score": summary.get("composite_score"),
        "grade":           summary.get("grade"),
        "sub_indices":     summary.get("sub_indices", []),
        "department_ohi":  [
            {
                "department": r.get("department"),
                "ohi_score":  r.get("ohi_score"),
                "grade":      r.get("grade"),
                "headcount":  r.get("headcount"),
            }
            for r in depts
        ],
    }


@router.get("/v1/forecast")
def v1_forecast(key: KeyDep, scenario: ScenarioQ = "A", size: SizeQ = "small") -> dict:
    """6-month payroll forecast with an 80% band.

    Runs the same model as /api/forecast/budget (Prophet, or a linear fallback;
    ``model`` says which) on monthly salary cost. ``monthly_baseline`` is the current
    monthly salary cost, the basis the forecast is built on.
    """
    try:
        data = build_total_forecast(scenario, size, months=6)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    baseline = data["monthly_baseline"]
    months = [
        {
            "month_offset":    m["month_offset"],
            "forecast_budget": round(m["yhat"], 0),
            "lower_80":        round(m["lower_80"], 0),
            "upper_80":        round(m["upper_80"], 0),
        }
        for m in data["months"]
    ]
    return {
        "scenario":         scenario.upper(),
        "size":             size.lower(),
        "model":            data["model"],
        "monthly_baseline": round(baseline, 0),
        "annual_budget":    round(baseline * 12, 0),
        "forecast_horizon": len(months),
        "forecast":         months,
    }
