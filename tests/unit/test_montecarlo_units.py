"""Units and calendar of the Monte Carlo budget stress test.

Regressions:
  - The service passed annual salaries where the simulator expects monthly cost,
    so every simulated month cost a full year and P(overspend) was 1.0 for every
    organization, including those under budget.
  - Seasonality was computed from the current month while the simulated months
    start next month, so December's bonus landed on the month labelled January.
"""

import numpy as np
import pandas as pd
import pytest

from backend.services import data_service as ds
from forecasting.monte_carlo import run_monte_carlo


@pytest.fixture(scope="module")
def a_small():
    return ds.build_dashboard_data("A", "small"), ds.build_montecarlo_data("A", "small")


def test_budget_line_is_monthly(a_small):
    _, mc = a_small
    assert mc["monthly_budget"] == pytest.approx(mc["annual_budget"] / 12, rel=1e-6)
    assert all(row["budget_line"] == pytest.approx(mc["monthly_budget"], rel=1e-6) for row in mc["fan_chart"])


def test_simulated_spend_is_on_the_monthly_payroll_scale(a_small):
    dash, mc = a_small
    monthly_payroll = dash["total_spend"] / 12
    first = mc["fan_chart"][0]["p50"]
    # Inflation, noise, seasonality and replacement costs move it a little; a unit
    # error would put it near 12x the monthly payroll.
    assert 0.85 * monthly_payroll < first < 1.25 * monthly_payroll


def test_spend_and_budget_line_share_a_scale(a_small):
    _, mc = a_small
    ratios = [row["p50"] / row["budget_line"] for row in mc["fan_chart"]]
    assert max(ratios) < 2, ratios


def test_budget_forecast_is_monthly():
    dash = ds.build_dashboard_data("A", "small")
    fc = ds.build_forecast_data("A", "small")
    monthly_payroll = dash["total_spend"] / 12
    assert 0.75 * monthly_payroll < fc["total_spend"]["forecast"][0]["yhat"] < 1.25 * monthly_payroll


def test_an_organization_well_under_budget_rarely_overspends():
    # Scenario B, medium: payroll is ~11 % under budget
    dash = ds.build_dashboard_data("B", "medium")
    assert dash["budget_variance_pct"] < -5
    mc = ds.build_montecarlo_data("B", "medium")
    assert mc["prob_overspend_any_month"] < 0.5


def test_an_organization_over_budget_overspends():
    dash, mc = ds.build_dashboard_data("A", "small"), ds.build_montecarlo_data("A", "small")
    assert dash["budget_variance_pct"] > 5
    assert mc["prob_overspend_any_month"] > 0.9


def test_replacement_cost_is_a_fraction_of_annual_cost():
    """Library contract: cost_col is monthly; replacement = multiplier x annual cost."""
    emp = pd.DataFrame({"employee_id": [f"e{i}" for i in range(20)], "total_cost": np.full(20, 5_000.0)})
    risk = pd.DataFrame({"employee_id": emp["employee_id"], "attrition_risk": np.full(20, 100.0)})
    with_attrition = run_monte_carlo(emp, annual_budget=1_200_000, attrition_result=risk,
                                     n_simulations=2000, horizon_months=1, seed=3)
    without = run_monte_carlo(emp, annual_budget=1_200_000, monthly_attrition_rate=0.0,
                              n_simulations=2000, horizon_months=1, seed=3)
    # risk 100 -> 5 % monthly departure probability: expected 1 departure among 20.
    # A departure leaves at once and costs 0.25 x 60,000 = 15,000, so the expected
    # month-1 change is -5,000 (salary) + 15,000 (replacement) = +10,000.
    delta = with_attrition.fan_chart["mean"].iloc[0] - without.fan_chart["mean"].iloc[0]
    assert 6_000 < delta < 14_000


def test_december_bonus_lands_on_the_month_labelled_december():
    emp = pd.DataFrame({"employee_id": [f"e{i}" for i in range(50)], "total_cost": np.full(50, 5_000.0)})
    r = run_monte_carlo(emp, annual_budget=3_000_000, monthly_attrition_rate=0.0, n_simulations=500, seed=1)
    fc = r.fan_chart.reset_index(drop=True)
    ratio = fc["mean"] / fc["mean"].shift(1)
    for i in range(1, len(fc)):
        month, prev = fc["ds"].iloc[i].month, fc["ds"].iloc[i - 1].month
        if month == 12:
            assert ratio.iloc[i] > 1.06, "December bonus missing from December"
        elif month not in (6, 7, 8) and prev != 12:
            assert ratio.iloc[i] < 1.01, f"unexpected jump in month {month}"
