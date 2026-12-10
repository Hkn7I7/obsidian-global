"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import WorkspaceManager from "@/components/WorkspaceManager";
import CommandPalette from "@/components/CommandPalette";
import ObsidianVault from "@/components/ObsidianVault";

interface Position { id: number; ticker: string; quantity: number; avg_price: number; }
interface MarketItem { ticker: string; name?: string; price: number; change_24h_percent?: number; day_30_data?: { date: string; close: number }[]; history?: { date: string; close: number }[]; }

const LABELS: Record<string, string> = { "GC=F": "Or (XAU/USD)", "^GSPC": "S&P 500", "^FCHI": "CAC 40", "BTC-USD": "Bitcoin" };

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: number; email: string; full_name?: string } | null>(null);
  const [market, setMarket] = useState<MarketItem[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [userToken, setUserToken] = useState<string | null>(null);

  const loadData = useCallback(async (token: string) => {
    const headers = { Authorization: `Bearer ${token}` };
    const [mRes, pRes] = await Promise.all([
      fetch("http://localhost:8000/market/overview", { headers }).catch(() => null),
      fetch("http://localhost:8000/portfolio", { headers }).catch(() => null),
    ]);
    if (mRes && mRes.ok) { const d = await mRes.json(); if (Array.isArray(d)) setMarket(d); }
    if (pRes && pRes.ok) { const d = await pRes.json(); if (Array.isArray(d)) setPositions(d); }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("veralis_token");
    if (!token) { router.push("/login"); return; }

    // Verify user with API
    fetch("http://localhost:8000/users/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setUserToken(token);
        loadData(token);
      })
      .catch(() => {
        localStorage.removeItem("veralis_token");
        router.push("/login");
      });
  }, [router, loadData]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = userToken;
    if (!token || !ticker.trim()) return;
    // Will be handled by WorkspaceManager
  };

  const handleDelete = async (id: number) => {
    const token = userToken;
    if (!token) return;
    const res = await fetch(`http://localhost:8000/portfolio/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) await loadData(token);
  };

  // Extract price map from market data
  const priceMap = Object.fromEntries(market.map((m) => [m.ticker, m.price]));
  const totalCost = positions.reduce((s, p) => s + p.quantity * p.avg_price, 0);
  const totalValue = positions.reduce((s, p) => s + p.quantity * (priceMap[p.ticker] ?? p.avg_price), 0);
  const totalPnl = totalValue - totalCost;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header with user info and command palette trigger */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <svg
              className="w-6 h-6 text-zinc-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2h-2m2-4H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2h-2"
              />
            </svg>
            <span className="text-zinc-300 font-semibold text-xs tracking-wide uppercase">Veralis Terminal</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="text-zinc-500 text-sm">Connecté</span>
          </div>
        </div>

        {/* Command palette button (Ctrl+K) */}
        <button
          onClick={() => {}}
          className="relative hidden md:block px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded transition-colors"
          aria-label="Ouvrir la palette de commandes (Ctrl+K)"
        >
          <svg
            className="w-4 h-4 mr-1.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.75 5v.05M16.25 5v.05M9.5 12.25h5.25M14.5 12.25h5.25M5.75 19.75h8.25M11 15.25v.05m4.25-.25v.05M2.25 12.25h5.25M7 10l3 3m0 0l3-3m-3 3h12"
            />
          </svg>
          Commandes
        </button>
      </header>

      {/* Command Palette Component */}
      <CommandPalette
        isOpen={false}
        onClose={() => {}}
        userToken={userToken}
        onCommandSelect={(command) => {
          // Handle command selection
          console.log("Command selected:", command);
        }}
      />

      {/* Main workspace with Window Manager */}
      <WorkspaceManager
        userToken={userToken}
      />

      {/* Obsidian Vault (right side in large layout) */}
      <ObsidianVault
        userToken={userToken}
        initialNotes={[
          {
            id: "1",
            title: "Marché Or (GC=F)",
            content: "# Or (GC=F)\n\nPrix actuel: 2,345.50 $\n\n## Analyse technique\n\n### Niveaux clés\n- Résistance: 2,350 $\n- Support: 2,330 $\n\n### Indicateur RSI: 62.5 (achat imminent)\n\n> [!INFO]\nCette note suit l'évolution de l'or sur 30 jours avec données yfinance.\n\n> [!RISK]\nAttention à la volatilité accrue en fin de semaine.\n\n> [!FORMULA]\n\$Rendement = (Prix_final - Prix_initial) / Prix_initial\$",
            tags: ["matières premières", "or", "commodities"],
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
          {
            id: "2",
            title: "S&P 500 (^GSPC)",
            content: "# S&P 500 (^GSPC)\n\nValeur actuelle: 5,200.00 $\n\n## Analyse technique\n\n### Niveaux clés\n- Résistance: 5,220 $\n- Support: 5,180 $\n\n### Moving Average 20: 5,150 $\n\n> [!INFO]\nIndex de référence du marché américain.\n\n> [!RISK]\nZone de surachat potentielle RSI > 70.\n\n> [!FORMULA]\n\$\sigma = \sqrt{\\frac{1}{N}\\sum_{i=1}^{N}(x_i - \\mu)^2}\$",
            tags: ["indices", "S&P 500", "actions"],
            createdAt: Date.now() - 86400000,
            updatedAt: Date.now() - 3600000,
          },
        ]}
      />
    </div>
  );
}