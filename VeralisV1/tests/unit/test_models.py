"""Unit tests for Veralis V1 Pydantic models."""

from __future__ import annotations

import pytest

from src.models import UserCreate, UserResponse


@pytest.mark.unit
def test_user_create_defaults():
    """Test UserCreate with required fields only."""
    user_in = UserCreate(email="test@example.com")
    assert user_in.email == "test@example.com"
    assert user_in.full_name is None


@pytest.mark.unit
def test_user_create_with_full_name():
    """Test UserCreate with email and full_name."""
    user_in = UserCreate(email="user@test.com", full_name="Test User")
    assert user_in.email == "user@test.com"
    assert user_in.full_name == "Test User"


@pytest.mark.unit
def test_user_response_defaults():
    """Test UserResponse with minimal fields."""
    user_out = UserResponse(id=1, email="user@example.com")
    assert user_out.id == 1
    assert user_out.email == "user@example.com"
    assert user_out.full_name is None
    assert user_out.is_active is True


@pytest.mark.unit
def test_user_response_all_fields():
    """Test UserResponse with all fields populated."""
    user_out = UserResponse(
        id=42,
        email="full@test.com",
        full_name="Full Name",
        is_active=False,
    )
    assert user_out.id == 42
    assert user_out.email == "full@test.com"
    assert user_out.full_name == "Full Name"
    assert user_out.is_active is False


@pytest.mark.unit
def test_user_response_round_trip():
    """Test UserResponse can be constructed from UserCreate."""
    user_in = UserCreate(email="roundtrip@test.com", full_name="Round Trip")
    user_out = UserResponse(
        id=1,
        email=user_in.email,
        full_name=user_in.full_name,
        is_active=True,
    )
    assert user_out.email == user_in.email
    assert user_out.full_name == user_in.full_name
    assert user_out.id == 1
    assert user_out.is_active is True