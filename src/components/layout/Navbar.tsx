import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command, Sun, Moon, Monitor, PanelLeft, Gem, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useUIStore } from "@/store/useUIStore";
import { useCollectionStore } from "@/store/useCollectionStore";
import { useKeyboardShortcut } from "@/hooks";
import { cn } from "@/lib/utils";
import type { Theme } from "@/types";
import { fadeDown, scaleIn } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Community", href: "/feed" },
  { label: "Collection", href: "/collection" },
];

const THEMES: { value: Theme; icon: typeof Sun; label: string }[] = [
  { value: "light", icon: Sun, label: "Light" },
  { value: "dark", icon: Moon, label: "Dark" },
  { value: "system", icon: Monitor, label: "System" },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, setTheme, setSidebarCollapsed, sidebarCollapsed, setCommandPaletteOpen } = useUIStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [themeOpen, setThemeOpen] = useState(false);
  const wishlistCount = useCollectionStore((s) => s.wishlist.length);

  useKeyboardShortcut(["Control", "k"], () => setCommandPaletteOpen(true));
  useKeyboardShortcut(["Meta", "k"], () => setCommandPaletteOpen(true));
  useKeyboardShortcut(["Escape"], () => {
    setSearchOpen(false);
    setThemeOpen(false);
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchValue.trim())}`);
      setSearchOpen(false);
      setSearchValue("");
    }
  };

  const ThemeIcon = THEMES.find((t) => t.value === theme)?.icon ?? Moon;

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-zinc-200 dark:border-zinc-800 glass flex items-center px-4 gap-3">
      {/* Sidebar toggle */}
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="hidden lg:flex"
        aria-label="Toggle sidebar"
      >
        <PanelLeft className="h-4 w-4" />
      </Button>

      {/* Logo (mobile) */}
      <Link to="/marketplace" className="flex items-center gap-2 lg:hidden">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
          <Gem className="h-4 w-4 text-white" />
        </div>
        <span className="font-display font-bold text-sm text-zinc-900 dark:text-zinc-100">
          Collector&apos;s Hub
        </span>
      </Link>

      {/* Desktop nav links */}
      <nav className="hidden lg:flex items-center gap-1 flex-1">
        {NAV_LINKS.map(({ label, href }) => {
          const active = location.pathname.startsWith(href);
          return (
            <Link
              key={href}
              to={href}
              className={cn(
                "relative px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                active
                  ? "text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60"
              )}
            >
              {label}
              {active && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-brand-500 dark:bg-brand-400"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2 ml-auto">
        {/* Global search */}
        <AnimatePresence>
          {searchOpen ? (
            <motion.form
              {...scaleIn}
              onSubmit={handleSearch}
              className="flex items-center gap-2"
            >
              <Input
                autoFocus
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search collectibles..."
                className="w-56 h-8 text-xs"
              />
              <Button type="button" variant="ghost" size="icon-sm" onClick={() => setSearchOpen(false)}>
                <X className="h-3.5 w-3.5" />
              </Button>
            </motion.form>
          ) : (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </Button>
          )}
        </AnimatePresence>

        {/* Command palette hint */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden md:flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-700 h-8 px-2.5 text-xs rounded-lg"
          aria-label="Open command palette"
        >
          <Command className="h-3 w-3" />
          <span className="font-mono">K</span>
        </Button>

        {/* Wishlist count badge */}
        {wishlistCount > 0 && (
          <Link
            to="/collection"
            className="relative flex items-center justify-center h-8 w-8 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <span className="text-xs font-bold text-brand-500 dark:text-brand-400">{wishlistCount}</span>
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-brand-500 dark:bg-brand-400" />
          </Link>
        )}

        {/* Theme toggle */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setThemeOpen(!themeOpen)}
            aria-label="Toggle theme"
          >
            <ThemeIcon className="h-4 w-4" />
          </Button>
          <AnimatePresence>
            {themeOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setThemeOpen(false)}
                />
                <motion.div
                  {...fadeDown}
                  className="absolute right-0 top-full mt-2 z-20 w-36 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-[hsl(var(--surface))] shadow-floating p-1 overflow-hidden"
                >
                  {THEMES.map(({ value, icon: Icon, label }) => (
                    <button
                      key={value}
                      onClick={() => { setTheme(value); setThemeOpen(false); }}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                        theme === value
                          ? "bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300"
                          : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {label}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
