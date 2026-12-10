# Basic Statistics Skill

## Description
Basic statistics: mean, median, mode, standard deviation, and descriptive statistics.

## When to Use
- Quick statistical analysis on datasets
- Understanding data distribution
- Summary statistics for reports

## Key Concepts
- Mean, median, mode calculations
- Standard deviation and variance
- Percentiles and quartiles
- Range and interquartile range
- Normal distribution concepts
- Using numpy and scipy for statistics
- pandas describe() method

## Tags
statistics, mean, median, standard deviation

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
import numpy as np
import pandas as pd

data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Numpy statistics
mean = np.mean(data)
median = np.median(data)
std = np.std(data)

# Pandas statistics
df = pd.DataFrame({'values': data})
print(df.describe())

# Manual calculation
variance = sum((x - mean) ** 2 for x in data) / len(data)
```