import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag, Users, Package, Gem, ChevronLeft,
  TrendingUp, Clock, Star, BookMarked
} from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useCollectionStore } from "@/store/useCollectionStore";
import { cn, formatPrice, formatNumber } from "@/lib/utils";
import { MARKETPLACE_ITEMS } from "@/data/items";

const NAV_ITEMS = [
  { label: "Marketplace", href: "/marketplace", icon: ShoppingBag, description: "Browse & buy" },
  { label: "Community", href: "/feed", icon: Users, description: "Explore posts" },
  { label: "My Collection", href: "/collection", icon: Package, description: "Your items" },
];

export function Sidebar() {
  const location = useLocation();
  const { sidebarCollapsed, setSidebarCollapsed } = useUIStore();
  const { owned, wishlist, getTotalValue } = useCollectionStore();
  const recentlyViewed = useUIStore((s) => s.recentlyViewed);

  const recentItems = recentlyViewed
    .slice(0, 3)
    .map((id) => MARKETPLACE_ITEMS.find((i) => i.id === id))
    .filter(Boolean);

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      transition={{ type: "spring", damping: 30, stiffness: 300 }}
      className="hidden lg:flex flex-col h-full border-r border-zinc-200 dark:border-zinc-800 bg-[hsl(var(--surface))] overflow-hidden flex-shrink-0"
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-zinc-200 dark:border-zinc-800">
        <Link to="/marketplace" className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
            <Gem className="h-4.5 w-4.5 text-white" />
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="min-w-0"
              >
                <p className="font-display font-bold text-sm text-zinc-900 dark:text-zinc-100 leading-tight truncate">
                  Collector&apos;s Hub
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 truncate">Premium collectibles</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1">
        {NAV_ITEMS.map(({ label, href, icon: Icon, description }) => {
          const active = location.pathname.startsWith(href);
          return (
            <Link
              key={href}
              to={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 group relative",
                active
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60 hover:text-zinc-900 dark:hover:text-zinc-100"
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/4 bottom-1/4 w-0.5 rounded-full bg-brand-500 dark:bg-brand-400"
                />
              )}
              <Icon className="h-4.5 w-4.5 flex-shrink-0" />
              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="min-w-0 flex-1"
                  >
                    <p className="text-sm font-medium truncate">{label}</p>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 truncate">{description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
          );
        })}

        {/* Collection quick stats */}
        <AnimatePresence>
          {!sidebarCollapsed && (owned.length > 0 || wishlist.length > 0) && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800"
            >
              <p className="px-3 text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
                Collection
              </p>
              <div className="space-y-1.5 px-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookMarked className="h-3.5 w-3.5 text-zinc-400" />
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">Owned</span>
                  </div>
                  <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{owned.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="h-3.5 w-3.5 text-zinc-400" />
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">Wishlist</span>
                  </div>
                  <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{wishlist.length}</span>
                </div>
                {owned.length > 0 && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">Est. Value</span>
                    </div>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
                      {formatPrice(getTotalValue("owned"))}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recently viewed */}
        <AnimatePresence>
          {!sidebarCollapsed && recentItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800"
            >
              <p className="px-3 text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
                Recent Views
              </p>
              <div className="space-y-1">
                {recentItems.map((item) => item && (
                  <Link
                    key={item.id}
                    to={`/marketplace/${item.id}`}
                    className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60 transition-colors group"
                  >
                    <Clock className="h-3 w-3 text-zinc-400 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 truncate transition-colors">
                        {item.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Collapse toggle */}
      <div className="p-3 border-t border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="flex items-center justify-center w-full rounded-xl p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60 transition-all"
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <motion.div animate={{ rotate: sidebarCollapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronLeft className="h-4 w-4" />
          </motion.div>
        </button>
      </div>
    </motion.aside>
  );
}
