# Data Visualization Skill

## Description
Data visualization: charts, graphs, dashboards, and visual communication.

## When to Use
- Presenting data insights
- Creating dashboards and reports
- Visualizing trends and patterns

## Key Concepts
- Matplotlib fundamentals
- Seaborn statistical graphics
- Plotly interactive charts
- Chart types (line, bar, scatter, histogram)
- Styling and theming
- Interactive dashboards with Plotly/Dash
- Export formats (PNG, HTML, SVG)
- Accessibility in visualizations

## Tags
visualization, charts, matplotlib, plotly

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
import matplotlib.pyplot as plt
import seaborn as sns

# Simple line chart
plt.plot([1, 2, 3], [4, 5, 6])
plt.title("Simple Chart")
plt.show()

# Seaborn example
tips = sns.load_dataset("tips")
sns.barplot(data=tips, x="day", y="total_bill")
plt.show()

# Plotly interactive
import plotly.express as px
fig = px.bar(x=["A", "B", "C"], y=[1, 3, 2])
fig.show()
```