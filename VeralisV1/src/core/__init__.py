"""Core configuration and utilities for Veralis V1."""
from __future__ import annotations

from pydantic import BaseModel, Field


class Settings(BaseModel):
    """Application settings loaded from environment variables."""

    environment: str = Field(default="development", description="Deployment environment")
    debug: bool = Field(default=False, description="Debug mode flag")
    api_prefix: str = Field(default="/api/v1", description="API version prefix")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = Field(
        default=30,
        description="Access token expiration time in minutes",
    )

    class Config:
        """Pydantic config."""

        arbitrary_types = True


# Singleton instance - loaded from environment in production
settings = Settings()