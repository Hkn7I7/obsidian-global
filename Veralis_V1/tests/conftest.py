"""Shared fixtures and test configuration for Veralis V1."""

import pytest
from datetime import datetime, timezone
from fastapi.testclient import TestClient
from app.main import app
from app.core.config import settings
from app.models.user import User
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


# --- TestClient for FastAPI app ---

@pytest.fixture
def client():
    """Provide TestClient for FastAPI app."""
    with TestClient(app) as c:
        yield c


# --- Database fixtures ---

# Use an in-memory SQLite database for testing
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
    # Create all tables
    from app.models.base import Base
    Base.metadata.create_all(bind=engine)

    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.rollback()
        session.close()

    # Drop all tables after test
    Base.metadata.drop_all(bind=engine)


# --- Sample user fixture ---

@pytest.fixture
def sample_user_data():
    """Provide sample user data for tests."""
    return {
        "email": "testuser@example.com",
        "full_name": "Test User",
        "password": "secure_password123",
    }


@pytest.fixture
def sample_user(db_session, sample_user_data):
    """Create a sample user in the database for tests."""
    from passlib.context import CryptContext
    from app.schemas.user import UserCreate

    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    hashed_password = pwd_context.hash(sample_user_data["password"])

    user = User(
        email=sample_user_data["email"],
        full_name=sample_user_data["full_name"],
        hashed_password=hashed_password,
    )

    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    return user


# --- Override dependency for testing ---

@pytest.fixture(autouse=True)
def override_get_db(db_session):
    """Override the get_db dependency to use the test database session."""
    from app.core.database import get_db, Base, TestingSessionLocal

    def get_test_db():
        try:
            yield db_session
        finally:
            pass

    # Override the dependency
    from fastapi import Depends
    original_dependency = get_db
    app.dependency_overrides[original_dependency] = get_test_db

    yield

    # Clean up
    app.dependency_overrides = {}


# --- Markers configuration ---

# Add marker configurations in pytest.ini or pyproject.toml
# pytest.ini content:
# [tool.pytest markers]
#     unit = Unit tests
#     integration = Integration tests
#     slow = Slow tests