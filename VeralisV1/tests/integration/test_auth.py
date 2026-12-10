"""Integration tests for Veralis V1 authentication endpoints."""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from src.app.main import app

client = TestClient(app)


@pytest.fixture(autouse=True)
def reset_state():
    """Automatic cleanup after each test."""
    yield


@pytest.mark.integration
def test_register_user_success():
    """Test successful user registration."""
    response = client.post(
        "/auth/register",
        json={"email": "newuser@example.com", "password": "password123"},
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "newuser@example.com"
    assert "id" in data
    assert data["is_active"] is True


@pytest.mark.integration
def test_register_user_duplicate_email():
    """Test that duplicate email registration is rejected."""
    # Register first user
    client.post("/auth/register", json={"email": "test@example.com", "password": "password123"})
    # Try registering again with same email
    response = client.post(
        "/auth/register",
        json={"email": "test@example.com", "password": "different_password"},
    )
    assert response.status_code == 400
    assert "Email already registered" in response.json()["detail"]


@pytest.mark.integration
def test_login_success():
    """Test successful login with valid credentials."""
    # Register user first
    client.post("/auth/register", json={"email": "login@example.com", "password": "secretpass"})
    # Login with correct credentials
    response = client.post(
        "/auth/login",
        data={"username": "login@example.com", "password": "secretpass"},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


@pytest.mark.integration
def test_login_wrong_password():
    """Test that login rejects incorrect password."""
    # Register user first
    client.post("/auth/register", json={"email": "badpass@example.com", "password": "correct_password"})
    # Try login with wrong password
    response = client.post(
        "/auth/login",
        data={"username": "badpass@example.com", "password": "wrong_password"},
    )
    assert response.status_code == 401
    assert "Incorrect email or password" in response.json()["detail"]


@pytest.mark.integration
def test_get_users_me_with_token():
    """Test accessing protected route with valid token."""
    # Register user
    client.post("/auth/register", json={"email": "me@example.com", "password": "tokenpass"})
    # Login to get token
    login_response = client.post(
        "/auth/login",
        data={"username": "me@example.com", "password": "tokenpass"},
    )
    token = login_response.json()["access_token"]
    # Access protected route
    response = client.get(
        "/users/me",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "me@example.com"


@pytest.mark.integration
def test_get_users_me_unauthorized():
    """Test that protected route rejects unauthenticated access."""
    response = client.get("/users/me")
    assert response.status_code == 401
    assert "detail" in response.json()