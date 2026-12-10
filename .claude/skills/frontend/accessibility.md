# Accessibility Skill

## Description
Web accessibility: WCAG, screen readers, keyboard navigation, and inclusive design principles.

## When to Use
- Building accessible web applications
- Ensuring compliance with WCAG guidelines
- Improving user experience for people with disabilities

## Key Concepts
- WCAG 2.1 guidelines (A, AA, AAA levels)
- Screen reader compatibility (NVDA, VoiceOver, JAWS)
- Keyboard navigation and focus management
- Color contrast ratios
- ARIA roles and labels
- Semantic HTML
- Focus skip links
- Form accessibility

## Tags
accessibility, wcag, screen readers, a11y

## Pole
03_Psychologie_et_Nature_Humaine

## Date
2026-12-10

## Quick Reference
```html
<!-- Semantic HTML -->
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/">Home</a></li>
  </ul>
</nav>

<!-- Color contrast -->
<style>
  .text { color: #000; background: #fff; } /* 4.5:1 ratio minimum */
</style>

<!-- Focus visible -->
a:focus-visible {
  outline: 2px solid #ff0000;
  outline-offset: 2px;
}
```