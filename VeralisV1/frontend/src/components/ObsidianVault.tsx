import React, { useState, useEffect, useRef } from "react";

// ObsidianVault component - Inspired by Obsidian.md UI
// Features: #0d0f14 dark background, [!INFO] [!FORMULA] [!RISK] callouts,
// wikilinks [[concept]], mini nodal SVG graph

interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

interface WikiLink {
  target: string;
  display?: string;
}

export interface ObsidianVaultProps {
  userToken?: string;
  initialNotes?: Note[];
}

const DEFAULT_NOTES: Note[] = [
  {
    id: "1",
    title: "Marché Or (GC=F)",
    content: "# Or (GC=F)\n\nPrix actuel: 2,345.50 $\n\n## Analyse technique\n\n### Niveaux clés\n- Résistance: 2,350 $\n- Support: 2,330 $\n\n### Indicateur RSI: 62.5 (achat imminent)\n\n![[Or_graphique]]\n\n> [!INFO]\nCette note suit l'évolution de l'or sur 30 jours avec données yfinance.\n\n> [!RISK]\nAttention à la volatilité accrue en fin de semaine.\n\n> [!FORMULA]\n\$Rendement = (Prix_final - Prix_initial) / Prix_initial\$",
    tags: ["matières premières", "or", "commodities"],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: "2",
    title: "S&P 500 (^GSPC)",
    content: "# S&P 500 (^GSPC)\n\nValeur actuelle: 5,200.00 $\n\n## Analyse technique\n\n### Niveaux clés\n- Résistance: 5,220 $\n- Support: 5,180 $\n\n### Moving Average 20: 5,150 $\n\n![[SP500_graphique]]\n\n> [!INFO]\nIndex de référence du marché américain.\n\n> [!RISK]\nZone de surachat potentielle RSI > 70.\n\n> [!FORMULA]\n\$\sigma = \sqrt{\frac{1}{N}\sum_{i=1}^{N}(x_i - \mu)^2}\$",
    tags: ["indices", "S&P 500", "actions"],
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 3600000,
  },
  {
    id: "3",
    title: "CAC 40 (^FCHI)",
    content: "# CAC 40 (^FCHI)\n\nValeur actuelle: 7,850.00 $\n\n## Analyse technique\n\n### Niveaux clés\n- Résistance: 7,880 $\n- Support: 7,820 $\n\n### Volatilité 30j: 18.5%\n\n![[CAC40_graphique]]\n\n> [!INFO]\nIndice phare de la place financière parisienne.\n\n> [!RISK]\nMédias en période de correction.\n\n> [!FORMULA]\n\$VaR_{95\%} = \mu - 1.645 \times \sigma\$",
    tags: ["indices", "CAC 40", "français"],
    createdAt: Date.now() - 172800000,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: "4",
    title: "Bitcoin (BTC-USD)",
    content: "# Bitcoin (BTC-USD)\n\nPrix actuel: 108,500.00 $\n\n## Analyse technique\n\n### Niveaux clés\n- Résistance: 109,000 $\n- Support: 107,500 $\n\n### Volatilité 30j: 45%\n\n![[BTC_graphique]]\n\n> [!INFO]\nCryptomonnaie reine, suivi de près.\n\n> [!RISK]\nTrès haute volatilité - position sizing strict.\n\n> [!FORMULA]\n$CAGR = \left(\frac{V_f}{V_i}\right)^{1/n} - 1$",
    tags: ["cryptomonnaie", "Bitcoin", "crypto"],
    createdAt: Date.now() - 259200000,
    updatedAt: Date.now() - 172800000,
  },
];

const CALLOUT_STYLES = {
  info: "bg-zinc-800/30 border-zinc-700/50",
  formula: "bg-zinc-800/30 border-zinc-600/50",
  risk: "bg-zinc-900/40 border-red-500/40",
};

export const ObsidianVault: React.FC<ObsidianVaultProps> = ({
  userToken,
  initialNotes = DEFAULT_NOTES,
}) => {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [inputValue, setInputValue] = useState("");
  const [focusedNote, setFocusedNote] = useState<Note | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Add a new note
  const handleAddNote = useCallback(() => {
    if (!inputValue.trim()) return;

    const newNote: Note = {
      id: uuidv4?.() || Math.random().toString(36).substr(2, 9),
      title: inputValue.trim(),
      content: "",
      tags: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    setNotes((prev) => [...prev, newNote]);
    setInputValue("");
  }, []);

  // Delete a note
  const handleDeleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => prev.filter((note) => note.id !== id));
    },
    []
  );

  // Toggle focus on note
  const handleFocusNote = useCallback(
    (note: Note) => {
      setFocusedNote(note);
    },
    []
  );

  // Open note content for editing
  const handleEditNote = useCallback(
    (note: Note) => {
      setInputValue(note.title);
      setFocusedNote(note);
    },
    []
  );

  // Handle wiki link click
  const handleWikiLink = useCallback(
    (target: string) => {
      // Navigate to note with matching title or tag
      const matchedNote = notes.find(
        (note) => note.title.toLowerCase().includes(target.toLowerCase())
      );
      if (matchedNote) {
        handleFocusNote(matchedNote);
      }
    },
    [notes]
  );

  // Parse wikilinks from content
  const parseWikilinks = useCallback(
    (content: string): WikiLink[] => {
      const links: WikiLink[] = [];
      const wikilinkRegex = /\[\[([^\]]+)\]\]/g;
      let match;

      while ((match = wikilinkRegex.exec(content)) !== null) {
        const fullMatch = match[1];
        const parts = fullMatch.split("|");
        const target = parts[0].trim();
        const display = parts.length > 1 ? parts[1].trim() : target;
        links.push({ target, display });
      }

      return links;
    },
    []
  );

  // Render a callout based on type
  const renderCallout = useCallback(
    (type: keyof typeof CALLOUT_STYLES, children: React.ReactNode) => {
      const styleClass = CALLOUT_STYLES[type];
      return (
        <div
          className={`p-4 rounded border ${styleClass} mb-4 flex items-start`}
        >
          <svg
            className="w-3 h-3 flex-shrink-0 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={type === "info"
                ? "M8.23 5h7.53a2.25 2.25 0 012.07 2.05 2.25 2.25 0 002.07 2.12v9.58a2.25 2.25 0 01-2.07 2.12 2.25 2.25 0 00-2.07 2.06H8.23a2.25 2.25 0 00-2.07 2.05 2.25 2.25 0 01-2.07-2.05v-9.58a2.25 2.25 0 012.07-2.12zm-.73-4.37a2.25 2.25 0 012.07 2.12v9.58a2.25 2.25 0 01-2.07 2.12 2.25 2.25 0 00-2.07-2.12H8.23a2.25 2.25 0 00-2.07-2.06 2.25 2.25 0 012.07-2.06v-9.58zm8.76 10H9.53m4.87 0a2.25 2.25 0 110 4.5h.01m0-4.5a2.25 2.25 0 00-2.25-2.25h-.01m8.66-4.5H15.78a2.25 2.25 0 00-2.25-2.25v-.01m8.66 4.5H15.78a2.25 2.25 0 100 4.5h-.01"
              />
            </svg>
            <span className="text-zinc-400 text-sm font-medium">{type
              .toUpperCase()
              .replace("info", "INFO")
              .replace("formula", "FORMULA")
              .replace("risk", "RISK")}</span>
          </svg>
          <span className="text-zinc-300 flex-1">{children}</span>
        </div>
      );
    },
    []
  );

  // Render a note
  const renderNote = useCallback(
    (note: Note) => {
      // Parse wikilinks in content
      const wikilinks = parseWikilinks(note.content);

      return (
        <div
          key={note.id}
          className="p-4 rounded-lg bg-zinc-900 border border-zinc-700 mb-4 hover:border-zinc-600 transition-colors cursor-pointer"
          onClick={() => handleFocusNote(note)}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="text-zinc-100 text-sm font-medium truncate">
                {note.title}
              </h4>
              <p className="text-zinc-500 text-xs line-clamp-2">
                {note.content.substring(0, 200)}...
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteNote(note.id);
              }}
              className="text-zinc-500 text-xs hover:text-red-400"
              aria-label="Supprimer la fiche"
            >
              ⨉
            </button>
          </div>

          {/* Render callouts within note content */}
          <div className="mt-3 space-y-3">
            {note.content.split(/(> !\[!\[A-Z\]\])/).map((part, index) => {
              // Simple detection of callout patterns
              const trimmed = part.trim();
              if (trimmed.startsWith("> [!INFO]")) {
                return renderCallout("info", (
                  <div dangerouslySetInnerHTML={{ __html: trimmed.replace("> [!INFO]", "").trim() }} />
                ));
              }
              if (trimmed.startsWith("> [!FORMULA]")) {
                return renderCallout("formula", (
                  <div dangerouslySetInnerHTML={{ __html: trimmed.replace("> [!FORMULA]", "").trim() }} />
                ));
              }
              if (trimmed.startsWith("> [!RISK]")) {
                return renderCallout("risk", (
                  <div dangerouslySetInnerHTML={{ __html: trimmed.replace("> [!RISK]", "").trim() }} />
                ));
              }
              return part;
            })}
          </div>

          {/* Render wikilinks as clickable tags */}
          {wikilinks.length > 0 && (
            <div className="mt-2 pt-2 border-t border-zinc-800/30">
              <p className="text-zinc-500 text-xs mb-1">Liens:</p>
              <div className="flex flex-wrap gap-1">
                {wikilinks.map((link) => (
                  <span
                    key={link.target}
                    className="text-zinc-400 text-xs capitalize rounded-full px-2 py-0.5 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
                    onClick={() => handleWikiLink(link.target)}
                  >
                    {link.display || link.target}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    },
    [notes, parseWikilinks, renderCallout, handleFocusNote, handleDeleteNote, handleWikiLink]
  );

  // Render the new note input form
  const renderNewNoteForm = useCallback(() => {
    return (
      <div className="p-4 border-t border-zinc-800/20 bg-zinc-950/50 mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddNote();
              }
            }}
            className="flex-1 bg-zinc-800 rounded border border-zinc-700 px-3 py-2 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:border-zinc-500"
            placeholder="Créer une nouvelle fiche..."
            ref={inputRef}
          />
          <button
            onClick={handleAddNote}
            className="bg-zinc-700 text-zinc-100 rounded px-4 py-2 text-sm hover:bg-zinc-600 transition-colors"
          >
            Créer
          </button>
        </div>
      </div>
    );
  }, [inputValue, handleAddNote]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-sm">
        <div className="flex items-center gap-3">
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
          <span className="text-zinc-300 font-semibold text-xs tracking-wide uppercase">Veralis Vault</span>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={handleAddNote}
            className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded transition-colors"
            aria-label="Nouvelle fiche"
          >
            + Nouvelle fiche
          </button>
        </div>
      </header>

      {/* Notes grid */}
      <main className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note) => renderNote(note))}
      </main>

      {/* New note form at bottom */}
      {renderNewNoteForm()}
    </div>
  );
};

// Helper to generate UUID (fallback if uuidv4 not available)
function uuidv4() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export default ObsidianVault;