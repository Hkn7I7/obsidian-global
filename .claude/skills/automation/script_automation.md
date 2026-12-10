# Script Automation Skill

## Description
Python script automation: scheduled tasks, batch processing, and automated workflows.

## When to Use
- Automating repetitive tasks
- Scheduled batch processing
- File manipulation and transformation

## Key Concepts
- Schedule library (cron-like scheduling)
- Time-based triggers
- File watching and monitoring
- Batch processing pipelines
- Error handling in automation
- Logging for automated scripts
- Daemon processes
- Graceful shutdown

## Tags
python, automation, scheduled, batch

## Pole
02_Economie_et_Marches

## Date
2026-12-10

## Quick Reference
```python
import schedule
import time

def job():
    print("Running scheduled task...")
    # Process files, send reports, etc.

# Schedule jobs
schedule.every().day.at("08:00").do(job)
schedule.every(30).minutes.do(job)

# Run scheduler
while True:
    schedule.run_pending()
    time.sleep(1)
```