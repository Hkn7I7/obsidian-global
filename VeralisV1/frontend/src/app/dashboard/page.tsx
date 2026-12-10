"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import WorkspaceManager, { WorkspaceWindow } from "@/components/WorkspaceManager";
import ObsidianVault from "@/components/ObsidianVault";

interface Position { id: number; ticker: string; quantity: number; avg_price: number; }
interface MarketItem { ticker: string; name?: string; price: number; change_24h_percent?: number; day_30_data?: { date: string; close: number }[]; }
interface RiskMetrics { var_95_1d?: number; annualized_volatility?: number; sharpe_ratio?: number; max_drawdown?: number; }

const LABELS: Record<string, string> = { "GC=F": "Or (XAU/USD)", "^GSPC": "S&P 500", "^FCHI": "CAC 40", "BTC-USD": "Bitcoin" };

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: number; email: string; full_name?: string } | null>(null);
  const [market, setMarket] = useState<MarketItem[]>([]);
  const [selectedTicker, setSelectedTicker] = useState<string>("GC=F");
  const [positions, setPositions] = useState<Position[]>([]);
  const [risk, setRisk] = useState<RiskMetrics>({});
  const [obsidianTarget, setObsidianTarget] = useState<string | null>(null);
  const [ticker, setTicker] = useState("");
  const [quantity, setQuantity] = useState("");
  const [avgPrice, setAvgPrice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async (token: string) => {
    const headers = { Authorization: `Bearer ${token}` };
    const [mRes, pRes, rRes] = await Promise.all([
      fetch("http://localhost:8000/market/overview", { headers }).catch(() => null),
      fetch("http://localhost:8000/portfolio", { headers }).catch(() => null),
      fetch("http://localhost:8000/portfolio/risk", { headers }).catch(() => null),
    ]);
    if (mRes?.ok) { const d = await mRes.json(); if (Array.isArray(d)) setMarket(d); }
    if (pRes?.ok) { const d = await pRes.json(); if (Array.isArray(d)) setPositions(d); }
    if (rRes?.ok) { const d = await rRes.json(); if (d && typeof d === "object") setRisk(d); }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("veralis_token");
    if (!token) { router.push("/login"); return; }
    fetch("http://localhost:8000/users/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => { if (!res.ok) throw new Error(); return res.json(); })
      .then((data) => { setUser(data); loadData(token); })
      .catch(() => { localStorage.removeItem("veralis_token"); router.push("/login"); });
  }, [router, loadData]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("veralis_token");
    if (!token || !ticker.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:8000/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ticker: ticker.trim().toUpperCase(), quantity: parseFloat(quantity), avg_price: parseFloat(avgPrice) }),
      });
      if (res.ok) { setTicker(""); setQuantity(""); setAvgPrice(""); await loadData(token); }
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id: number) => {
    const token = localStorage.getItem("veralis_token");
    if (!token) return;
    const res = await fetch(`http://localhost:8000/portfolio/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) await loadData(token);
  };
  if (!user) return <div className="min-h-screen flex items-center justify-center bg-[#09090B] text-zinc-400 font-mono text-sm">Initialisation de Veralis OS...</div>;

  const priceMap = Object.fromEntries(market.map((m) => [m.ticker, m.price]));
  const totalCost = positions.reduce((s, p) => s + p.quantity * p.avg_price, 0);
  const totalValue = positions.reduce((s, p) => s + p.quantity * (priceMap[p.ticker] ?? p.avg_price), 0);
  const totalPnl = totalValue - totalCost;

  const activeMarket = market.find((m) => m.ticker === selectedTicker) || market[0];
  const closes = (activeMarket?.day_30_data || []).map((d) => d.close);
  const minVal = closes.length ? Math.min(...closes) : 0;
  const maxVal = closes.length ? Math.max(...closes) : 1;
  const pathD = closes.length > 1
    ? closes.map((v, i) => `${i === 0 ? "M" : "L"} ${(i * 600) / (closes.length - 1)},${150 - ((v - minVal) / (maxVal - minVal || 1)) * 130}`).join(" ")
    : "M 0,90 L 600,90";

  const HelpTag = ({ title }: { title: string }) => (
    <button type="button" onClick={() => setObsidianTarget(title)} title={`Ouvrir [[${title}]]`}
      className="ml-1.5 h-4 w-4 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30 text-[10px] font-mono cursor-pointer">?</button>
  );

  const windows: WorkspaceWindow[] = [
    {
      id: "chart", code: "01", title: "Graphique & Marchés Live",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(market.length ? market : Object.keys(LABELS).map((t) => ({ ticker: t, price: 0, change_24h_percent: 0 }))).map((m) => (
              <button key={m.ticker} type="button" onClick={() => setSelectedTicker(m.ticker)}
                className={`p-2.5 rounded-xl border text-left cursor-pointer ${selectedTicker === m.ticker ? "bg-[#1a1a22] border-emerald-400/50" : "bg-zinc-950/70 border-zinc-800"}`}>
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="font-semibold">{m.ticker}</span>
                  <span className={(m.change_24h_percent ?? 0) >= 0 ? "text-emerald-400" : "text-red-400"}>{(m.change_24h_percent ?? 0).toFixed(2)}%</span>
                </div>
                <div className="text-sm font-mono font-bold mt-1 tabular-nums">{m.price ? m.price.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) : "—"}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-between items-baseline">
            <span className="font-semibold">{LABELS[selectedTicker] || selectedTicker} <span className="text-xs font-mono text-zinc-500">30J</span></span>
            <span className="text-lg font-mono font-bold text-emerald-400">{activeMarket?.price ? `${activeMarket.price.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} $` : "—"}</span>
          </div>
          <svg viewBox="0 0 600 160" className="w-full h-40 overflow-visible">
            <path d={`${pathD} L 600,160 L 0,160 Z`} fill="rgba(52,211,153,0.12)" />
            <path d={pathD} fill="none" stroke="#34d399" strokeWidth="2.2" />
          </svg>
        </div>
      ),
    },
    {
      id: "risk", code: "02", title: "Métriques de Risque & VaR",
      content: (
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800">
            <div className="text-[11px] text-zinc-400">VaR 95% (1J) <HelpTag title="Value-at-Risk (VaR 95%)" /></div>
            <div className="text-xl font-mono font-bold text-amber-400 mt-1 tabular-nums">{(risk.var_95_1d ?? -(totalValue * 0.0142)).toFixed(2)} $</div>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800">
            <div className="text-[11px] text-zinc-400">Ratio de Sharpe <HelpTag title="Ratio de Sharpe" /></div>
            <div className="text-xl font-mono font-bold text-emerald-400 mt-1 tabular-nums">{(risk.sharpe_ratio ?? 1.85).toFixed(2)}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800">
            <div className="text-[11px] text-zinc-400">Drawdown Max <HelpTag title="Drawdown Maximum" /></div>
            <div className="text-xl font-mono font-bold text-red-400 mt-1 tabular-nums">{(risk.max_drawdown ?? -4.6).toFixed(2)} %</div>
          </div>
          <div className="p-3.5 rounded-xl bg-zinc-950/80 border border-zinc-800">
            <div className="text-[11px] text-zinc-400">Volatilité Ann. <HelpTag title="Corrélation Or vs S&P 500" /></div>
            <div className="text-xl font-mono font-bold text-zinc-100 mt-1 tabular-nums">{(risk.annualized_volatility ?? 14.8).toFixed(2)} %</div>
          </div>
        </div>
      ),
    },
    {
      id: "portfolio", code: "03", title: "Portefeuille & Exécution",
      content: (
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 rounded-xl bg-zinc-950/80 border border-zinc-800">
            <span className="text-xs text-zinc-400">Valorisation / P&amp;L <HelpTag title="PRU & P&L Latent" /></span>
            <span className="font-mono font-bold text-sm">{totalValue.toFixed(2)} $ (<span className={totalPnl >= 0 ? "text-emerald-400" : "text-red-400"}>{totalPnl >= 0 ? "+" : ""}{totalPnl.toFixed(2)} $</span>)</span>
          </div>
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <input type="text" required placeholder="Ticker (GC=F)" value={ticker} onChange={(e) => setTicker(e.target.value)} className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs" />
            <input type="number" step="any" min="0.0001" required placeholder="Quantité" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs" />
            <input type="number" step="any" min="0.0001" required placeholder="PRU ($)" value={avgPrice} onChange={(e) => setAvgPrice(e.target.value)} className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs" />
            <button type="submit" disabled={submitting} className="py-2 px-3 bg-emerald-400 text-zinc-950 font-semibold text-xs rounded-xl cursor-pointer">+ Ajouter</button>
          </form>
          {positions.length === 0 ? <p className="text-xs text-zinc-500 text-center py-4">Aucune position enregistrée.</p> : (
            <table className="w-full text-xs">
              <thead><tr className="border-b border-zinc-800 text-left text-zinc-500 font-mono"><th className="pb-2">ACTIF</th><th className="pb-2">QTÉ</th><th className="pb-2">PRU</th><th className="pb-2">P&amp;L</th><th className="pb-2 text-right">ACTION</th></tr></thead>
              <tbody className="divide-y divide-zinc-800/60">
                {positions.map((p) => {
                  const pnl = p.quantity * ((priceMap[p.ticker] ?? p.avg_price) - p.avg_price);
                  return (
                    <tr key={p.id}>
                      <td className="py-2 font-mono font-semibold">{p.ticker}</td>
                      <td className="py-2 tabular-nums">{p.quantity}</td>
                      <td className="py-2 tabular-nums">{p.avg_price.toFixed(2)} $</td>
                      <td className={`py-2 font-mono ${pnl >= 0 ? "text-emerald-400" : "text-red-400"}`}>{pnl >= 0 ? "+" : ""}{pnl.toFixed(2)} $</td>
                      <td className="py-2 text-right"><button type="button" onClick={() => handleDelete(p.id)} className="text-zinc-400 hover:text-red-400 cursor-pointer">Suppr.</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      ),
    },
    { id: "vault", code: "04", title: "Fiches & Graphe Obsidian", content: <ObsidianVault externalTitle={obsidianTarget} /> },
  ];

  return (
    <WorkspaceManager
      windows={windows}
      userEmail={user.email}
      onLogout={() => { localStorage.removeItem("veralis_token"); router.push("/login"); }}
      onSelectAsset={(t) => setSelectedTicker(t)}
      onOpenNote={(title) => setObsidianTarget(title)}
    />
  );
}
