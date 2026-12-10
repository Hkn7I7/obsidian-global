"""Authentication module for Veralis V1.1."""

from __future__ import annotations

import secrets
from datetime import datetime, timedelta, timezone

from fastapi import Depends
from passlib.context import CryptContext
from jose import JWTError, jwt

from sqlalchemy.orm import Session

from src.core.db import Base, SessionLocal, engine, get_db
from src.models.user import User

# Password hashing with bcrypt via passlib
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT settings loaded from environment
SECRET_KEY = "veralis-dev-secret-key-must-be-replaced-with-env"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plaintext password against its hash."""
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    """Generate a password hash using bcrypt."""
    return pwd_context.hash(password)


def create_access_token(
    subject: str | int, expires_delta: timedelta | None = None
) -> str:
    """Create a JWT access token for the given subject."""
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode = {"exp": expire, "sub": str(subject)}
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def decode_access_token(token: str) -> dict | None:
    """Decode and validate a JWT access token, returning the payload or None."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except (JWTError, Exception):
        return None


def authenticate_user(email: str, password: str, db: Session) -> User | None:
    """Look up a user by email and verify their password; return User or None."""
    from src.models.user import User as UserModel

    user = db.query(UserModel).filter(UserModel.email == email).first()
    if not user:
        return None
    if not verify_password(password, user.hashed_password):
        return None
    return user


def get_current_user(
    token: str, db: Session = Depends(get_db)
) -> User | None:
    """Dependency: decode the JWT token and return the user, or None if invalid."""
    payload = decode_access_token(token)
    if payload is None:
        return None
    user_id: str | None = payload.get("sub")
    if user_id is None:
        return None

    user = db.query(User).filter(User.id == int(user_id)).first()
    if user is None:
        return None
    if not user.is_active:
        return None
    return user