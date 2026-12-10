# React State Management Skill

## Description
React state management using useState, useReducer, context API, and patterns for complex state.

## When to Use
- Managing complex state in React applications
- Need global state across multiple components
- Replacing Redux with React's built-in solutions

## Key Concepts
- useState for simple local state
- useReducer for complex state transitions
- Context API for global state
- Lifting state up pattern
- State management best practices
- useRef for mutable values without re-render

## Tags
react, state, usestate, usereducer

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```tsx
const [items, setItems] = useState([]);
const [form, setForm] = useState({ name: "", email: "" });

// useReducer for complex state
const [state, dispatch] = useReducer(reducer, initialState);

// Context Provider
const ThemeContext = React.createContext("light");

<ThemeContext.Provider value="dark">
  <App />
</ThemeContext.Provider>
```