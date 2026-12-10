# Playwright Basic Skill

## Description
Playwright browser automation basics for end-to-end testing and web scraping.

## When to Use
- Automating browser interactions
- End-to-end testing of web applications
- Web data extraction and scraping

## Key Concepts
- Playwright installation and setup
- Browser launching (chromium, firefox, webkit)
- Navigation and page actions
- Element selectors (CSS, text, role)
- Waiting for elements and network events
- Screenshots and PDF generation
- Handling authentication and downloads
- Test fixtures and cleanup

## Tags
playwright, browser automation, end-to-end testing

## Pole
04_Tech_Science_et_Futur

## Date
2026-12-10

## Quick Reference
```python
from playwright.sync_api import playwright

with playwright.start() as p:
    browser = p.chromium.launch(headless=False)
    context = browser.new_context()
    page = context.new_page()
    
    # Navigate to a page
    page.goto("https://example.com")
    
    # Wait for selector
    page.wait_for_selector("h1")
    
    # Take screenshot
    page.screenshot(path="example.png")
    
    # Close
    browser.close()
```