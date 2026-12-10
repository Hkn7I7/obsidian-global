# Async Programming Skill

## Description
Async programming: async/await, promises, event loop, and concurrency patterns.

## When to Use
- Building high-performance I/O-bound applications
- Working with async APIs and services
- Improving application responsiveness

## Key Concepts
- async and await keywords
- Event loop fundamentals
- Coroutines and tasks
- Concurrency vs parallelism
- Async generators
- Async context managers
- Error handling in async code
- Thread pool execution
- Async IO operations

## Tags
async, await, promises, event-loop

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```python
import asyncio

async def fetch_data(delay: int) -> dict:
    """Simulate an async API call."""
    await asyncio.sleep(delay)
    return {"data": f"results after {delay}s"}

async def main():
    # Run multiple async operations concurrently
    results = await asyncio.gather(
        fetch_data(1),
        fetch_data(2),
        fetch_data(3)
    )
    print(results)

# Run the event loop
asyncio.run(main())
```