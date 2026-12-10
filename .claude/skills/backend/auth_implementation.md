# Authentication Implementation Skill

## Description
Authentication implementation: JWT, sessions, OAuth2, and modern auth patterns.

## When to Use
- Adding authentication to a new application
- Implementing secure user sessions
- Integrating third-party authentication providers

## Key Concepts
- JWT (JSON Web Tokens) creation and verification
- Session-based authentication
- OAuth2 and OpenID Connect
- Password hashing (bcrypt, argon2)
- Refresh token flow
- Authentication middleware
- Protected routes and endpoints
- Social login integration

## Tags
auth, jwt, sessions, oauth

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
# JWT token creation
import jwt
import datetime

token = jwt.encode(
    {
        "sub": user.id,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1),
        "roles": user.roles
    },
    SECRET_KEY,
    algorithm="HS256"
)

# Dependency injection in FastAPI
async def get_current_user(token: str = Depends(oauth2_scheme)):
    payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
    user = get_user_by_id(payload["sub"])
    return user
```