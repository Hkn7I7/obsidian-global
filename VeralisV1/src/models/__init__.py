"""Pydantic models for Veralis V1 API."""

from __future__ import annotations

from pydantic import BaseModel, Field


class UserCreate(BaseModel):
    """Schema for creating a new user."""

    email: str = Field(
        ...,
        description="The user's email address",
        example="user@example.com",
    )
    password: str = Field(
        ...,
        description="The user's password (minimum 8 characters)",
        min_length=8,
        example="password123",
    )
    full_name: str | None = Field(
        default=None,
        description="The user's full name",
        max_length=255,
    )


class UserResponse(BaseModel):
    """Schema for user response in API calls."""

    id: int = Field(
        ...,
        description="Unique user identifier",
        ge=1,
    )
    email: str = Field(
        ...,
        description="The user's email address",
    )
    full_name: str | None = Field(
        default=None,
        description="The user's full name",
    )
    is_active: bool = Field(
        default=True,
        description="Whether the user account is active",
    )

    class Config:
        """Pydantic configuration."""

        from_attributes = True
        json_encoders = {}


class PositionCreate(BaseModel):
    """Schema for creating a new position."""

    ticker: str = Field(..., min_length=1, max_length=10, description="Stock ticker symbol (e.g., GC=F, AAPL)")
    quantity: float = Field(..., gt=0, description="Number of shares/units")
    avg_price: float = Field(..., gt=0, description="Average purchase price per unit")


class PositionResponse(BaseModel):
    """Schema for position response in API calls."""

    id: int = Field(
        ...,
        description="Unique position identifier",
        ge=1,
    )
    user_id: int = Field(
        ...,
        description="User who owns this position",
        ge=1,
    )
    ticker: str = Field(
        ...,
        description="Stock ticker symbol",
        min_length=1,
        max_length=10,
    )
    quantity: float = Field(
        ...,
        description="Number of shares/units owned",
        gt=0,
    )
    avg_price: float = Field(
        ...,
        description="Average purchase price per unit",
        gt=0,
    )
    created_at: datetime = Field(
        ...,
        description="Timestamp when position was created",
    )

    class Config:
        """Pydantic configuration."""

        from_attributes = True