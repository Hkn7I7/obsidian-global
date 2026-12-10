import React, { useState, useEffect, useRef, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";

// Component styles will be applied via Tailwind CSS classes
// This component provides the OS/terminal style workspace manager

export interface WindowConfig {
  id: string;
  title: string;
  component: React.ComponentType;
  size?: "medium" | "large" | "full";
  minimized: boolean;
  x: number;
  y: number;
}

export interface WorkspaceManagerProps {
  userToken?: string;
}

const DEFAULT_WINDOWS: WindowConfig[] = [
  {
    id: uuidv4(),
    title: "Graphique & Analyse Technique",
    size: "large",
    minimized: false,
    x: 0,
    y: 0,
  },
  {
    id: uuidv4(),
    title: "Portefeuille & Exécution",
    size: "medium",
    minimized: false,
    x: 400,
    y: 0,
  },
  {
    id: uuidv4(),
    title: "Métriques de Risque & VaR",
    size: "medium",
    minimized: false,
    x: 800,
    y: 0,
  },
  {
    id: uuidv4(),
    title: "Fiches & Graphe Obsidian",
    size: "medium",
    minimized: false,
    x: 0,
    y: 400,
  },
];

export const WorkspaceManager: React.FC<WorkspaceManagerProps> = ({
  userToken,
}) => {
  const [windows, setWindows] = useState<WindowConfig[]>(DEFAULT_WINDOWS);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [focusedWindow, setFocusedWindow] = useState<string | null>(null);
  const commandInputRef = useRef<HTMLInputElement>(null);

  // Keydown handler for Ctrl+K command palette
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandPaletteOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Window move handler
  const handleWindowMove = useCallback(
    (id: string, deltaX: number, deltaY: number) => {
      setWindows((prev) =>
        prev.map((window) =>
          window.id === id ? { ...window, x: window.x + deltaX, y: window.y + deltaY } : window
        )
      );
    },
    []
  );

  // Window resize handler
  const handleWindowResize = useCallback(
    (id: string, size: "medium" | "large" | "full") => {
      setWindows((prev) =>
        prev.map((window) =>
          window.id === id ? { ...window, size, minimized: size === "medium" ? !window.minimized : window.minimized } : window
        )
      );
    },
    []
  );

  // Minimize/maximize handler
  const handleWindowToggle = useCallback(
    (id: string) => {
      setWindows((prev) =>
        prev.map((window) =>
          window.id === id ? { ...window, minimized: !window.minimized } : window
        )
      );
    },
    []
  );

  // Close window handler
  const handleWindowClose = useCallback(
    (id: string) => {
      setWindows((prev) => prev.filter((window) => window.id !== id));
    },
    []
  );

  // Command palette handler
  const handleCommandSelect = useCallback(
    (command: string) => {
      setCommandPaletteOpen(false);
      // Handle various commands
      const lowerCmd = command.toLowerCase();
      if (lowerCmd.startsWith("window")) {
        const parts = command.split(" ");
        const targetId = parts[1];
        if (targetId) {
          const window = windows.find((w) => w.id === targetId);
          if (window) {
            if (lowerCmd.includes("minimize")) {
              handleWindowToggle(targetId);
            } else if (lowerCmd.includes("maximize")) {
              handleWindowResize(targetId, "full");
            } else if (lowerCmd.includes("close")) {
              handleWindowClose(targetId);
            }
          }
        }
      } else if (lowerCmd.includes("new")) {
        const title = lowerCmd.replace("new ", "").trim() || "Nouvelle fenêtre";
        setWindows((prev) => [
          ...prev,
          {
            id: uuidv4(),
            title,
            size: "medium",
            minimized: false,
            x: prev.length * 100,
            y: 0,
          },
        ]);
      }
    },
    [windows]
  );

  // Render window header (OS/terminal style)
  const renderWindowHeader = useCallback(
    (window: WindowConfig) => {
      const isMinimized = window.minimized;
      return (
        <div
          className="flex items-center justify-between px-3 py-2 rounded-t border-b bg-zinc-950/80 text-zinc-400 text-sm font-medium"
          style={{ userSelect: "none" }}
        >
          <span className="flex items-center gap-2">
            {/* Window control buttons */}
            <button
              onClick={() => handleWindowToggle(window.id)}
              className="p-1 rounded hover:bg-zinc-800 cursor-pointer transition-colors"
              title="Minimizer/Maximiser"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <button
              onClick={() => handleWindowResize(window.id, "full")}
              className="p-1 rounded hover:bg-zinc-800 cursor-pointer transition-colors"
              title="Maximiser"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 7h12a2 2 0 012 2v5a2 2 0 01-2 2h-7l-3 3L7 20V9a2 2 0 00-2-2H5a2 2 0 00-2 2v5a2 2 0 01-2 2H3a2 2 0 01-2-2v-5a2 2 0 00-2-2H2a2 2 0 01-2-2v-5a2 2 0 01-2-2"
                />
              </svg>
            </button>
            <button
              onClick={() => handleWindowClose(window.id)}
              className="p-1 rounded hover:bg-zinc-600 cursor-pointer transition-colors"
              title="Fermer"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </span>
          <span className="text-zinc-300 text-xs opacity-70">
            {window.title}
          </span>
        </div>
      );
    },
    []
  );

  // Render command palette
  const renderCommandPalette = useCallback(() => {
    if (!commandPaletteOpen) return null;

    return (
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <div
          className="bg-zinc-950 rounded-xl w-full max-w-md p-6 border border-zinc-700"
        >
          <h3 className="text-zinc-100 text-lg font-bold mb-4">
            Palette de commandes (Ctrl+K)
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-zinc-400 text-sm mb-1 flex justify-between">
                Nouvelle fenêtre
                <kbd className="text-zinc-500 text-sm">Ctrl+N</kbd>
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 bg-zinc-800 rounded text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                placeholder="Rechercher une fenêtre ou une action..."
                defaultValue="nouvelle fenêtre"
                ref={commandInputRef}
                onInput={(e) => handleCommandSelect(e.target.value)}
              />
            </div>
            <div>
              <label className="text-zinc-400 text-sm mb-1 flex justify-between">
                Minimiser fenêtre
                <kbd className="text-zinc-500 text-sm">Ctrl+M</kbd>
              </label>
              <span className="text-zinc-500 text-xs">Sélectionnez une fenêtre dans la liste</span>
            </div>
            <div>
              <label className="text-zinc-400 text-sm mb-1 flex justify-between">
                Fermer fenêtre
                <kbd className="text-zinc-500 text-sm">Ctrl+W</kbd>
              </label>
              <span className="text-zinc-500 text-xs">Sélectionnez une fenêtre</span>
            </div>
          </div>
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="mt-4 w-full py-2 bg-zinc-700 text-zinc-100 rounded text-sm hover:bg-zinc-600 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }, [commandPaletteOpen, windows, handleCommandSelect, commandInputRef]);

  // Render a single window
  const renderWindow = useCallback(
    (window: WindowConfig) => {
      if (window.minimized) {
        // Render minimized version as title bar only
        return renderWindowHeader(window);
      }

      return (
        <div
          key={window.id}
          className="relative overflow-hidden rounded-md border bg-zinc-950 shadow-lg"
          style={{
            position: "absolute",
            left: window.x,
            top: window.y,
            width: window.size === "full" ? "100%" : "calc(33.333% - 20px)",
            height: window.size === "full" ? "calc(100vh - 160px)" : "calc(50vh - 160px)",
          }}
        >
          {/* Window drag handle */}
          <div
            className="absolute top-0 left-0 right-0 h-px bg-zinc-700"
            style={{ userSelect: "none" }}
          />
          {/* Window header */}
          {renderWindowHeader(window)}
          {/* Window content area */}
          <div
            className="p-4 space-y-4 flex flex-col"
            style={{ flexGrow: 1, overflow: "auto" }}
          >
            {/* Window content would be rendered by the child component */}
          </div>
        </div>
      );
    },
    [renderWindowHeader]
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top toolbar */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          {/* App name/logo */}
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
          {/* User info */}
          {userToken && (
            <span className="ml-6 text-zinc-500 text-sm">
              Connecté
            </span>
          )}
        </div>

        {/* Window control buttons on the right */}
        <div className="hidden md:flex items-center gap-2">
          {/* These are per-window controls, not global */}
        </div>
      </header>

      {/* Command palette */}
      {renderCommandPalette()}

      {/* Windows grid */}
      <div className="relative min-h-[calc(100vh-140px)] md:grid grid-cols-2 gap-4 md:grid-cols-3 pt-4">
        {windows.map((window) => renderWindow(window))}
      </div>
    </div>
  );
};

export default WorkspaceManager;