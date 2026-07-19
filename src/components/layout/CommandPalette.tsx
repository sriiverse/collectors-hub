import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Command, Search, ArrowRight, ShoppingBag, Users, Package, X } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { MARKETPLACE_ITEMS } from "@/data/items";
import { FEED_POSTS } from "@/data/posts";
import { useDebounce } from "@/hooks";
import { modalBackdrop, scaleIn } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  href: string;
  icon: typeof ShoppingBag;
  category: string;
}

export function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen } = useUIStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedQuery = useDebounce(query, 150);

  const STATIC_COMMANDS: CommandItem[] = [
    { id: "marketplace", label: "Marketplace", description: "Browse collectibles", href: "/marketplace", icon: ShoppingBag, category: "Pages" },
    { id: "feed", label: "Community Feed", description: "Explore posts", href: "/feed", icon: Users, category: "Pages" },
    { id: "collection", label: "My Collection", description: "View your items", href: "/collection", icon: Package, category: "Pages" },
  ];

  const itemCommands: CommandItem[] = debouncedQuery
    ? MARKETPLACE_ITEMS.filter((i) =>
        i.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        i.category.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
        .slice(0, 4)
        .map((i) => ({
          id: i.id,
          label: i.title,
          description: i.category,
          href: `/marketplace/${i.id}`,
          icon: ShoppingBag,
          category: "Items",
        }))
    : [];

  const results = debouncedQuery
    ? [
        ...STATIC_COMMANDS.filter(
          (c) =>
            c.label.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
            (c.description ?? "").toLowerCase().includes(debouncedQuery.toLowerCase())
        ),
        ...itemCommands,
      ]
    : STATIC_COMMANDS;

  const selectItem = useCallback(
    (item: CommandItem) => {
      navigate(item.href);
      setCommandPaletteOpen(false);
      setQuery("");
    },
    [navigate, setCommandPaletteOpen]
  );

  useEffect(() => {
    if (!commandPaletteOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setCommandPaletteOpen(false); setQuery(""); }
      if (e.key === "ArrowDown") { e.preventDefault(); setSelectedIndex((i) => Math.min(i + 1, results.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setSelectedIndex((i) => Math.max(i - 1, 0)); }
      if (e.key === "Enter" && results[selectedIndex]) selectItem(results[selectedIndex]);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [commandPaletteOpen, results, selectedIndex, selectItem]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [debouncedQuery]);

  useEffect(() => {
    if (commandPaletteOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [commandPaletteOpen]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <>
          <motion.div
            {...modalBackdrop}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={() => { setCommandPaletteOpen(false); setQuery(""); }}
          />
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
            <motion.div
              {...scaleIn}
              className="w-full max-w-xl rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-[hsl(var(--surface))] shadow-floating overflow-hidden"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
                <Search className="h-4 w-4 text-zinc-400 flex-shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pages, items, or actions..."
                  className="flex-1 bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none"
                />
                {query && (
                  <button onClick={() => setQuery("")} className="text-zinc-400 hover:text-zinc-600">
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 text-xs text-zinc-400 border border-zinc-200 dark:border-zinc-700 rounded-md">
                  esc
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto py-2">
                {results.length === 0 ? (
                  <div className="py-8 text-center text-sm text-zinc-400">No results found</div>
                ) : (
                  results.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => selectItem(item)}
                      className={cn(
                        "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                        index === selectedIndex
                          ? "bg-brand-50 dark:bg-brand-950/50"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
                      )}
                    >
                      <div className={cn(
                        "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg",
                        index === selectedIndex
                          ? "bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400"
                          : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                      )}>
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{item.label}</p>
                        {item.description && (
                          <p className="text-xs text-zinc-400 dark:text-zinc-500 truncate">{item.description}</p>
                        )}
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-zinc-300 dark:text-zinc-600 flex-shrink-0" />
                    </button>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center gap-4 px-4 py-2.5 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-400">
                <span className="flex items-center gap-1"><kbd className="font-mono">??</kbd> navigate</span>
                <span className="flex items-center gap-1"><kbd className="font-mono">?</kbd> select</span>
                <span className="flex items-center gap-1"><kbd className="font-mono">esc</kbd> close</span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
