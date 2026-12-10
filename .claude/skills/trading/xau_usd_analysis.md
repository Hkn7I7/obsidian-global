# XAU/USD (Gold) Technical Analysis Skill

## Description
XAU/USD (gold) technical analysis for trading and investment decisions.

## When to Use
- Analyzing gold market trends
- Making trading decisions on XAU/USD
- Understanding gold as an asset class

## Key Concepts
- Gold price drivers (inflation, USD strength, geopolitical events)
- Technical indicators (Moving Averages, RSI, MACD)
- Support and resistance levels
- Chart patterns specific to gold
- Gold vs other asset correlations
- Safe-haven asset behavior
- Seasonal patterns in gold prices

## Tags
xau usd, gold, technical analysis, trading

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
# Common XAU/USD indicators
import talib
import numpy as np

# Moving Average Convergence Divergence
macd, macd_signal, macd_hist = talib.MACD(prices)

# Relative Strength Index
rsi = talib.RSI(prices, timeperiod=14)

# Simple Moving Average
sma = talib.SMA(prices, timeperiod=20)

# Support/Resistance levels
# Identify recent highs and lows
```