import yfinance as yf
import ssl
ssl._create_default_https_context = ssl._create_unverified_context

df = yf.download('SPY', start='2020-01-01', end='2024-01-01', progress=False, auto_adjust=True)
print(f'Shape: {df.shape}')
if not df.empty:
    print(f'First date: {df.index[0]}')
    print(f'Last date: {df.index[-1]}')
    print(f'Close sample: {df["Close"].head(3).tolist()}')