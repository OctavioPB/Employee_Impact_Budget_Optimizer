"""The public /api/v1/forecast endpoint.

Regression: it returned monthly payroll multiplied by a random factor between
0.97 and 1.05, with a fixed ±6 % band, instead of running the forecaster. The
numbers did not come from any model and ignored the organization's history.
It now runs the same model as /api/forecast/budget, on the same cost basis.
"""

import pytest
from fastapi.testclient import TestClient

from backend.main import app
from backend.services import data_service as ds
from backend.services.api_key_service import get_sandbox_key

client = TestClient(app)
HEADERS = {"Authorization": f"Bearer {get_sandbox_key()}"}


@pytest.fixture(scope="module")
def v1():
    r = client.get("/api/v1/forecast?scenario=A&size=small", headers=HEADERS)
    assert r.status_code == 200
    return r.json()


@pytest.fixture(scope="module")
def internal():
    return ds.build_forecast_data("A", "small")


def test_requires_a_key():
    assert client.get("/api/v1/forecast").status_code == 401


def test_response_shape_is_unchanged(v1):
    """The widget and both SDKs read these keys."""
    for key in ("scenario", "size", "monthly_baseline", "annual_budget", "forecast_horizon", "forecast"):
        assert key in v1
    assert v1["forecast_horizon"] == 6 == len(v1["forecast"])
    assert set(v1["forecast"][0]) == {"month_offset", "forecast_budget", "lower_80", "upper_80"}
    assert [m["month_offset"] for m in v1["forecast"]] == [1, 2, 3, 4, 5, 6]


def test_reports_which_model_produced_it(v1):
    assert v1["model"] in {"prophet", "linear"}
    assert v1["model"] == ds.build_forecast_data("A", "small")["total_spend"]["model"]


def test_matches_the_internal_forecast(v1, internal):
    """Same series as the Budget Forecast page, first six months."""
    for got, want in zip(v1["forecast"], internal["total_spend"]["forecast"][:6], strict=True):
        assert got["forecast_budget"] == pytest.approx(want["yhat"], abs=1)
        assert got["lower_80"] == pytest.approx(want["yhat_lower_80"], abs=1)
        assert got["upper_80"] == pytest.approx(want["yhat_upper_80"], abs=1)


def test_forecast_is_reproducible():
    """Regression: with Prophet installed, two requests for the same organization
    returned different forecasts (up to 7 % apart, bands up to 25 %), because the
    history dates carried the time of day and neither the fit nor the sampling
    was seeded."""
    a = ds.build_total_forecast("A", "small")
    b = ds.build_total_forecast("A", "small")
    assert a["months"] == b["months"]


def test_is_not_a_fixed_band_around_payroll(v1):
    """The old band was exactly 0.94x and 1.06x of the baseline in every month."""
    base = v1["monthly_baseline"]
    ratios = {round(m["lower_80"] / base, 3) for m in v1["forecast"]}
    assert ratios != {0.94}
    assert len({m["forecast_budget"] for m in v1["forecast"]}) == 6  # not a flat or random series


def test_band_brackets_the_forecast(v1):
    for m in v1["forecast"]:
        assert m["lower_80"] <= m["forecast_budget"] <= m["upper_80"]


def test_baseline_is_monthly_salary_cost(v1):
    org = ds.get_org("A", "small")
    assert v1["monthly_baseline"] == pytest.approx(org.employees["annual_salary"].sum() / 12, abs=1)
    assert v1["annual_budget"] == pytest.approx(v1["monthly_baseline"] * 12, rel=1e-3)
