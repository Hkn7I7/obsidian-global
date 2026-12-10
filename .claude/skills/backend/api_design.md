# API Design Skill

## Description
REST API design principles, endpoints, request/response formats, and best practices.

## When to Use
- Designing new API endpoints
- Planning API structure for a project
- Documenting existing APIs

## Key Concepts
- RESTful principles and conventions
- HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Resource naming conventions (plural nouns)
- Status codes and their meanings
- Request/response format (JSON)
- Error response structure
- Versioning strategies
- Pagination and filtering
- Rate limiting considerations

## Tags
api design, rest, endpoints, json

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```http
# GET /users - List all users
# GET /users/{id} - Get a specific user
# POST /users - Create a new user
# PUT /users/{id} - Update a user
# DELETE /users/{id} - Delete a user

# Response format
{
  "data": { ... },
  "meta": {
    "page": 1,
    "per_page": 15,
    "total": 100
  }
}

# Error response
{
  "error": {
    "code": "NOT_FOUND",
    "message": "User not found"
  }
}
```