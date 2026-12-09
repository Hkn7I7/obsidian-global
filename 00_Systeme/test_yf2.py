import yfinance as yf
import ssl
ssl._create_default_https_context = ssl._create_unverified_context

tickers = ['SPY', 'GLD', 'USO', 'BTC-USD', '^VIX']
for t in tickers:
    try:
        df = yf.download(t, start='2023-01-01', end='2024-01-01', progress=False, auto_adjust=True)
        status = f"OK ({len(df)} days)" if not df.empty else "EMPTY"
    except Exception as e:
        status = f"ERROR: {str(e)[:50]}"
    print(f"{t}: {status}")