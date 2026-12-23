"""Pulse monitoring: Isolation Forest scores drift, not levels.

Regression: the forest scored each person's signal levels on the last day.
Levels mostly reflect role and seniority, so the early-warning feed was led by
structural outliers (on the medium Scenario A organization, 11 of the top 15
were network brokers and only 7 had a planted drift). It now scores each
person's change against their own baseline, in the signal's risk direction.
"""

import numpy as np
import pytest
from sklearn.metrics import roc_auc_score

from backend.services import pulse_service as ps
from backend.services.data_service import get_org


def _org(scenario: str, size: str):
    df = ps._add_scores(get_org(scenario, size).employees).reset_index(drop=True)
    series = ps._generate_signal_series(df, np.random.default_rng(77))
    return df, series, ps.drifting_mask(df)


@pytest.mark.parametrize("scenario,size", [("A", "small"), ("B", "small"), ("A", "medium")])
def test_scores_rank_drifting_people_first(scenario, size):
    _, series, truth = _org(scenario, size)
    scores = ps._isolation_forest_scores(ps._drift_features(series))
    assert roc_auc_score(truth, scores) >= 0.95


@pytest.mark.parametrize("scenario,size", [("A", "small"), ("A", "medium")])
def test_threshold_flags_few_people_without_drift(scenario, size):
    _, series, truth = _org(scenario, size)
    flagged = ps._isolation_forest_scores(ps._drift_features(series)) > ps.ANOMALY_THRESHOLD
    assert (flagged & ~truth).sum() / (~truth).sum() <= 0.08
    assert (flagged & truth).sum() / truth.sum() >= 0.55


def test_early_warning_is_led_by_drift_not_structure():
    df, _, truth = _org("A", "medium")
    feed = ps.build_pulse_data("A", "medium")["early_warning"]
    ids = {e["employee_id"] for e in feed}
    in_feed = df["employee_id"].isin(ids).to_numpy()
    assert (in_feed & truth).sum() >= 13            # of 15
    assert (in_feed & df["_is_nexus"].to_numpy()).sum() <= 3


def test_drift_features_ignore_a_persons_level():
    rng = np.random.default_rng(1)
    series = rng.normal(0, 1, (ps.N_DAYS, 4, ps.N_SIGNALS))
    shifted = series.copy()
    shifted[:, 1, :] += 50.0                          # same person, much higher level throughout
    np.testing.assert_allclose(ps._drift_features(series), ps._drift_features(shifted), atol=1e-9)


def test_improvement_is_not_an_anomaly():
    rng = np.random.default_rng(2)
    series = rng.normal(0, 1, (ps.N_DAYS, 60, ps.N_SIGNALS))
    series[ps.N_BASELINE:, :10, :] += 3.0 * ps.RISK_SIGN   # 10 people drift toward risk
    series[ps.N_BASELINE:, 10:20, :] -= 3.0 * ps.RISK_SIGN  # 10 people improve just as much
    feats = ps._drift_features(series)
    assert np.all(feats[10:20] < 0.5)                  # improvements score (near) zero
    scores = ps._isolation_forest_scores(feats)
    assert scores[:10].min() > scores[10:20].max()


def test_summary_anomaly_count_uses_the_threshold():
    _, series, _ = _org("B", "small")
    expected = int((ps._isolation_forest_scores(ps._drift_features(series)) > ps.ANOMALY_THRESHOLD).sum())
    assert ps.build_pulse_data("B", "small")["summary"]["anomaly_count"] == expected
