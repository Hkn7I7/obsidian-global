"use client";
import React, { useState, useEffect } from "react";
import CommandPalette from "./CommandPalette";

export interface WorkspaceWindow {
  id: string;
  code: string;
  title: string;
  content: React.ReactNode;
}

export default function WorkspaceManager({
  windows, userEmail, onLogout, onSelectAsset, onOpenNote,
}: {
  windows: WorkspaceWindow[];
  userEmail: string;
  onLogout: () => void;
  onSelectAsset: (ticker: string) => void;
  onOpenNote: (title: string) => void;
}) {
  const [openIds, setOpenIds] = useState<string[]>(windows.map((w) => w.id));
  const [minimizedIds, setMinimizedIds] = useState<string[]>([]);
  const [maximizedId, setMaximizedId] = useState<string | null>(null);
  const [layout, setLayout] = useState<"2col" | "3col" | "focus">("2col");
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPaletteOpen((v) => !v); }
      else if (e.key === "Escape") { setPaletteOpen(false); setMaximizedId(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openWindow = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setMinimizedIds((prev) => prev.filter((x) => x !== id));
  };

  const toggleWindow = (id: string) => {
    if (openIds.includes(id)) {
      setOpenIds((prev) => prev.filter((x) => x !== id));
      if (maximizedId === id) setMaximizedId(null);
    } else openWindow(id);
  };

  const gridClass = layout === "focus" ? "grid-cols-1" : layout === "3col" ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1 lg:grid-cols-2";
  const visible = maximizedId ? windows.filter((w) => w.id === maximizedId) : windows.filter((w) => openIds.includes(w.id));

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
      <header className="sticky top-0 z-30 bg-[#09090B]/95 backdrop-blur border-b border-zinc-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-lg bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold text-xs">V</div>
          <span className="font-semibold text-sm">VERALIS <span className="text-[11px] font-mono text-emerald-400">OS</span></span>
          <div className="hidden xl:flex items-center gap-1.5 ml-2">
            {windows.map((w) => (
              <button key={w.id} type="button" onClick={() => toggleWindow(w.id)}
                className={`px-2 py-1 rounded text-xs font-mono border cursor-pointer ${openIds.includes(w.id) ? "bg-[#1a1a22] text-zinc-100 border-emerald-400/30" : "bg-zinc-950 text-zinc-500 border-zinc-800"}`}>
                [{w.code}] {w.title}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setPaletteOpen(true)} className="px-2.5 py-1.5 rounded-lg bg-[#111114] border border-zinc-800 text-xs text-zinc-300 cursor-pointer">
            Commandes <kbd className="text-[10px] font-mono bg-zinc-900 px-1 rounded ml-1">Ctrl+K</kbd>
          </button>
          <div className="hidden sm:flex bg-[#111114] border border-zinc-800 rounded-lg p-0.5 text-[11px] font-mono">
            {(["2col", "3col", "focus"] as const).map((m) => (
              <button key={m} type="button" onClick={() => { setMaximizedId(null); setLayout(m); }}
                className={`px-2 py-1 rounded cursor-pointer ${layout === m && !maximizedId ? "bg-emerald-400 text-zinc-950 font-semibold" : "text-zinc-400"}`}>
                {m.toUpperCase()}
              </button>
            ))}
          </div>
          <span className="hidden md:inline text-xs font-mono text-zinc-500">{userEmail}</span>
          <button type="button" onClick={onLogout} className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-red-500/20 text-xs cursor-pointer">Quitter</button>
        </div>
      </header>
      <main className={`flex-1 p-4 lg:p-6 grid ${gridClass} gap-5 items-start`}>
        {visible.map((win) => {
          const isMin = minimizedIds.includes(win.id) && !maximizedId;
          const isMax = maximizedId === win.id;
          return (
            <section key={win.id} className={`bg-[#111114] border border-zinc-800 rounded-2xl overflow-hidden ${isMax ? "lg:col-span-full" : ""}`}>
              <div className="px-4 py-2 bg-[#0c0d10] border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">{win.code}</span>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">{win.title}</h2>
                </div>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => setMinimizedIds((p) => p.includes(win.id) ? p.filter((x) => x !== win.id) : [...p, win.id])} className="h-6 w-6 rounded hover:bg-zinc-800 text-xs font-mono cursor-pointer">_</button>
                  <button type="button" onClick={() => setMaximizedId(isMax ? null : win.id)} className="h-6 w-6 rounded hover:bg-zinc-800 text-xs font-mono cursor-pointer">□</button>
                  <button type="button" onClick={() => toggleWindow(win.id)} className="h-6 w-6 rounded hover:bg-red-500/20 text-xs font-mono cursor-pointer">×</button>
                </div>
              </div>
              {!isMin && <div className="p-4">{win.content}</div>}
            </section>
          );
        })}
      </main>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onOpenWindow={openWindow} onSelectAsset={onSelectAsset} onOpenNote={onOpenNote} onChangeLayout={(m) => { setMaximizedId(null); setLayout(m); }} />
    </div>
  );
}
