# FastAPI REST API Skill

## Description
FastAPI REST API development for building modern web APIs in Python.

## When to Use
- Building RESTful APIs quickly
- Need automatic OpenAPI documentation
- Building Python backends with type safety

## Key Concepts
- FastAPI framework fundamentals
- Pydantic models for request/response validation
- Route parameters and query strings
- Dependency injection
- Async support with async/await
- Authentication (JWT, OAuth2)
- Database integration with SQLAlchemy

## Tags
fastapi, api, rest, python

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float
    description: str | None = None

@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q, "item": {"name": "Foo", "price": 42}}
```