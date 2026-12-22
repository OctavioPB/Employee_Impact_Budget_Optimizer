"""Pulse monitoring: CUSUM drift alerts against the synthetic ground truth.

Regression: signals were generated as a cumulative random walk, which is not
stationary, so CUSUM against a fixed baseline alerted for every employee
("CUSUM alerts: 50" of 50). Signals are now stationary with a drift planted
only for High/Critical-risk employees, and CUSUM runs on AR(1)-whitened series.
"""

import numpy as np
import pytest

from backend.services import pulse_service as ps
from backend.services.data_service import get_org


def _flags_and_truth(scenario: str, size: str):
    df = ps._add_scores(get_org(scenario, size).employees).reset_index(drop=True)
    series = ps._generate_signal_series(df, np.random.default_rng(77))
    flags = ps._cusum_alerts(series).sum(axis=1) >= ps.CUSUM_MIN_SIGNALS
    return df, series, flags, ps.drifting_mask(df)


@pytest.mark.parametrize("scenario,size", [("A", "small"), ("B", "small"), ("C", "small"), ("A", "medium")])
def test_alerts_track_the_planted_drift(scenario, size):
    _, _, flags, truth = _flags_and_truth(scenario, size)
    false_alarm_rate = (flags & ~truth).sum() / (~truth).sum()
    detection_rate = (flags & truth).sum() / truth.sum()
    assert false_alarm_rate <= 0.05
    assert detection_rate >= 0.90


def test_cusum_no_longer_alerts_for_everyone():
    summary = ps.build_pulse_data("A", "small")["summary"]
    assert 0 < summary["cusum_alert_count"] < summary["headcount"] / 2


def test_summary_count_uses_the_two_signal_rule():
    _, _, flags, _ = _flags_and_truth("B", "small")
    assert ps.build_pulse_data("B", "small")["summary"]["cusum_alert_count"] == int(flags.sum())


def test_signals_without_drift_are_stationary():
    _, series, _, truth = _flags_and_truth("A", "medium")
    stable = series[:, ~truth, :]
    first, last = stable[: ps.N_BASELINE].mean(axis=0), stable[ps.N_BASELINE:].mean(axis=0)
    # Mean change from baseline to the recent window, in daily standard deviations
    shift = np.abs(last - first) / ps.NOISE_SCALES
    assert np.median(shift) < 0.5


def test_planted_drift_moves_in_each_signals_risk_direction():
    _, series, _, truth = _flags_and_truth("A", "medium")
    drifting = series[:, truth, :]
    change = drifting[-5:].mean(axis=(0, 1)) - drifting[: ps.N_BASELINE].mean(axis=(0, 1))
    assert np.all(np.sign(change) == ps.RISK_SIGN)


def test_whitening_controls_false_alarms_on_autocorrelated_noise():
    """Real metadata is autocorrelated; persistence must not be read as drift.

    Measured over 5 x 2,000 series: without whitening, AR(1) noise with
    phi = 0.6 is flagged for 59.5 % of people; whitened, 6.2 %. The remaining
    inflation over uncorrelated noise (1.4 %) comes from estimating phi on 69
    baseline days.
    """
    rng = np.random.default_rng(5)
    n, phi = 2000, 0.6
    e = np.zeros((ps.N_DAYS, n, ps.N_SIGNALS))
    e[0] = rng.normal(0, 1, (n, ps.N_SIGNALS))
    for t in range(1, ps.N_DAYS):
        e[t] = phi * e[t - 1] + rng.normal(0, np.sqrt(1 - phi ** 2), (n, ps.N_SIGNALS))
    flags = ps._cusum_alerts(e).sum(axis=1) >= ps.CUSUM_MIN_SIGNALS
    assert flags.mean() <= 0.10


def test_cusum_detects_a_sustained_two_sigma_shift():
    rng = np.random.default_rng(6)
    n = 200
    series = rng.normal(0, 1, (ps.N_DAYS, n, ps.N_SIGNALS))
    series[ps.N_BASELINE:, :, :] += 2.0 * ps.RISK_SIGN   # step shift in every risk direction
    flags = ps._cusum_alerts(series).sum(axis=1) >= ps.CUSUM_MIN_SIGNALS
    assert flags.mean() >= 0.95
