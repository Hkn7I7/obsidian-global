# Time Series Analysis Skill

## Description
Time series analysis: trends, seasonality, forecasting, and temporal data patterns.

## When to Use
- Analyzing time-dependent data
- Forecasting future values
- Understanding seasonal patterns

## Key Concepts
- Time series decomposition (trend, seasonal, residual)
- Moving averages
- Exponential smoothing
- ARIMA and SARIMA models
- Seasonal decomposition
- Forecast evaluation metrics (RMSE, MAE)
- Pandas datetime handling
- Stationarity testing

## Tags
time series, trends, seasonality, forecasting

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
import pandas as pd
import numpy as np

# Read time series data
df = pd.read_csv('sales.csv', parse_dates=['date'], index_col='date')

# Decomposition
from statsmodels.tsa.seasonal import decompose
decomposition = decompose(df['sales'], model='additive')

# Moving average
rolling = df['sales'].rolling(window=3).mean()

# Exponential smoothing
from statsmodels.tsa.holtwinters import ExponentialSmoothing
model = ExponentialSmoothing(df['sales'], seasonal='additive', seasonal_period=12)
fit = model.fit()
forecast = fit.forecast(12)
```