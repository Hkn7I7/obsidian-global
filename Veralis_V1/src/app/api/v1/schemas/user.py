from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    """Model for creating a new user.

    Args:
        email: User's email address (valid email format)
        full_name: User's full name (optional)
        password: User's plaintext password (will be hashed)

    Returns:
        UserCreate representation with validated fields

    Raises:
        ValueError: If email format is invalid or password too short

    Example:
        >>> user_data = UserCreate(
        ...    email="user@example.com",
        ...    full_name="John Doe",
        ...    password="secure_password123"
        ...)
    """
    email: EmailStr
    full_name: Optional[str] = Field(default=None, max_length=100)
    password: str = Field(min_length=8, max_length=128)


class UserResponse(BaseModel):
    """Model for user response returned by API.

    Attributes:
        id: Unique user identifier
        email: User's email address
        full_name: User's full name (if provided)
        is_active: Whether the user account is active
        created_at: Timestamp when user was created

    Example:
        >>> user = UserResponse(
        ...    id=1,
        ...    email="user@example.com",
        ...    full_name="John Doe",
        ...    is_active=True,
        ...    created_at="2024-01-15T10:30:00Z"
        ...)
    """
    id: int
    email: EmailStr
    full_name: Optional[str] = None
    is_active: bool
    created_at: str


class UserLogin(BaseModel):
    """Model for user login credentials.

    Args:
        email: User's email address
        password: User's plaintext password

    Returns:
        Login credential validation status

    Raises:
        ValueError: If credentials are invalid

    Example:
        >>> credentials = UserLogin(
        ...    email="user@example.com",
        ...    password="secure_password123"
        ...)
    """
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    """Model for authentication token response.

    Attributes:
        access_token: JWT access token for authenticated requests
        token_type: Type of token (always "bearer")
        expires_in: Token expiration time in seconds

    Example:
        >>> token = TokenResponse(
        ...    access_token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        ...    token_type="bearer",
        ...    expires_in=3600
        ...)
    """
    access_token: str
    token_type: str = "bearer"
    expires_in: int