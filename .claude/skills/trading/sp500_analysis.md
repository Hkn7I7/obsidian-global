# S&P 500 Index Analysis Skill

## Description
S&P 500 index analysis for market trend assessment and investment decisions.

## When to Use
- Analyzing US large-cap market trends
- Making index-based investment decisions
- Understanding broader market sentiment

## Key Concepts
- S&P 500 composition and weighting
- Sector performance analysis
- Market breadth indicators
- VIX and volatility analysis
- Sector rotation strategies
- Dividend yield trends
- Valuation metrics (P/E, P/B)
- Correlation with other asset classes

## Tags
sp500, index, technical analysis, trading

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
# Common S&P 500 analysis
import yfinance as yf

# Get S&P 500 data
sp500 = yf.download("^GSPC", start="2023-01-01")

# Moving averages
sp500['MA_20'] = sp500['Close'].rolling(window=20).mean()
sp500['MA_50'] = sp500['Close'].rolling(window=50).mean()

# Daily returns
sp500[' daily_return'] = sp500['Close'].pct_change()

# VIX (volatility index)
vix = yf.download("^VIX", start="2023-01-01")
```