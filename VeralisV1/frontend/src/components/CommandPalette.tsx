"use client";
import React, { useState, useEffect } from "react";
import { VAULT_NOTES } from "./ObsidianVault";

export default function CommandPalette({
  open, onClose, onOpenWindow, onSelectAsset, onOpenNote, onChangeLayout,
}: {
  open: boolean;
  onClose: () => void;
  onOpenWindow: (winId: string) => void;
  onSelectAsset: (ticker: string) => void;
  onOpenNote: (title: string) => void;
  onChangeLayout: (layout: "2col" | "3col" | "focus") => void;
}) {
  const [query, setQuery] = useState("");
  useEffect(() => { if (open) setQuery(""); }, [open]);
  if (!open) return null;

  const actions = [
    { id: "w-chart", group: "Fenêtre", label: "[01] Graphique & Marchés", onSelect: () => onOpenWindow("chart") },
    { id: "w-risk", group: "Fenêtre", label: "[02] Métriques de Risque & VaR", onSelect: () => onOpenWindow("risk") },
    { id: "w-port", group: "Fenêtre", label: "[03] Portefeuille & Exécution", onSelect: () => onOpenWindow("portfolio") },
    { id: "w-vault", group: "Fenêtre", label: "[04] Fiches & Graphe Obsidian", onSelect: () => onOpenWindow("vault") },
    { id: "l-2", group: "Grille", label: "Affichage 2 Colonnes", onSelect: () => onChangeLayout("2col") },
    { id: "l-3", group: "Grille", label: "Affichage 3 Colonnes", onSelect: () => onChangeLayout("3col") },
    { id: "l-f", group: "Grille", label: "Mode Focus Plein Écran", onSelect: () => onChangeLayout("focus") },
    { id: "a-1", group: "Actif", label: "Or (GC=F)", onSelect: () => { onSelectAsset("GC=F"); onOpenWindow("chart"); } },
    { id: "a-2", group: "Actif", label: "S&P 500 (^GSPC)", onSelect: () => { onSelectAsset("^GSPC"); onOpenWindow("chart"); } },
    { id: "a-3", group: "Actif", label: "CAC 40 (^FCHI)", onSelect: () => { onSelectAsset("^FCHI"); onOpenWindow("chart"); } },
    { id: "a-4", group: "Actif", label: "Bitcoin (BTC-USD)", onSelect: () => { onSelectAsset("BTC-USD"); onOpenWindow("chart"); } },
    ...VAULT_NOTES.map((n) => ({
      id: `n-${n.id}`, group: "Fiche", label: `[[${n.title}]]`,
      onSelect: () => { onOpenNote(n.title); onOpenWindow("vault"); },
    })),
  ];

  const filtered = actions.filter((a) => `${a.group} ${a.label}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-24 p-4" onClick={onClose}>
      <div className="w-full max-w-lg bg-[#111114] border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center px-4 py-3 border-b border-zinc-800 gap-2">
          <span className="text-xs font-mono text-emerald-400">CMD&gt;</span>
          <input autoFocus type="text" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Fenêtre, actif ou fiche [[wikilink]]..." className="w-full bg-transparent text-sm text-zinc-100 focus:outline-none" />
          <button type="button" onClick={onClose} className="text-xs font-mono text-zinc-500">ESC</button>
        </div>
        <div className="max-h-72 overflow-y-auto divide-y divide-zinc-800/60">
          {filtered.map((item) => (
            <button key={item.id} type="button" onClick={() => { item.onSelect(); onClose(); }}
              className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-[#1a1a22] cursor-pointer">
              <span className="text-sm text-zinc-200">{item.label}</span>
              <span className="text-[10px] font-mono uppercase text-zinc-500">{item.group}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
