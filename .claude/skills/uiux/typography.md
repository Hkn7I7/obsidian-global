# Typography Skill

## Description
Typography principles: font pairing, hierarchy, readability, and text styling.

## When to Use
- Designing readable and appealing text
- Creating visual hierarchy in interfaces
- Brand typography systems

## Key Concepts
- Font pairing and combinations
- Hierarchy (headings, body, captions)
- Line length and line height
- Readability across devices
- Web-safe fonts vs web fonts
- Accessible typography
- Scale and rhythm
- Vertical rhythm and baseline grid

## Tags
typography, font pairing, hierarchy

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```css
/* Typography scale example */
:root {
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 2rem;       /* 32px */
}

/* Hierarchy example */
h1 { font-size: var(--text-3xl); font-weight: 700; line-height: 1.1; }
h2 { font-size: var(--text-2xl); font-weight: 700; line-height: 1.2; }
h3 { font-size: var(--text-xl); font-weight: 600; line-height: 1.3; }
p { font-size: var(--text-base); font-weight: 400; line-height: 1.6; }
```