# Color Theory Skill

## Description
Color theory: color harmony, contrast, accessibility, and psychological impacts.

## When to Use
- Choosing color palettes for designs
- Ensuring accessibility contrast
- Understanding color psychology
- Brand color system creation

## Key Concepts
- Color wheel and harmonies (complementary, analogous, triadic)
- Color contrast ratios (WCAG AA/AAA)
- Color psychology and meanings
- Accessible color choices
- Primary, secondary, accent colors
- Dark mode color systems
- Brand color consistency
- CSS color functions (oklch, lab)

## Tags
color theory, color harmony, contrast

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```css
/* WCAG contrast ratios */
:root {
  --primary: #0066cc;
  --primary-light: #4d99ff;
  --background: #ffffff;
  --text: #1a1a1a;
}

/* Accessible contrast (minimum 4.5:1) */
.button {
  background: var(--primary);
  color: var(--background);
  padding: 0.5rem 1rem;
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --background: #1a1a1a;
    --text: #ffffff;
    --primary: #4d99ff;
  }
}
```