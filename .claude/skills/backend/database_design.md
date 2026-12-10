# Database Design Skill

## Description
Database design: schemas, relationships, migrations, and best practices for data modeling.

## When to Use
- Designing new database schemas
- Planning data models for applications
- Creating migrations and schema changes

## Key Concepts
- Entity-relationship modeling
- Normalization and denormalization
- Primary and foreign keys
- Indexes and performance optimization
- Migration strategies (Alembic, Prisma)
- Relationship types (one-to-one, one-to-many, many-to-many)
- Schema documentation
- Connection pooling
- Database-specific optimizations

## Tags
database, schema, migrations, sql

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```sql
-- Example schema
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    user_id INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Index for performance
CREATE INDEX idx_posts_user_id ON posts(user_id);
```