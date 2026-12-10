"""Utility functions for Veralis V1."""
from __future__ import annotations


def format_number(value: float, decimals: int = 2) -> str:
    """Format a number to a string with specified decimal places.

    Args:
        value: The number to format
        decimals: Number of decimal places (default: 2)

    Returns:
        String representation of the formatted number
    """
    return f"{value:.{decimals}f}"