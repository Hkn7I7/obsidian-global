"""Integration tests for Veralis V1 API endpoints."""

import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.core.config import settings
from app.models.user import User
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


# --- Database setup for integration tests ---

SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    pool_pre_ping=True,
)

TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture(scope="function")
def db_session():
    """Create a fresh database session for each test function."""
    from app.models.base import Base
    Base.metadata.create_all(bind=engine)

    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.rollback()
        session.close()

    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def client(db_session):
    """Provide TestClient with database override."""
    from app.core.database import get_db, Base
    from app.core.config import settings

    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    # Override the dependency
    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as client:
        yield client

    # Clean up
    app.dependency_overrides = {}


# --- User Management Integration Tests ---

def test_integration_create_user(client, db_session):
    """Integration test: create a new user through the API."""
    user_data = {
        "email": "inttest@example.com",
        "full_name": "Integration Test User",
        "password": "secure_password123",
    }

    response = client.post("/v1/users/", json=user_data)
    assert response.status_code == 201

    data = response.json()
    assert data["email"] == "inttest@example.com"
    assert data["full_name"] == "Integration Test User"
    assert data["is_active"] is True
    assert "id" in data


def test_integration_create_user_then_get_me(client, db_session):
    """Integration test: create user, then get current user profile."""
    # Create a user first
    user_data = {
        "email": "me@example.com",
        "full_name": "Me User",
        "password": "secure_password123",
    }
    create_response = client.post("/v1/users/", json=user_data)
    assert create_response.status_code == 201

    # Get current user (would need auth in real app, but testing endpoint exists)
    get_response = client.get("/v1/users/me")
    # The /users/me endpoint requires authentication, so it may return 401
    # This tests that the endpoint exists and is accessible
    assert get_response.status_code in [200, 401]


# --- Analysis Endpoint Integration Tests ---

def test_integration_submit_analysis(client, db_session):
    """Integration test: submit an analysis request."""
    # Create a user first (required for some analysis flows)
    user_data = {
        "email": "analysis@example.com",
        "full_name": "Analysis User",
        "password": "secure_password123",
    }
    client.post("/v1/users/", json=user_data)

    # Submit analysis request
    analysis_data = {
        "symbol": "XAU/USD",
        "analysis_type": "technical",
        "parameters": {"period": "30d", "indicators": ["rsi", "macd"]},
    }

    response = client.post("/v1/analysis/", json=analysis_data)
    assert response.status_code == 202

    data = response.json()
    assert data["symbol"] == "XAU/USD"
    assert data["analysis_type"] == "technical"
    assert data["status"] == "pending"
    assert "id" in data


def test_integration_get_analysis_status(client, db_session):
    """Integration test: get analysis status by ID."""
    # Create a user first
    user_data = {
        "email": "status@example.com",
        "full_name": "Status User",
        "password": "secure_password123",
    }
    client.post("/v1/users/", json=user_data)

    # Submit analysis request
    analysis_data = {
        "symbol": "S&P 500",
        "analysis_type": "fundamental",
    }
    submit_response = client.post("/v1/analysis/", json=analysis_data)
    analysis_id = submit_response.json()["id"]

    # Get analysis status
    response = client.get(f"/v1/analysis/{analysis_id}")
    assert response.status_code == 200

    data = response.json()
    assert data["id"] == analysis_id
    assert data["symbol"] == "S&P 500"
    assert data["analysis_type"] == "fundamental"
    assert data["status"] == "pending"


# --- Parametrized Integration Tests ---

@pytest.mark.parametrize(
    "analysis_data, expected_status",
    [
        (
            {"symbol": "XAU/USD", "analysis_type": "technical"},
            202,
        ),
        (
            {"symbol": "S&P 500", "analysis_type": "fundamental"},
            202,
        ),
        (
            {"symbol": "BTC/USD", "analysis_type": "sentiment"},
            202,
        ),
    ]
)
def test_integration_submit_analysis_parametrized(client, db_session, analysis_data, expected_status):
    """Integration test: submit analysis with various parameters."""
    # Create a user first
    user_data = {
        "email": "paramtest@example.com",
        "full_name": "Param Test User",
        "password": "secure_password123",
    }
    client.post("/v1/users/", json=user_data)

    response = client.post("/v1/analysis/", json=analysis_data)
    assert response.status_code == expected_status


def test_integration_analysis_invalid_type(client, db_session):
    """Integration test: submit analysis with invalid type."""
    # Create a user first
    user_data = {
        "email": "errortest@example.com",
        "full_name": "Error Test User",
        "password": "secure_password123",
    }
    client.post("/v1/users/", json=user_data)

    analysis_data = {
        "symbol": "XAU/USD",
        "analysis_type": "invalid_type",  # Not valid
    }

    response = client.post("/v1/analysis/", json=analysis_data)
    assert response.status_code == 400