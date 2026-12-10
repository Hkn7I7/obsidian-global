import React, { useState, useRef, useCallback, useEffect } from "react";

// CommandPalette component - Ctrl+K keyboard shortcut for opening windows/assets/fiches
// Inspired by Linear's command palette and Obsidian's swipe-to-type

interface Command {
  id: string;
  label: string;
  description?: string;
  shortcut?: string;
  action: () => void;
  category?: "window" | "asset" | "fiche" | "view";
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  userToken?: string;
  onCommandSelect: (command: Command) => void;
}

const DEFAULT_COMMANDS: Command[] = [
  // Window management
  {
    id: "new-window",
    label: "Nouvelle fenêtre",
    description: "Ouvrir une nouvelle fenêtre de terminal",
    shortcut: "Ctrl+N",
    action: () => {},
    category: "window",
  },
  {
    id: "minimize-window",
    label: "Minimiser fenêtre",
    description: "Minimiser la fenêtre actuelle",
    shortcut: "Ctrl+M",
    action: () => {},
    category: "window",
  },
  {
    id: "close-window",
    label: "Fermer fenêtre",
    description: "Fermer la fenêtre actuelle",
    shortcut: "Ctrl+W",
    action: () => {},
    category: "window",
  },

  // Asset management
  {
    id: "add-position",
    label: "Ajouter position",
    description: "Ajouter une nouvelle position de portefeuille",
    shortcut: "Ctrl+Shift+A",
    action: () => {},
    category: "asset",
  },
  {
    id: "remove-position",
    label: "Supprimer position",
    description: "Supprimer une position du portefeuille",
    shortcut: "Ctrl+Shift+D",
    action: () => {},
    category: "asset",
  },

  // Risk metrics
  {
    id: "var-analysis",
    label: "Analyse VaR",
    description: "Afficher les métriques de risque VaR 95%",
    shortcut: "Ctrl+R",
    action: () => {},
    category: "risk",
  },
  {
    id: "positions-table",
    label: "Tableau positions",
    description: "Afficher le tableau des positions",
    shortcut: "Ctrl+P",
    action: () => {},
    category: "view",
  },

  // Fiches/Obsidian
  {
    id: "new-fiche",
    label: "Nouvelle fiche",
    description: "Créer une nouvelle fiche Obsidian",
    shortcut: "Ctrl+Shift+F",
    action: () => {},
    category: "fiche",
  },
  {
    id: "search-fiches",
    label: "Rechercher fiches",
    description: "Rechercher parmi les fiches existantes",
    shortcut: "Ctrl+Shift+S",
    action: () => {},
    category: "fiche",
  },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  userToken,
  onCommandSelect,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Handle Escape to close
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      // Handle Ctrl+K to reopen (shouldn't trigger twice)
      if (event.ctrlKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        // Don't reopen if already open
        if (isOpen) return;
        onClose(); // This will be handled by parent
        return;
      }
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown, isOpen, onClose]);

  if (!isOpen) return null;

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.trim();
      if (!value) return;

      // Find matching command by label, shortcut, or description
      const lowerValue = value.toLowerCase();
      const matchedCommand = DEFAULT_COMMANDS.find(
        (cmd) =>
          cmd.label.toLowerCase().includes(lowerValue) ||
          cmd.description?.toLowerCase().includes(lowerValue) ||
          (cmd.shortcut && cmd.shortcut.toLowerCase().includes(lowerValue))
      );

      if (matchedCommand) {
        onCommandSelect(matchedCommand);
      } else {
        // Show suggestions based on partial match
        const suggestions = DEFAULT_COMMANDS.filter(
          (cmd) =>
            cmd.label.toLowerCase().includes(lowerValue) ||
            (cmd.description && cmd.description.toLowerCase().includes(lowerValue))
        );

        if (suggestions.length > 0) {
          // Show first suggestion auto-complete
          onCommandSelect(suggestions[0]);
        }
      }

      // Clear input after selection
      setTimeout(() => e.target.value = "", 100);
    },
    [onCommandSelect]
  );

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-2"
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className="bg-zinc-950 rounded-2xl w-full max-w-md mx-4 border border-zinc-700 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-zinc-100 text-xl font-bold">
            Palette de commandes
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-zinc-800 cursor-pointer transition-colors"
            aria-label="Fermer la palette de commandes"
          >
            <svg
              className="w-4 h-4"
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
        </div>

        <div className="space-y-3">
          {/* Search input */}
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              ref={inputRef}
              className="w-full px-4 py-3 bg-zinc-800 rounded-xl text-zinc-100 text-lg placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-zinc-950"
              placeholder="Appuyez sur Ctrl+K ou tapez une commande..."
              defaultValue=""
              onChange={handleInputChange}
              autoFocus
            />
          </div>

          {/* Recent commands or categories */}
          <div className="pt-4 border-t border-zinc-800/50">
            <h4 className="text-zinc-500 text-sm font-medium mb-3">Commandes récentes</h4>
            <div className="space-y-1 text-zinc-400 text-sm">
              {DEFAULT_COMMANDS.slice(0, 8).map((cmd) => (
                <button
                  key={cmd.id}
                  onClick={() => onCommandSelect(cmd)}
                  className="flex items-center gap-2 px-3 py-2 rounded hover:bg-zinc-800/50 cursor-pointer transition-colors"
                >
                  <kbd className="bg-zinc-700 text-zinc-100 text-xs font-medium px-2 py-1 rounded">
                    {cmd.shortcut || ""}
                  </kbd>
                  <span>{cmd.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer with keyboard shortcuts hint */}
        <div className="pt-4 border-t border-zinc-800/50 text-zinc-500 text-xs flex justify-between">
          <span>Appuyez sur <kbd className="bg-zinc-700 text-zinc-100 text-xs px-2 py-1 rounded">Ctrl</kbd><kbd className="bg-zinc-700 text-zinc-100 text-xs px-2 py-1 rounded">+K</kbd> pour rouvrir</span>
          <span>Échap pour fermer</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;