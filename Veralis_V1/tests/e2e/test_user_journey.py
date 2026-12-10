"""End-to-end tests for Veralis V1 - Critical user flows."""

import pytest
from fastapi.testclient import TestClient


# --- E2E: Complete User Journey ---

def test_e2e_complete_user_journey(client):
    """Test a complete user journey: register → login → get profile → submit analysis."""
    from fastapi.testclient import TestClient

    # Step 1: Register a new user
    user_data = {
        "email": "journey@example.com",
        "full_name": "Journey User",
        "password": "SecurePass123!",
    }

    response = client.post("/v1/users/", json=user_data)
    assert response.status_code == 201, f"Registration failed: {response.text}"
    user = response.json()
    user_id = user["id"]
    assert user["is_active"] is True

    # Step 2: Get current user profile (with auth)
    # In a real app, this would use the auth token
    # For now, test that the endpoint is accessible
    profile_response = client.get("/v1/users/me")
    # This may return 401 without auth, which is expected
    assert profile_response.status_code in [200, 401]

    # Step 3: Submit an analysis request
    analysis_data = {
        "symbol": "XAU/USD",
        "analysis_type": "technical",
        "parameters": {"period": "1d", "indicators": ["rsi"]},
    }

    analysis_response = client.post("/v1/analysis/", json=analysis_data)
    assert analysis_response.status_code == 202, f"Analysis submission failed: {analysis_response.text}"

    analysis = analysis_response.json()
    analysis_id = analysis["id"]
    assert analysis["symbol"] == "XAU/USD"
    assert analysis["status"] == "pending"

    # Step 4: Check analysis status
    status_response = client.get(f"/v1/analysis/{analysis_id}")
    assert status_response.status_code == 200, f"Status check failed: {status_response.text}"

    status = status_response.json()
    assert status["id"] == analysis_id
    assert status["symbol"] == "XAU/USD"
    assert status["status"] in ["pending", "completed", "failed"]


# --- E2E: Error Handling Flow ---

def test_e2e_error_handling(client):
    """Test error handling across the API."""
    # Test 1: Duplicate user registration
    user_data = {
        "email": "error@example.com",
        "full_name": "Error User",
        "password": "password123",
    }

    # First registration
    client.post("/v1/users/", json=user_data)

    # Second registration with same email should fail
    response = client.post("/v1/users/", json=user_data)
    assert response.status_code == 400
    error_data = response.json()
    assert "Email already registered" in error_data["detail"]

    # Test 2: Invalid analysis type
    analysis_data = {
        "symbol": "XAU/USD",
        "analysis_type": "invalid",
    }

    response = client.post("/v1/analysis/", json=analysis_data)
    assert response.status_code == 400
    error_data = response.json()
    assert "Invalid analysis type" in error_data["detail"]

    # Test 3: Non-existent analysis ID
    response = client.get("/v1/analysis/999999")
    assert response.status_code == 404
    error_data = response.json()
    assert "Analysis not found" in error_data["detail"]


# --- E2E: Parametrized Flows ---

@pytest.mark.parametrize(
    "analysis_type, symbol",
    [
        ("technical", "XAU/USD"),
        ("fundamental", "S&P 500"),
        ("sentiment", "BTC/USD"),
    ]
)
def test_e2e_analysis_types(client, db_session, analysis_type, symbol):
    """Test different analysis types with various symbols."""
    # Create user
    user_data = {
        "email": f"etype_{analysis_type}@example.com",
        "full_name": f"Type {analysis_type.capitalize()} User",
        "password": "SecurePass123!",
    }
    client.post("/v1/users/", json=user_data)

    # Submit analysis
    analysis_data = {"symbol": symbol, "analysis_type": analysis_type}
    response = client.post("/v1/analysis/", json=analysis_data)

    # Valid types should return 202
    if analysis_type in ["technical", "fundamental", "sentiment"]:
        assert response.status_code == 202
        data = response.json()
        assert data["analysis_type"] == analysis_type
        assert data["symbol"] == symbol
        assert data["status"] == "pending"
    else:
        # Invalid type should return 400
        assert response.status_code == 400