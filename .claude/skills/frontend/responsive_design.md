# Responsive Design Skill

## Description
Responsive design principles and mobile-first approach for web applications.

## When to Use
- Building websites that work on all screen sizes
- Creating mobile-friendly interfaces
- Ensuring accessibility across devices

## Key Concepts
- Mobile-first design approach
- CSS media queries
- Flexible grids and layouts
- Responsive images and typography
- Viewport meta tag
- Testing on multiple devices
- Touch target sizing

## Tags
responsive, mobile-first, css, media-queries

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```css
/* Mobile-first approach */
.responsive-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

/* Tablet and up */
@media (min-width: 768px) {
  .responsive-container {
    max-width: 720px;
  }
}

//* Desktop and up */
@media (min-width: 1024px) {
  .responsive-container {
    max-width: 1200px;
  }
}
```