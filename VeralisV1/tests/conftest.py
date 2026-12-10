"""Shared fixtures and configuration for Veralis V1 tests."""
from __future__ import annotations

import sys
from pathlib import Path

# Ensure src is on the path so tests can import from the project
src_path = Path(__file__).parent.parent / "src"
if str(src_path) not in sys.path:
    sys.path.insert(0, str(src_path))

# Import pytest to make fixtures available
import pytest  # noqa: E402

# Ensure database tables are created for tests
from src.core.db import Base, engine  # noqa: E402
from src.models.user import User  # noqa: E402

# Create all tables once per session
Base.metadata.create_all(bind=engine)  # noqa: E402


@pytest.fixture(autouse=True)
def reset_state():
    """Reset database state after each test."""
    yield
    # Rollback any changes to reset the state
    from src.core.db import SessionLocal  # noqa: E402
    db = SessionLocal()  # noqa: E402
    try:
        db.rollback()
    finally:
        db.close()