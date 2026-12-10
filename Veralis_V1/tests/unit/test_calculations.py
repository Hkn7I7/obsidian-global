"""Unit tests for Veralis V1 - Calculations module."""

import pytest
from app.utils import calculate_interest


# --- Interest Calculation Tests ---

def test_calculate_interest_positive_values():
    """Test interest calculation with positive principal, rate, and years."""
    result = calculate_interest(1000, 0.05, 3)
    assert result == 150.0


def test_calculate_interest_zero_rate():
    """Test interest calculation with zero rate."""
    result = calculate_interest(1000, 0.0, 3)
    assert result == 0.0


def test_calculate_interest_zero_years():
    """Test interest calculation with zero years."""
    result = calculate_interest(1000, 0.05, 0)
    assert result == 0.0


def test_calculate_interest_zero_principal():
    """Test interest calculation with zero principal."""
    result = calculate_interest(0, 0.05, 3)
    assert result == 0.0


@pytest.mark.parametrize(
    "principal, rate, years, expected",
    [
        (1000, 0.05, 3, 150.0),
        (500, 0.03, 2, 30.0),
        (1000, 0.1, 1, 100.0),
        (0, 0.05, 3, 0.0),
        (1000, 0.0, 3, 0.0),
        (5000, 0.07, 5, 1750.0),
    ]
)
def test_calculate_interest_parametrized(principal, rate, years, expected):
    """Test interest calculation with various inputs (parametrized)."""
    result = calculate_interest(principal, rate, years)
    assert result == expected


def test_calculate_interest_negative_values_should_fail():
    """Test that negative values raise ValueError."""
    # Negative principal should raise ValueError
    try:
        calculate_interest(-100, 0.05, 3)
        assert False, "Expected ValueError for negative principal"
    except ValueError as e:
        assert "principal and years must be non-negative" in str(e)

    # Negative years should raise ValueError
    try:
        calculate_interest(100, -0.05, 3)
        assert False, "Expected ValueError for negative years"
    except ValueError as e:
        assert "principal and years must be non-negative" in str(e)