"use client";
import React, { useState, useEffect } from "react";

export interface VaultNote {
  id: string;
  title: string;
  tag: string;
  links: string[];
  x: number;
  y: number;
  calloutType: "INFO" | "FORMULA" | "RISK";
  calloutTitle: string;
  calloutBody: string;
  summary: string;
}

export const VAULT_NOTES: VaultNote[] = [
  { id: "var", title: "Value-at-Risk (VaR 95%)", tag: "#risque", links: ["Drawdown Maximum", "Ratio de Sharpe"], x: 70, y: 45, calloutType: "RISK", calloutTitle: "Seuil de perte maximale 1J", calloutBody: "Une VaR 95% (1J) de -350 $ indique 95 % de probabilité que la perte sur 24h ne dépasse pas 350 $.", summary: "Estimation statistique de la perte maximale attendue sur un horizon donné au seuil de confiance de 95 %." },
  { id: "sharpe", title: "Ratio de Sharpe", tag: "#performance", links: ["Value-at-Risk (VaR 95%)", "Corrélation Or vs S&P 500"], x: 215, y: 40, calloutType: "FORMULA", calloutTitle: "Formule rendement / volatilité", calloutBody: "Sharpe = (Rp - Rf) / σp. Au-dessus de 1.5, le rendement excédentaire rémunère efficacement le risque pris.", summary: "Mesure la performance ajustée du risque d'un portefeuille par unité de volatilité." },
  { id: "drawdown", title: "Drawdown Maximum", tag: "#risque", links: ["Value-at-Risk (VaR 95%)", "PRU & P&L Latent"], x: 75, y: 130, calloutType: "RISK", calloutTitle: "Asymétrie des pertes", calloutBody: "Une baisse de -20 % demande +25 % pour revenir à l'équilibre ; -50 % demande +100 %.", summary: "Recul maximal enregistré entre un sommet historique du capital et le creux suivant." },
  { id: "correlation", title: "Corrélation Or vs S&P 500", tag: "#macro", links: ["Ratio de Sharpe", "PRU & P&L Latent"], x: 225, y: 125, calloutType: "INFO", calloutTitle: "Diversification défensive", calloutBody: "L'or (GC=F) présente souvent une corrélation faible ou négative lors des tensions sur les actions (^GSPC).", summary: "Mesure la synchronisation entre deux actifs (-1 à +1) pour réduire la variance globale." },
  { id: "pru", title: "PRU & P&L Latent", tag: "#exécution", links: ["Drawdown Maximum", "Corrélation Or vs S&P 500"], x: 150, y: 85, calloutType: "INFO", calloutTitle: "Valorisation mark-to-market", calloutBody: "P&L Latent = Quantité × (Cours Actuel - PRU). Évolue en temps réel tant que la ligne est ouverte.", summary: "Coût moyen pondéré d'entrée permettant de suivre la plus ou moins-value latente." }
];
const CALLOUT_STYLES = {
  INFO: "border-sky-400 bg-sky-500/10 text-sky-300",
  FORMULA: "border-violet-400 bg-violet-500/10 text-violet-300",
  RISK: "border-amber-400 bg-amber-500/10 text-amber-300",
};

export default function ObsidianVault({ externalTitle }: { externalTitle?: string | null }) {
  const [openIds, setOpenIds] = useState<string[]>(["var", "sharpe"]);
  const [activeId, setActiveId] = useState<string>("var");
  const [showGraph, setShowGraph] = useState<boolean>(true);

  const openNoteByTitle = (title: string) => {
    const found = VAULT_NOTES.find((n) => n.title.toLowerCase() === title.toLowerCase());
    if (!found) return;
    setOpenIds((prev) => (prev.includes(found.id) ? prev : [...prev, found.id]));
    setActiveId(found.id);
  };

  useEffect(() => {
    if (externalTitle) openNoteByTitle(externalTitle);
  }, [externalTitle]);

  const note = VAULT_NOTES.find((n) => n.id === activeId) || VAULT_NOTES[0];

  return (
    <div className="bg-[#0d0f14] border border-zinc-800 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 bg-[#090b0f] border-b border-zinc-800 gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {openIds.map((id) => {
            const item = VAULT_NOTES.find((n) => n.id === id);
            if (!item) return null;
            return (
              <button key={id} type="button" onClick={() => setActiveId(id)}
                className={`px-2.5 py-1 rounded text-xs cursor-pointer ${id === note.id ? "bg-[#171b24] text-violet-300 border border-violet-500/30" : "text-zinc-400"}`}>
                {item.title}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => setShowGraph((v) => !v)}
          className="text-[11px] font-mono px-2 py-1 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30 cursor-pointer shrink-0">
          {showGraph ? "Masquer Graphe" : "Graphe"}
        </button>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-zinc-100">{note.title}</h3>
          <span className="text-[11px] font-mono text-violet-400">{note.tag}</span>
        </div>
        <p className="text-xs text-zinc-300 leading-relaxed">{note.summary}</p>
        <div className={`p-3 rounded-lg border-l-4 ${CALLOUT_STYLES[note.calloutType]}`}>
          <div className="text-[11px] font-mono font-semibold">[!{note.calloutType}] {note.calloutTitle}</div>
          <p className="text-xs text-zinc-200 mt-1">{note.calloutBody}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {note.links.map((link) => (
            <button key={link} type="button" onClick={() => openNoteByTitle(link)}
              className="text-xs font-mono px-2 py-1 rounded bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 border border-violet-500/25 cursor-pointer">
              [[{link}]]
            </button>
          ))}
        </div>
        {showGraph && (
          <svg viewBox="0 0 300 165" className="w-full h-36 bg-[#080a0e] rounded-lg border border-zinc-800">
            {VAULT_NOTES.map((src) => src.links.map((t) => {
              const dst = VAULT_NOTES.find((n) => n.title === t);
              return dst ? <line key={`${src.id}-${dst.id}`} x1={src.x} y1={src.y} x2={dst.x} y2={dst.y} stroke="rgba(139,92,246,0.3)" strokeWidth="1.2" /> : null;
            }))}
            {VAULT_NOTES.map((n) => (
              <g key={n.id} onClick={() => openNoteByTitle(n.title)} className="cursor-pointer">
                <circle cx={n.x} cy={n.y} r={n.id === note.id ? 7 : 5} fill={n.id === note.id ? "#a78bfa" : "#34d399"} />
                <text x={n.x} y={n.y + 15} textAnchor="middle" fill="#a1a1aa" fontSize="8" fontFamily="monospace">{n.title.split(" ")[0]}</text>
              </g>
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}
