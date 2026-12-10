# Phase 3: Architecture (continued) - Veralis V1 SaaS Project

## FastAPI Application Entry Point

### main.py - Application Initialization

```python
#!/usr/bin/env python3
"""Veralis V1 - FastAPI application entry point.

Veralis V1 is a SaaS platform for strategic analysis and trend tracking
across geopolitical, economic, and psychological domains.

This module initializes the FastAPI application with middleware,
configuration, and route registration.
"""

import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

from app.core.config import settings

# Configure structured logging
logging.basicConfig(
    level=getattr(logging, settings.LOG_LEVEL, logging.INFO),
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)

# Create FastAPI application
app = FastAPI(
    title="Veralis V1 API",
    description="SaaS platform for strategic analysis and trend tracking",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

# CORS middleware - configure with specific origins, not "*"
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "PATCH"],
    allow_headers=["*"],
)

# Trusted host middleware for security
if settings.ALLOWED_HOSTS:
    app.add_middleware(
        TrustedHostMiddleware,
        allowed_hosts=settings.ALLOWED_HOSTS,
    )

# Health check endpoint
@app.get("/health", tags=["root"], summary="Health check endpoint")
def health_check():
    """Return the health status of the API.
    
    Returns:
        Status object indicating the API is running
    
    Example:
        >>> from fastapi.testclient import TestClient
        >>> from app.main import app
        >>> client = TestClient(app)
        >>> response = client.get("/health")
        >>> response.status_code
        200
        {"status": "healthy"}
    """
    return {"status": "healthy", "service": "veralis-v1-api"}


# Root endpoint
@app.get("/", tags=["root"], summary="API root endpoint")
def root():
    """Return API information and available routes.
    
    Returns:
        Dictionary with API title, version, and documentation URLs
    
    Example:
        >>> from fastapi.testclient import TestClient
        >>> from app.main import app
        >>> client = TestClient(app)
        >>> response = client.get("/")
        >>> response.json()
        {'message': 'Veralis V1 API', 'version': '1.0.0', 'docs': '/api/docs'}
    """
    return {
        "message": "Veralis V1 API",
        "version": "1.0.0",
        "documentation": "/api/docs",
    }
```

---

## Core Configuration

### config.py - Environment Settings

```python
from typing import List
from pydantic import BaseSettings, Field, validator


class Settings(BaseSettings):
    """Application settings loaded from environment variables.
    
    All configuration comes from environment variables per CLAUDE.md security guidelines.
    Never hardcode credentials or sensitive values.
    """
    
    # Application
    ENVIRONMENT: str = Field(
        default="development",
        description="Application environment: development, staging, or production"
    )
    LOG_LEVEL: str = Field(
        default="INFO",
        description="Logging level: DEBUG, INFO, WARNING, ERROR, CRITICAL"
    )
    DEBUG: bool = Field(
        default=False,
        description="Enable debug mode (development only)"
    )
    
    # Security
    SECRET_KEY: str = Field(
        description="Secret key for JWT signing and cryptographic operations",
        min_length=32,
    )
    ALGORITHM: str = Field(
        default="HS256",
        description="Algorithm for JWT token signing"
    )
    ACCESS_TOKEN_EXPIRE_MINUTES: int = Field(
        default=30,
        ge=1,
        le=43200,
        description="Access token expiration time in minutes"
    )
    REFRESH_TOKEN_EXPIRE_DAYS: int = Field(
        default=7,
        ge=1,
        le=365,
        description="Refresh token expiration time in days"
    )
    
    # CORS
    CORS_ORIGINS: List[str] = Field(
        default=["http://localhost:3000"],
        description="Allowed CORS origins (cors origins for development)"
    )
    ALLOWED_HOSTS: List[str] = Field(
        default=["localhost", "127.0.0.1"],
        description="Allowed hosts for trusted host middleware"
    )
    
    # Database
    DATABASE_URL: str = Field(
        default="postgresql://localhost/veralis_v1",
        description="PostgreSQL connection URL for the application database"
    )
    
    # Authentication
    ANTHROPIC_AUTH_TOKEN: str = Field(
        description="Auth token for Anthropic gateway (treating as sensitive)",
        env="ANTHROPIC_AUTH_TOKEN",
    )
    ANTHROPIC_BASE_URL: str = Field(
        default="http://127.0.0.1:31415",
        description="Base URL for Anthropic local gateway only"
    )
    
    # Feature flags
    ENABLE_ANALYSIS: bool = Field(
        default=True,
        description="Enable analysis endpoints"
    )
    ENABLE_TRENDS: bool = Field(
        default=True,
        description="Enable trend analysis endpoints"
    )
    
    class Config:
        """Pydantic configuration."""
        case_sensitive = True
        env_file = ".env"
        env_file_encoding = "utf-8"
    
    @validator("ENVIRONMENT")
    def validate_environment(cls, v):
        """Validate environment value."""
        valid_envs = ["development", "staging", "production"]
        if v not in valid_envs:
            raise ValueError(f"ENVIRONMENT must be one of {valid_envs}")
        return v
    
    @validator("SECRET_KEY")
    def validate_secret_key_length(cls, v):
        """Ensure secret key meets minimum length requirements."""
        if len(v) < 32:
            raise ValueError("SECRET_KEY must be at least 32 characters")
        return v


# Create settings instance
settings = Settings()


def get_settings():
    """Get the application settings instance.
    
    Returns:
        Settings: The configured settings object
    """
    return settings
```

---

## Database Design (SQLAlchemy ORM)

### database.py - SQLAlchemy Setup

```python
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# Create SQLAlchemy engine
engine = create_engine(
    settings.DATABASE_URL,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True,
    echo=settings.ENVIRONMENT == "development",
)

# Create session factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

# Create base class for ORM models
Base = declarative_base()


def get_db():
    """Database dependency for FastAPI routes.
    
    Yields:
        Session: SQLAlchemy database session
    
    Usage:
        >>> from fastapi import Depends
        >>> from sqlalchemy.orm import Session
        >>> def get_user(db: Session = Depends(get_db)):
        ...     # Use db session here
        ...     pass
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

---

## SQLAlchemy ORM Models

### models/user.py - User Table

```python
from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from sqlalchemy.sql import func
from app.models.base import Base


class User(Base):
    """SQLAlchemy ORM model for users.
    
    Attributes:
        id: Primary key
        email: User email address (unique)
        full_name: Optional full name
        hashed_password: Hashed password for authentication
        is_active: Whether the user account is active
        is_superuser: Whether the user has admin privileges
        created_at: Timestamp when user was created
        updated_at: Timestamp when user was last updated
    
    Example:
        >>> from app.models.user import User
        >>> user = User(
        ...    email="user@example.com",
        ...    full_name="John Doe",
        ...    hashed_password="argon2:$r$...",
        ...    is_active=True,
        ... )
    """
    __tablename__ = "users"
    
    id: int = Column(Integer, primary_key=True, index=True)
    email: str = Column(String(255), unique=True, index=True, nullable=False)
    full_name: str = Column(String(100), nullable=True)
    hashed_password: str = Column(String(255), nullable=False)
    is_active: bool = Column(Boolean, default=True, nullable=False)
    is_superuser: bool = Column(Boolean, default=False, nullable=False)
    created_at: datetime = Column(
        DateTime(timezone=True),
        default=func.now(),
        nullable=False,
    )
    updated_at: datetime = Column(
        DateTime(timezone=True),
        default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
    
    def __repr__(self) -> str:
        """String representation of the User model."""
        return f"<User(id={self.id}, email={self.email})>"
    
    def is_valid(self) -> bool:
        """Check if the user account is valid and active."""
        return self.is_active and not self.is_superuser  # noqa: E702
```

### models/analysis.py - Analysis Table

```python
from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, Text, Float
from sqlalchemy.sql import func
from app.models.base import Base


class Analysis(Base):
    """SQLAlchemy ORM model for analysis requests.
    
    Attributes:
        id: Primary key
        symbol: Financial symbol or identifier
        analysis_type: Type of analysis (technical/fundamental/sentiment)
        status: Current status (pending/completed/failed)
        result: JSON result data (optional)
        parameters: JSON parameters used for the analysis
        created_at: Timestamp when request was created
        completed_at: Timestamp when analysis completed
    
    Example:
        >>> from app.models.analysis import Analysis
        >>> analysis = Analysis(
        ...    symbol="XAU/USD",
        ...    analysis_type="technical",
        ...    status="pending",
        ...    parameters={"period": "30d", "indicators": ["rsi"]},
        ... )
    """
    __tablename__ = "analyses"
    
    id: int = Column(Integer, primary_key=True, index=True)
    symbol: str = Column(String(50), nullable=False)
    analysis_type: str = Column(String(20), nullable=False)
    status: str = Column(String(20), default="pending", nullable=False)
    result: str = Column(Text, nullable=True)  # JSON stored as text
    parameters: str = Column(Text, nullable=True)  # JSON stored as text
    created_at: datetime = Column(
        DateTime(timezone=True),
        default=func.now(),
        nullable=False,
    )
    completed_at: datetime = Column(
        DateTime(timezone=True),
        nullable=True,
    )
    
    def __repr__(self) -> str:
        """String representation of the Analysis model."""
        return f"<Analysis(id={self.id}, symbol={self.symbol}, status={self.status})>"
```

---

## API Route Structure

### v1/endpoints/health.py - Health Check Endpoint

```python
from fastapi import APIRouter, status
from typing import Dict

router = APIRouter(
    prefix="/v1",
    tags=["v1"],
    responses={404: {"description": "Not found"}},
)


@router.get(
    "/health",
    summary="Health check for v1 API",
    description="Return the health status of the v1 API service.",
    response_model=Dict[str, str],
)
def health_check() -> Dict[str, str]:
    """Health check endpoint.
    
    Returns:
        Dictionary with status information
    
    Example:
        >>> from fastapi.testclient import TestClient
        >>> client = TestClient(router)
        >>> response = client.get("/v1/health")
        >>> response.status_code
        200
        {"status": "healthy"}
    """
    return {"status": "healthy", "service": "veralis-v1-api-v1"}
```

### v1/endpoints/users.py - User Management Endpoints

```python
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.testclient import TestClient

from app.core.database import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserResponse, UserLogin
from app.core.security import authenticate_user, create_access_token

router = APIRouter(
    prefix="/users",
    tags=["v1 - Users"],
    responses={404: {"description": "Not found"}, 401: {"description": "Unauthorized"}},
)


@router.post(
    "/",
    summary="Create a new user",
    description="Register a new user account with email and password.",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_user(
    user_in: UserCreate,
    db: Session = Depends(get_db),
) -> UserResponse:
    """Create a new user account.
    
    Args:
        user_in: User creation data (email, full_name, password)
        db: Database session dependency
    
    Returns:
        User response model with created user data
    
    Raises:
        400: If user with this email already exists
        422: If validation fails
    
    Example:
        >>> from fastapi.testclient import TestClient
        >>> from app.main import app
        >>> client = TestClient(app)
        >>> user_data = {"email": "newuser@example.com", "password": "secure123"}
        >>> response = client.post("/v1/users/", json=user_data)
        >>> response.status_code
        201
    """
    # Check if user already exists
    existing_user = db.query(User).filter(User.email == user_in.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )
    
    # Hash password and create user
    from app.core.security import hash_password
    hashed_password = hash_password(user_in.password)
    
    db_user = User(
        email=user_in.email,
        full_name=user_in.full_name,
        hashed_password=hashed_password,
    )
    
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return UserResponse(
        id=db_user.id,
        email=db_user.email,
        full_name=db_user.full_name,
        is_active=db_user.is_active,
        created_at=db_user.created_at.isoformat() if db_user.created_at else "",
    )


@router.get(
    "/me",
    summary="Get current user profile",
    description="Return the profile of the currently authenticated user.",
    response_model=UserResponse,
)
def get_current_user(
    db: Session = Depends(get_db),
) -> UserResponse:
    """Get current user profile (placeholder - auth would provide user).
    
    Args:
        db: Database session dependency
    
    Returns:
        User response model
    
    Example:
        >>> from fastapi.testclient import TestClient
        >>> client = TestClient(app)
        >>> response = client.get("/v1/users/me")
        >>> response.status_code
        200
    """
    # In a real implementation, the user would come from authentication
    # For now, return a placeholder
    return UserResponse(
        id=1,
        email="user@example.com",
        full_name="Test User",
        is_active=True,
        created_at="2024-01-15T10:30:00Z",
    )
```

### v1/endpoints/analysis.py - Analysis Endpoints

```python
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.analysis import Analysis
from app.schemas.analysis import AnalysisRequest, AnalysisResponse, AnalysisStatus

router = APIRouter(
    prefix="/analysis",
    tags=["v1 - Analysis"],
    responses={404: {"description": "Not found"}},
)


@router.post(
    "/",
    summary="Submit an analysis request",
    description="Submit a new analysis request for a symbol.",
    response_model=AnalysisResponse,
    status_code=status.HTTP_202_ACCEPTED,
)
def submit_analysis(
    analysis_in: AnalysisRequest,
    db: Session = Depends(get_db),
) -> AnalysisResponse:
    """Submit a new analysis request.
    
    Args:
        analysis_in: Analysis request data (symbol, analysis_type, parameters)
        db: Database session dependency
    
    Returns:
        Analysis response with created request ID
    
    Raises:
        400: If analysis type is invalid or symbol is empty
    
    Example:
        >>> from fastapi.testclient import TestClient
        >>> client = TestClient(app)
        >>> request = {"symbol": "XAU/USD", "analysis_type": "technical"}
        >>> response = client.post("/v1/analysis/", json=request)
        >>> response.status_code
        202
    """
    # Validate analysis type
    valid_types = ["technical", "fundamental", "sentiment"]
    if analysis_in.analysis_type not in valid_types:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid analysis type. Must be one of: {valid_types}",
        )
    
    # Create analysis record
    db_analysis = Analysis(
        symbol=analysis_in.symbol,
        analysis_type=analysis_in.analysis_type,
        status="pending",
        parameters=analysis_in.parameters or {},
    )
    
    db.add(db_analysis)
    db.commit()
    db.refresh(db_analysis)
    
    return AnalysisResponse(
        id=db_analysis.id,
        symbol=db_analysis.symbol,
        analysis_type=db_analysis.analysis_type,
        status=db_analysis.status,
        result=None,
        created_at=db_analysis.created_at.isoformat() if db_analysis.created_at else "",
        completed_at=None,
    )


@router.get(
    "/{analysis_id}",
    summary="Get analysis status",
    description "Retrieve the status and results of an analysis request.",
    response_model=AnalysisResponse,
)
def get_analysis_status(
    analysis_id: int,
    db: Session = Depends(get_db),
) -> AnalysisResponse:
    """Get the status of an analysis request.
    
    Args:
        analysis_id: The ID of the analysis to check
        db: Database session dependency
    
    Returns:
        Analysis response with current status
    
    Raises:
        404: If analysis not found
    
    Example:
        >>> from fastapi.testclient import TestClient
        >>> client = TestClient(app)
        >>> response = client.get("/v1/analysis/42")
        >>> response.status_code
        200
    """
    db_analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if db_analysis is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Analysis not found",
        )
    
    return AnalysisResponse(
        id=db_analysis.id,
        symbol=db_analysis.symbol,
        analysis_type=db_analysis.analysis_type,
        status=db_analysis.status,
        result=None,  # Would be populated if analysis completed
        created_at=db_analysis.created_at.isoformat() if db_analysis.created_at else "",
        completed_at=db_analysis.completed_at.isoformat() if db_analysis.completed_at else None,
    )
```

---

## Security Middleware

### security.py - Authentication and Security

```python
import jwt
from datetime import datetime, timedelta, timezone
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from app.core.config import settings
from app.models.user import User
from app.core.database import SessionLocal


# HTTP Bearer token scheme
security = HTTPBearer(auto_error=False)


def hash_password(password: str) -> str:
    """Hash a password using bcrypt or argon2.
    
    Args:
        password: Plaintext password
    
    Returns:
        Hashed password string
    
    Example:
        >>> hash_password("mysecret")
        'argon2:$r$...'
    """
    import bcrypt
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash.
    
    Args:
        plain_password: Plaintext password to verify
        hashed_password: Stored hash to verify against
    
    Returns:
        True if password matches, False otherwise
    
    Example:
        >>> verify_password("mysecret", "$2b$12$...")
        True
    """
    import bcrypt
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))


def create_access_token(
    subject: str or int,
    expires_delta: timedelta = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES),
) -> str:
    """Create a JWT access token.
    
    Args:
        subject: Token subject (user ID or email)
        expires_delta: Time delta until expiration
    
    Returns:
        Encoded JWT token string
    
    Example:
        >>> token = create_access_token("user@example.com")
        >>> len(token)
        > 0
    """
    import jwt as pyjwt
    
    now = datetime.now(timezone.utc)
    exp = now + expires_delta
    
    to_encode = {"exp": exp, "iat": now, "sub": str(subject)}
    
    encoded_jwt = pyjwt.encode(
        to_encode,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM,
    )
    return encoded_jwt


def decode_access_token(token: str) -> dict:
    """Decode and validate a JWT access token.
    
    Args:
        token: JWT token string
    
    Returns:
        Decoded token payload
    
    Raises:
        401: If token is invalid or expired
    """
    import jwt as pyjwt
    
    try:
        payload = pyjwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM],
        )
        return payload
    except pyjwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired",
        )
    except pyjwt.JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token",
        )


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> User:
    """Get the current authenticated user from JWT token.
    
    Args:
        credentials: Bearer token credentials
    
    Returns:
        User model instance
    
    Raises:
        401: If token is invalid or user not found
    """
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication credentials were not provided",
        )
    
    token = credentials.credentials
    payload = decode_access_token(token)
    
    user_id: str = payload.get("sub")
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication payload",
        )
    
    # Fetch user from database
    db = SessionLocal()
    try:
        user = db.query(User).filter(User.id == int(user_id)).first()
        if user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found",
            )
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User account is disabled",
            )
        return user
    finally:
        db.close()
```