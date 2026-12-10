# Data Analysis with Pandas Skill

## Description
Pandas data manipulation and analysis for working with structured data.

## When to Use
- Analyzing tabular data
- Data cleaning and transformation
- Statistical analysis on datasets

## Key Concepts
- DataFrame and Series creation
- Indexing and selecting data
- Data cleaning (missing values, duplicates)
- Merging and joining datasets
- GroupBy and aggregation
- Apply and map functions
- Reading/writing CSV, Excel, JSON
- Time series basics

## Tags
pandas, data analysis, manipulation

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
import pandas as pd

# Create DataFrame
df = pd.DataFrame({
    'name': ['Alice', 'Bob', 'Charlie'],
    'age': [25, 30, 35],
    'city': ['Paris', 'London', 'New York']
})

# Filter data
adults = df[df['age'] >= 30]

# Group and aggregate
by_city = df.groupby('city')['age'].mean()

# Read CSV
df = pd.read_csv('data.csv')

# Write Excel
df.to_excel('output.xlsx', index=False)
```