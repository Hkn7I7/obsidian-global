# React Hooks Skill

## Description
React hooks: useState, useEffect, useContext, and custom hooks for modern React development.

## When to Use
- Building functional components in React
- Managing state and side effects in React
- Creating reusable custom hooks

## Key Concepts
- useState for local state management
- useEffect for side effects and lifecycle
- useContext for context consumption
- Custom hooks for logic reuse
- Rules of Hooks
- Hook dependencies array

## Tags
react, hooks, useState, useEffect

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```tsx
import { useState, useEffect } from 'react';

const Component = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    document.title = `You clicked ${count} times`;
  }, [count]);
  
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
};
```