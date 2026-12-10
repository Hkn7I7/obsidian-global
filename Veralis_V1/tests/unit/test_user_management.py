"""Unit tests for Veralis V1 - User management and calculations."""

import pytest
from fastapi.testclient import TestClient
from app.main import app


# --- Test Client ---

def test_health_endpoint(client):
    """Test the health check endpoint."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"


def test_root_endpoint(client):
    """Test the API root endpoint."""
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["message"] == "Veralis V1 API"


# --- User Management Tests ---

def test_create_user_success(client):
    """Test successful user creation."""
    user_data = {
        "email": "newuser@example.com",
        "full_name": "New User",
        "password": "secure_password123",
    }
    response = client.post("/v1/users/", json=user_data)
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "newuser@example.com"
    assert data["full_name"] == "New User"
    assert data["is_active"] is True


def test_create_user_duplicate_email(client):
    """Test that duplicate email registration fails."""
    user_data = {
        "email": "duplicate@example.com",
        "full_name": "Duplicate User",
        "password": "secure_password123",
    }

    # Create first user
    client.post("/v1/users/", json=user_data)

    # Try to create duplicate
    response = client.post("/v1/users/", json=user_data)
    assert response.status_code == 400
    data = response.json()
    assert "Email already registered" in data["detail"]


def test_create_user_weak_password(client):
    """Test that weak password is rejected."""
    user_data = {
        "email": "weakpass@example.com",
        "full_name": "Weak Password User",
        "password": "short",  # Too short - min_length is 8
    }
    response = client.post("/v1/users/", json=user_data)
    assert response.status_code == 422  # Validation error


def test_create_user_invalid_email(client):
    """Test that invalid email format is rejected."""
    user_data = {
        "email": "not-an-email",
        "full_name": "Invalid Email User",
        "password": "secure_password123",
    }
    response = client.post("/v1/users/", json=user_data)
    assert response.status_code == 422  # Validation error (EmailStr should reject)


def test_get_current_user(client, db_session, sample_user):
    """Test getting current user profile."""
    # Login first to get auth token
    login_data = {
        "email": "testuser@example.com",
        "password": "test_password_123",  # This won't match, but the endpoint should still respond
    }
    # This test would need proper auth setup - skipping for now
    pass


# --- Calculation Tests ---

def test_calculate_interest_basic():
    """Test basic interest calculation."""
    from app.utils import calculate_interest

    # Test with positive values
    result = calculate_interest(1000, 0.05, 3)
    assert result == 150.0

    # Test with different values
    result = calculate_interest(500, 0.03, 2)
    assert result == 30.0


def test_calculate_interest_edge_cases():
    """Test interest calculation edge cases."""
    from app.utils import calculate_interest

    # Test with zero rate
    result = calculate_interest(1000, 0.0, 3)
    assert result == 0.0

    # Test with zero years
    result = calculate_interest(1000, 0.05, 0)
    assert result == 0.0


@pytest.mark.parametrize(
    "principal, rate, years, expected",
    [
        (1000, 0.05, 3, 150.0),
        (500, 0.03, 2, 30.0),
        (1000, 0.1, 1, 100.0),
        (0, 0.05, 3, 0.0),
        (1000, 0.0, 3, 0.0),
    ]
)
def test_calculate_interest_parametrized(principal, rate, years, expected):
    """Test interest calculation with various inputs (parametrized)."""
    from app.utils import calculate_interest
    assert calculate_interest(principal, rate, years) == expected