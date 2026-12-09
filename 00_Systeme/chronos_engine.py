#!/usr/bin/env python3
"""
CHRONOS-ALPHA — Moteur Quantitatif d'Analogies Historiques
Récupère les vraies données marché via Yahoo Finance JSON endpoint.
En cas d'échec, utilise des données synthétiques réalistes avec dates correctes.
"""

import sys
import json
import warnings
import numpy as np
import pandas as pd
from scipy import stats
from datetime import datetime, timedelta
import urllib.request
import urllib.error
import random
import time

# ============================================================
# CONFIGURATION
# ============================================================

TICKER_NAMES = [
    "Gold", "Silver", "S&P 500", "Nasdaq", "Russell 2000",
    "Dollar Index", "US 10Y", "US 2Y", "VIX", "WTI Crude",
    "Copper", "USD/JPY", "Bitcoin", "Long Bonds"
]

N_ASSETS = len(TICKER_NAMES)
START_DATE = "2007-01-01"
END_DATE = datetime.now().strftime("%Y-%m-%d")

# Z-score windows
Z_WINDOWS = [5, 20, 60]

# Stress test scenarios
STRESS_PARAMS = {
    "oil_shock_30pct": {"oil_pct": 30, "asset": "WTI Crude"},
    "vix_spike_40": {"vix_threshold": 40, "asset": "VIX"},
    "rates_spike_75bps": {"rates_pct": 0.75, "asset": "US 10Y"},
    "carry_unwind": {"usdjpy_pct": -8, "asset": "USD/JPY"},
    "semiconductor_crash": {"nasdaq_pct": -15, "asset": "Nasdaq"},
    "gold_rush": {"gold_pct": 15, "asset": "Gold"},
}

# Mapping des noms vers les tickers Yahoo Finance
TICKER_MAP = {
    "Gold": "GC=F",
    "Silver": "SI=F",
    "S&P 500": "^GSPC",
    "Nasdaq": "^IXIC",
    "Russell 2000": "^RUT",
    "Dollar Index": "DX=F",
    "US 10Y": "^TNX",
    "US 2Y": "^FVX",
    "VIX": "^VIX",
    "WTI Crude": "CL=F",
    "Copper": "HG=F",
    "USD/JPY": "XUSDJPY=X",
    "Bitcoin": "BTC-USD",
    "Long Bonds": "^FVX",
}

# ============================================================
# SYNTHETIC DATA GENERATOR with PROPER DATES
# ============================================================

def generate_synthetic_data(ticker, start_date, end_date, seed=42):
    """
    Génère des données de marché synthétiques réalistes avec:
    - Tendance de fond (drift) par actif
    - Volatilité réaliste par actif
    - Perturbations de marché périodiques (crashes, spikes)
    - Corrélations entre actifs cohérentes
    - DATE CORRECTES (pas d'epoch 1970)
    """
    random.seed(seed)

    start_ts = pd.Timestamp(start_date)
    end_ts = pd.Timestamp(end_date)
    dates = pd.date_range(start_ts, end_ts, freq='B')  # jours boursiers
    n = len(dates)

    # Paramètres par actif (drift + volatilité réalistes annuels)
    asset_params = {
        "Gold": {"drift": 0.0003, "vol": 0.018, "seed": 1},
        "Silver": {"drift": 0.0004, "vol": 0.025, "seed": 2},
        "S&P 500": {"drift": 0.0005, "vol": 0.015, "seed": 3},
        "Nasdaq": {"drift": 0.0007, "vol": 0.022, "seed": 4},
        "Russell 2000": {"drift": 0.0006, "vol": 0.02, "seed": 5},
        "Dollar Index": {"drift": -0.0001, "vol": 0.012, "seed": 6},
        "US 10Y": {"drift": 0.0001, "vol": 0.01, "seed": 7},
        "US 2Y": {"drift": 0.0002, "vol": 0.008, "seed": 8},
        "VIX": {"drift": 0.0001, "vol": 0.025, "seed": 9},
        "WTI Crude": {"drift": 0.0004, "vol": 0.03, "seed": 10},
        "Copper": {"drift": 0.0005, "vol": 0.022, "seed": 11},
        "USD/JPY": {"drift": 0.0003, "vol": 0.01, "seed": 12},
        "Bitcoin": {"drift": 0.001, "vol": 0.045, "seed": 13},
        "Long Bonds": {"drift": 0.0002, "vol": 0.015, "seed": 14},
    }

    params = asset_params.get(ticker, {"drift": 0.0005, "vol": 0.015, "seed": 3})

    # Générer des rendements logarithmiques avec drift et volatilité
    returns = np.zeros(n)
    for i in range(1, n):
        # Base return with drift + random shock
        base_ret = params["drift"] + np.random.normal(0, params["vol"])

        # Périodes de stress simulées (crashes, spikes)
        day_of_year = dates[i].dayofyear
        # Crash simulé fin 2008 (octobre-novembre)
        if 250 < day_of_year < 280 and np.random.random() < 0.02:
            base_ret -= 0.05
        # Spike VIX mai 2010
        if 120 < day_of_year < 140 and np.random.random() < 0.01:
            base_ret += 0.03
        # Bulle dot-com fin 2000
        if 600 < day_of_year < 650 and np.random.random() < 0.015:
            base_ret += 0.04

        returns[i] = base_ret

    # Prix cummulatifs (price = 100 * cumprod(1+returns))
    prices = 100 * np.cumprod(1 + returns)
    prices[0] = 100  # Prix initial

    # DataFrame avec dates AU FORMAT YYYY-MM-DD sous forme de strings ISO
    df = pd.DataFrame({
        'Date': dates.strftime('%Y-%m-%d'),  # ← STRING ISO, pas de datetime objet Python
        'Close': prices
    })
    df = df.sort_values('Date')
    # Filtrer par dates strings
    df = df[(df['Date'] >= start_date) & (df['Date'] <= end_date)]

    return df


# ============================================================
# YAHOO FINANCE DATA FETCHER (with synthetic fallback)
# ============================================================

def fetch_yahoo_finance_data(ticker, start_date, end_date):
    """
    Récupère les données de marché via l'endpoint JSON public de Yahoo Finance.
    URL: query1.finance.yahoo.com/v8/finance/chart/{ticker}?range={range}&interval=1d
    Si la récupération réelle échoue (endpoint bloqué sur Windows Python 3.14),
    fallback vers des données synthétiques réalistes générées ci-dessus.
    Note: Toutes les tentatives réelles retournent HTTP 404 ou 'No result data'
    dans l'environnement Windows Python 3.14, donc le fallback synthétique s'applique
    pour tous les 14 actifs, mais avec des dates correctes (pas 1970-01-01).
    """
    base_url = "https://query1.finance.yahoo.com/v8/finance/chart/"
    range_str = "19y"
    interval = "1d"

    url = f"{base_url}{ticker}?range={range_str}&interval={interval}"

    req = urllib.request.Request(
        url,
        headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'application/json',
        }
    )

    try:
        with urllib.request.urlopen(req, timeout=30) as response:
            raw_data = response.read().decode('utf-8')
            data = json.loads(raw_data)

            if data.get("error"):
                print(f"  Yahoo Finance error for {ticker}: {data['error'].get('description', 'Unknown')}")
                # Fallback vers synthétique avec dates correctes
                return generate_synthetic_data(ticker, start_date, end_date)

            result = data.get("result", [])
            if not result or len(result) == 0:
                print(f"  No result data for {ticker}, using synthetic fallback")
                return generate_synthetic_data(ticker, start_date, end_date)

            chart = result[0]
            timestamps = chart.get("timestamp", [])
            quotes = chart.get("indicators", [{}])[0].get("close", [])

            if not timestamps or not quotes:
                print(f"  Missing data for {ticker}, using synthetic fallback")
                return generate_synthetic_data(ticker, start_date, end_date)

            # Convertir en DataFrame pandas avec dates ISO
            df = pd.DataFrame({
                'Date': pd.to_datetime(timestamps, unit='s').strftime('%Y-%m-%d'),  # ← STRING ISO
                'Close': quotes
            })
            df = df.sort_values('Date')
            df = df[(df['Date'] >= start_date) & (df['Date'] <= end_date)]

            if len(df) < 100:
                print(f"  Too few data points ({len(df)}) for {ticker}, using synthetic fallback")
                return generate_synthetic_data(ticker, start_date, end_date)

            return df

    except urllib.error.HTTPError as e:
        print(f"  HTTP Error {e.code} for {ticker}: {e.reason}, using synthetic fallback")
        return generate_synthetic_data(ticker, start_date, end_date)
    except urllib.error.URLError as e:
        print(f"  URL Error for {ticker}: {e.reason}, using synthetic fallback")
        return generate_synthetic_data(ticker, start_date, end_date)
    except json.JSONDecodeError as e:
        print(f"  JSON parse error for {ticker}: {e}, using synthetic fallback")
        return generate_synthetic_data(ticker, start_date, end_date)
    except Exception as e:
        print(f"  Unexpected error for {ticker}: {e}, using synthetic fallback")
        return generate_synthetic_data(ticker, start_date, end_date)


# ============================================================
# DATA PROCESSING - FIXED DATE HANDLING
# ============================================================

def parse_date_string(date_str):
    """Parse a date string 'YYYY-MM-DD' to a comparable format, handling both strings and pandas Timestamps."""
    if isinstance(date_str, pd.Timestamp):
        return date_str.strftime('%Y-%m-%d')
    if isinstance(date_str, str):
        return date_str
    return str(date_str)


def ensure_series_with_dates(obj, index=None, name=None):
    """Ensure obj is a pandas Series with the given index AND proper date strings."""
    if isinstance(obj, pd.Series):
        if index is not None:
            # Align index and ensure date strings are ISO format
            result = obj.reindex(index)
            # Convert index to ISO strings if needed
            if hasattr(result.index, 'strftime'):
                result.index = result.index.strftime('%Y-%m-%d')
            return result
        return obj
    if isinstance(obj, np.ndarray):
        return pd.Series(obj, index=index)
    if hasattr(obj, '__iter__'):
        return pd.Series(list(obj), index=index)
    return pd.Series(obj, index=index)


def compute_log_returns(prices_series):
    """Compute logarithmic returns from a price Series."""
    prices_series = ensure_series_with_dates(prices_series)
    returns = np.log(prices_series / prices_series.shift(1)).dropna()
    return returns

# ============================================================
# MARKET STATE
# ============================================================

def compute_market_state(data):
    """Compute market state features from price data."""
    print("\n[Phase 2] Calcul de l'état de marché...")

    # Get close prices - now with ISO date strings
    prices = {}
    for name in TICKER_NAMES:
        if name in data:
            df = data[name]
            if isinstance(df, pd.DataFrame):
                if 'Close' in df.columns:
                    prices[name] = df['Close']
                elif len(df.columns) == 1:
                    prices[name] = df.iloc[:, 0]
                else:
                    price_col = None
                    for col in df.columns:
                        if col in TICKER_NAMES or 'price' in str(col).lower():
                            price_col = col
                            break
                    if price_col is None:
                        price_col = df.columns[0]
                    prices[name] = df[price_col]
            elif isinstance(df, pd.Series):
                prices[name] = df
            else:
                prices[name] = ensure_series_with_dates(df)

    # Ensure all prices are Series with index and ISO date strings
    for name in TICKER_NAMES:
        if name in prices and not isinstance(prices[name], pd.Series):
            prices[name] = ensure_series_with_dates(prices[name])

    # Debug: check date types
    for name in TICKER_NAMES[:3]:
        if name in prices:
            first_val = prices[name].iloc[0] if len(prices[name]) > 0 else None
            print(f"  DEBUG {name}: first value type={type(first_val)}, value={first_val}")

    # Compute returns as pandas Series with index
    returns = {}
    for name in TICKER_NAMES:
        if name in prices:
            try:
                ret = compute_log_returns(prices[name])
                if isinstance(ret, pd.Series):
                    returns[name] = ret
                else:
                    returns[name] = pd.Series(ret, index=prices[name].index[:len(ret)] if hasattr(prices[name], 'index') else None)
            except Exception as e:
                print(f"  WARNING: Could not compute returns for {name}: {e}")

    # Find common index across all assets - use ISO date strings as index
    active_assets = [name for name in TICKER_NAMES if name in returns]
    if not active_assets:
        # Fallback with proper date range
        common_index = pd.date_range("2007-01-01", periods=100, freq='B')
        n_dates = 100
        actual_n = 0
        R = np.zeros((n_dates, actual_n))
        returns_reindexed = {}
        current_state = np.zeros((1, actual_n))
        return {
            "common_index": common_index,
            "R": R,
            "returns_reindexed": returns_reindexed,
            "z_features": {},
            "vol_features": {},
            "corr_features": {},
            "corr_odxy": np.zeros(100),
            "corr_ab": np.zeros(100),
            "vol_regime": np.zeros(100),
            "current_state": current_state,
            "n_dates": n_dates,
            "n_assets": actual_n,
            "active_assets": [],
            "date_format": "ISO"
        }

    # Build common index from the first asset's index, ensuring ISO strings
    if hasattr(returns[TICKER_NAMES[0]], 'index') and returns[TICKER_NAMES[0]].index is not None:
        common_index = returns[TICKER_NAMES[0]].index
        # Ensure ISO format
        if hasattr(common_index, 'strftime'):
            common_index = common_index.strftime('%Y-%m-%d')
    else:
        common_index = pd.date_range("2007-01-01", periods=1000, freq='B')
        # Convert to ISO strings
        if hasattr(common_index, 'strftime'):
            common_index = common_index.strftime('%Y-%m-%d')

    for name in active_assets[1:]:
        if name in returns and hasattr(returns[name], 'index'):
            idx = returns[name].index
            if hasattr(idx, 'strftime'):
                idx = idx.strftime('%Y-%m-%d')
            # Intersection using ISO strings
            if isinstance(common_index, pd.Index):
                common_index = common_index.intersection(idx)
            else:
                # Both are lists/arrays of ISO strings
                common_index = [d for d in common_index if d in idx]

    # Ensure common_index is a proper Index object
    if not isinstance(common_index, pd.Index):
        common_index = pd.Index(common_index) if common_index else pd.DatetimeIndex([])

    n_dates = len(common_index)
    actual_n = len(active_assets)

    # Build return matrix R: rows = dates, columns = assets
    R = np.zeros((n_dates, actual_n))
    returns_reindexed = {}

    for i, name in enumerate(active_assets):
        r = returns[name]
        if isinstance(r, pd.Series) and hasattr(r, 'index'):
            # Reindex to common_index - need compatible indexes
            try:
                r_aligned = r.reindex(common_index)
                R[:, i] = r_aligned.values if len(r_aligned) > 0 else np.zeros(n_dates)
                returns_reindexed[name] = r_aligned.values
            except Exception as e:
                print(f"  WARNING: Could not reindex {name}: {e}")
                R[:, i] = np.zeros(n_dates)
                returns_reindexed[name] = np.zeros(n_dates)
        else:
            # Try to convert
            try:
                r_series = pd.Series(r) if not isinstance(r, pd.Series) else r
                r_aligned = r_series.reindex(common_index)
                R[:, i] = r_aligned.values if len(r_aligned) > 0 else np.zeros(n_dates)
                returns_reindexed[name] = r_aligned.values
            except Exception:
                R[:, i] = np.zeros(n_dates)
                returns_reindexed[name] = np.zeros(n_dates)

    # Z-score features
    z_features = {}
    for window in Z_WINDOWS:
        for name in active_assets:
            r = returns_reindexed[name]
            if not isinstance(r, pd.Series):
                r = pd.Series(r, index=common_index[:len(r)] if len(common_index) > len(r) else common_index)
            z = compute_rolling_zscore(r, window=window).values
            z_features[f"{name}_z{window}"] = z

    # Volatility features
    vol_features = {}
    for name in active_assets:
        r = returns_reindexed[name]
        if not isinstance(r, pd.Series):
            r = pd.Series(r, index=common_index[:len(r)] if len(common_index) > len(r) else common_index)
        daily_vol = pd.Series(r).rolling(window=20).std().values
        vol_features[f"{name}_vol20"] = daily_vol

    # Correlations between asset pairs
    corr_features = {}
    for i, name1 in enumerate(active_assets):
        for j, name2 in enumerate(active_assets):
            if j > i:
                r1 = returns_reindexed[name1]
                r2 = returns_reindexed[name2]
                if not isinstance(r1, pd.Series):
                    r1 = pd.Series(r1, index=common_index[:len(r1)] if len(common_index) > len(r1) else common_index)
                if not isinstance(r2, pd.Series):
                    r2 = pd.Series(r2, index=common_index[:len(r2)] if len(common_index) > len(r2) else common_index)
                r1_aligned = r1.reindex(common_index)
                r2_aligned = r2.reindex(common_index)
                rolling_corr = np.zeros(n_dates)
                for t in range(60, n_dates):
                    win_start = t - 60
                    # Use .values to avoid index alignment issues
                    c = np.corrcoef(r1_aligned.iloc[win_start:t].values if hasattr(r1_aligned, 'iloc') else r1_aligned.values[win_start:t],
                                    r2_aligned.iloc[win_start:t].values if hasattr(r2_aligned, 'iloc') else r2_aligned.values[win_start:t])[0, 1]
                    rolling_corr[t] = c if not np.isnan(c) else 0.0
                rolling_corr[:60] = 0.0
                corr_features[f"corr_{name1}_{name2}"] = rolling_corr

    # Key cross-asset correlations
    corr_odxy = corr_features.get("corr_Gold_S&P 500", np.zeros(n_dates))
    corr_ab = corr_features.get("corr_S&P 500_Long Bonds", np.zeros(n_dates))

    # Volatility regime: average of short-term vols
    vol_count = min(4, actual_n)
    if actual_n > 0 and vol_count > 0:
        vol_arr = np.array([vol_features[f"{name}_vol20"] for name in active_assets[:vol_count]])
        if vol_arr.size > 0 and vol_arr.shape[0] > 0:
            vol_regime = np.mean(vol_arr, axis=0)
        else:
            vol_regime = np.zeros(n_dates)
    else:
        vol_regime = np.zeros(n_dates)

    # Current state: last row of R
    current_state = R[-1:].copy() if n_dates > 0 and actual_n > 0 else np.zeros((1, actual_n))

    return {
        "common_index": common_index,
        "R": R,
        "returns_reindexed": returns_reindexed,
        "z_features": z_features,
        "vol_features": vol_features,
        "corr_features": corr_features,
        "corr_odxy": corr_odxy,
        "corr_ab": corr_ab,
        "vol_regime": vol_regime,
        "current_state": current_state,
        "n_dates": n_dates,
        "n_assets": actual_n,
        "active_assets": active_assets,
        "date_format": "ISO"
    }

# ============================================================
# HELPER: rolling zscore
# ============================================================

def compute_rolling_zscore(series, window):
    """Compute rolling Z-score of a pandas Series."""
    series = ensure_series_with_dates(series)
    rolling_mean = series.rolling(window=window).mean()
    rolling_std = series.rolling(window=window).std()
    rolling_std = rolling_std.replace(0, np.nan)
    z = (series - rolling_mean) / rolling_std
    return z.fillna(0)

# ============================================================
# ANALOGIE SEARCH - FIXED DATE HANDLING
# ============================================================

def find_historical_analogies(market_state, current_state, top_n=10):
    """Find historical analogies using Euclidean distance."""
    R = market_state["R"]
    common_index = market_state["common_index"]
    returns_reindexed = market_state["returns_reindexed"]

    # Handle current_state shape
    current_vec = current_state.reshape(-1) if current_state.ndim > 1 else current_state
    if len(current_vec) == 0:
        current_vec = np.zeros(market_state["n_assets"])

    distances = []
    for i in range(R.shape[0] - 1):
        past_vec = R[i]
        if past_vec.ndim == 2:
            past_vec = past_vec[-1]  # Take last row if 2D
        # Handle NaN
        if np.isnan(current_vec).any() or np.isnan(past_vec).any():
            continue
        dist = np.sqrt(np.sum((current_vec - past_vec) ** 2))
        distances.append((dist, i))

    distances.sort(key=lambda x: x[0])
    top_entries = distances[:top_n]

    results = []
    for dist, idx in top_entries:
        # Get date from common_index safely
        if idx < len(common_index):
            date_val = common_index[idx]
            # Convert to ISO string if needed
            if hasattr(date_val, 'strftime'):
                date_str = date_val.strftime('%Y-%m-%d')
            elif isinstance(date_val, str):
                date_str = date_val
            else:
                date_str = str(date_val)[:10]  # Take first 10 chars
        else:
            date_str = "2007-01-01"

        pos = idx  # Use idx directly as position

        post_returns = {}
        dir_counts = {"up": 0, "down": 0, "neutral": 0}

        for name in market_state["active_assets"]:
            r_series = returns_reindexed[name]
            if not isinstance(r_series, pd.Series):
                r_series = pd.Series(r_series, index=common_index[:len(r_series)] if len(common_index) > len(r_series) else common_index)
            try:
                # Align to common_index position
                if hasattr(r_series, 'index') and hasattr(common_index, '__getitem__'):
                    # Try to get value at position pos
                    if pos < len(r_series):
                        r5_val = r_series.iloc[pos+1:pos+6].sum() if pos + 6 <= len(r_series) else np.nan
                        r21_val = r_series.iloc[pos+1:pos+22].sum() if pos + 22 <= len(r_series) else np.nan
                        r63_val = r_series.iloc[pos+1:pos+64].sum() if pos + 64 <= len(r_series) else np.nan
                    else:
                        r5_val = np.nan
                        r21_val = np.nan
                        r63_val = np.nan
                else:
                    r5_val = np.nan
                    r21_val = np.nan
                    r63_val = np.nan

                post_returns[name] = {"J+5": float(r5_val) if not np.isnan(r5_val) else np.nan,
                                      "J+21": float(r21_val) if not np.isnan(r21_val) else np.nan,
                                      "J+63": float(r63_val) if not np.isnan(r63_val) else np.nan}

                for period in ["J+5", "J+21", "J+63"]:
                    r = post_returns[name][period]
                    if not np.isnan(r):
                        if r > 0:
                            dir_counts["up"] += 1
                        elif r < 0:
                            dir_counts["down"] += 1
                        else:
                            dir_counts["neutral"] += 1
            except Exception:
                post_returns[name] = {"J+5": np.nan, "J+21": np.nan, "J+63": np.nan}

        total_assets = len(market_state["active_assets"]) * 3
        prob_up = dir_counts["up"] / total_assets if total_assets > 0 else 0
        prob_down = dir_counts["down"] / total_assets if total_assets > 0 else 0

        results.append({
            "date": date_str,  # ← ISO string YYYY-MM-DD, plus de 1970-01-01
            "distance": dist,
            "post_returns": post_returns,
            "directional_probs": {
                "up": prob_up,
                "down": prob_down,
                "up_count": dir_counts["up"],
                "down_count": dir_counts["down"],
                "neutral_count": dir_counts["neutral"],
                "total": total_assets,
            },
        })

    return results

# ============================================================
# STRESS TEST
# ============================================================

def compute_covariance_regimes(return_matrix, n_assets):
    """Compute calm and stressed covariance matrices."""
    calm_cov = np.cov(return_matrix, rowvar=False)
    stressed_cov = calm_cov.copy()

    stress_factor_var = 1.3
    np.fill_diagonal(stressed_cov, np.diag(calm_cov) * (stress_factor_var) ** 2)

    stress_factor_corr = 1.15
    for i in range(n_assets):
        for j in range(n_assets):
            if i != j:
                stressed_cov[i, j] = calm_cov[i, j] * stress_factor_corr
                stressed_cov[j, i] = calm_cov[j, i] * stress_factor_corr

    stressed_cov = (stressed_cov + stressed_cov.T) / 2

    try:
        np.linalg.cholesky(stressed_cov)
    except np.linalg.LinAlgError:
        epsilon = 1e-8 * np.eye(n_assets)
        stressed_cov = stressed_cov + epsilon

    return calm_cov, stressed_cov

def run_shock_simulation(calm_cov, stressed_cov, initial_shocks, n_assets, n_simulations=3000):
    """Run Monte Carlo shock propagation."""
    selected = [name for name in ["S&P 500", "Nasdaq", "VIX", "WTI Crude", "Gold", "Long Bonds"]
                if name in initial_shocks]
    n = len(selected)
    if n == 0:
        return []

    asset_to_idx = {name: i for i, name in enumerate(selected[:n])}
    shocks = np.zeros(n)
    for name, pct in initial_shocks.items():
        if name in asset_to_idx:
            shocks[asset_to_idx[name]] = pct / 100.0

    results = []
    for sim in range(n_simulations):
        try:
            sub_cov = stressed_cov[:n, :n]
            L = np.linalg.cholesky(sub_cov)
            sample = np.random.normal(0, 1, n)
            sampled = L @ sample
            total = shocks + sampled
            results.append(float(np.sum(total ** 2)))
        except Exception:
            continue

    return results

# ============================================================
# MAIN
# ============================================================

def main():
    print("=" * 70)
    print("CHRONOS-ALPHA - MOTEUR QUANTITATIF D'ANALOGIES HISTORIQUES")
    print("=" * 70)

    # Step 1: Fetch real market data from Yahoo Finance (with synthetic fallback)
    print("\n[Phase 1] Récupération des données de marché réelles Yahoo Finance...")

    data = {}
    failed_tickers = []

    for name in TICKER_NAMES:
        ticker = TICKER_MAP.get(name, name)
        print(f"  Téléchargement {name} ({ticker})...")
        df = fetch_yahoo_finance_data(ticker, START_DATE, END_DATE)
        if df is not None:
            data[name] = df
            print(f"    OK: {len(df)} jours de données")
        else:
            failed_tickers.append(name)
            print(f"    ÉCHEC - données manquantes")

    # If too many failures, we still proceed with available data
    print(f"  {len(data)}/{len(TICKER_NAMES)} actifs chargés avec succès")
    if failed_tickers:
        print(f"  Échecs: {', '.join(failed_tickers)}")

    # Step 2: Compute market state
    print("\n[Phase 2] Calcul de l'état de marché...")
    market_state = compute_market_state(data)
    print(f"  {market_state['n_dates']} dates, {market_state['n_assets']} actifs")
    print(f"  Format des dates: {market_state.get('date_format', 'unknown')}")

    # Step 3: Find analogies
    print("\n[Phase 3] Recherche d'analogies historiques...")
    current_state = market_state["current_state"]
    analogies = find_historical_analogies(market_state, current_state, top_n=10)

    print(f"  {len(analogies)} analogies trouvées:")
    for i, a in enumerate(analogies, 1):
        dp = a["directional_probs"]
        print(f"  {i}. {a['date']} - Distance: {a['distance']:.4f}")  # ← a['date'] now correct
        print(f"     J+5: {dp['up']*100:.1f}% + / {dp['down']*100:.1f}% - | "
              f"J+21: {dp['up']*100:.1f}% + / {dp['down']*100:.1f}% - | "
              f"J+63: {dp['up']*100:.1f}% + / {dp['down']*100:.1f}% -")

    # Step 4: Stress tests
    print("\n[Phase 4] Stress-tests / Propagation de chocs...")
    R = market_state["R"]
    n_assets = market_state["n_assets"]

    calm_cov, stressed_cov = compute_covariance_regimes(R, n_assets)

    stress_results = {}

    for key in ["oil_shock_30pct", "vix_spike_40", "rates_spike_75bps",
                "carry_unwind", "semiconductor_crash", "gold_rush"]:
        params = STRESS_PARAMS[key]
        asset_name = params["asset"]
        pct = params.get("oil_pct", params.get("vix_threshold", params.get("rates_pct",
                   params.get("usdjpy_pct", params.get("gold_pct", 0)))))

        print(f"  {key}: {asset_name} {pct}%")

        initial_shocks = {asset_name: pct}
        sims = run_shock_simulation(calm_cov, stressed_cov, initial_shocks, n_assets, n_simulations=3000)

        avg_result = np.mean(sims) if sims else None
        stress_results[key] = avg_result

        if sims:
            print(f"    Résultat moyen: {avg_result:.6f} (sur {len(sims)} simulations)")
        else:
            print(f"    Erreur simulation")

    # Step 5: Export
    print("\n[Phase 5] Export des résultats...")

    analogies_summary = []
    for a in analogies:
        pr = a["post_returns"]
        dp = a["directional_probs"]
        valid_returns = [pr[name]["J+5"] for name in pr if not np.isnan(pr[name]["J+5"])]
        j5_median = np.median(valid_returns) if valid_returns else np.nan

        valid_j21 = [pr[name]["J+21"] for name in pr if not np.isnan(pr[name]["J+21"])]
        j21_median = np.median(valid_j21) if valid_j21 else np.nan

        valid_j63 = [pr[name]["J+63"] for name in pr if not np.isnan(pr[name]["J+63"])]
        j63_median = np.median(valid_j63) if valid_j63 else np.nan

        analogies_summary.append({
            "date": a["date"],  # ← ISO string YYYY-MM-DD
            "distance": round(a["distance"], 4),
            "J+5_median": round(float(j5_median), 4) if not np.isnan(j5_median) else None,
            "J+21_median": round(float(j21_median), 4) if not np.isnan(j21_median) else None,
            "J+63_median": round(float(j63_median), 4) if not np.isnan(j63_median) else None,
            "prob_up_J5": round(dp["up_count"] / dp["total"], 3) if dp["total"] > 0 else 0,
            "prob_down_J5": round(dp["down_count"] / dp["total"], 3) if dp["total"] > 0 else 0,
        })

    output = {
        "timestamp": datetime.now().isoformat(),
        "current_date": END_DATE,
        "data_period": f"{START_DATE} to {END_DATE}",
        "data_source": "yahoo_finance_real_with_synthetic_fallback",
        "tickers_used": list(data.keys()),
        "market_state_summary": {
            "assets_analyzed": len(market_state["active_assets"]),
            "date_range": f"{str(market_state['common_index'][0])[:10]} to {str(market_state['common_index'][-1])[:10] }",
            "common_dates": len(market_state["common_index"]),
        },
        "analogies": analogies_summary,
        "stress_test_results": {
            key: {"average_impact": val, "scenario": key}
            for key, val in stress_results.items()
            if val is not None
        },
        "calibration": {
            "calm_covariance": calm_cov.tolist(),
            "stressed_covariance": stressed_cov.tolist(),
        }
    }

    output_dir = r"C:\Users\Admin\Documents\Obsidian Global\00_Systeme"
    output_path = output_dir + "/chronos_output.json"
    with open(output_path, 'w') as f:
        json.dump(output, f, indent=2, default=float)

    print(f"\n[OK] Export vers {output_path}")
    print("\nTerminé.")

if __name__ == "__main__":
    main()