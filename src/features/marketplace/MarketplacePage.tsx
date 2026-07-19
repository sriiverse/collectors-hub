import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { LayoutGrid, List, SlidersHorizontal, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductCard } from "./components/ProductCard";
import { MarketplaceFilters } from "./components/MarketplaceFilters";
import { fetchMarketplaceItems } from "@/services/api";
import { useUIStore } from "@/store/useUIStore";
import { useDebounce } from "@/hooks";
import { staggerContainer, staggerItem, fadeUp } from "@/lib/motion";
import { cn, formatNumber } from "@/lib/utils";
import { CATEGORIES, SORT_OPTIONS, PAGE_SIZE } from "@/lib/constants";
import type { FilterState, Category, Condition, SortOption } from "@/types";

const DEFAULT_FILTERS: FilterState = {
  search: "",
  categories: [],
  conditions: [],
  sort: "newest",
};

export default function MarketplacePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { viewMode, setViewMode } = useUIStore();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    search: searchParams.get("search") ?? "",
  });

  const debouncedSearch = useDebounce(filters.search, 300);

  const activeFilters = useMemo(() => {
    const count =
      (debouncedSearch ? 1 : 0) +
      filters.categories.length +
      filters.conditions.length +
      (filters.priceMin !== undefined ? 1 : 0) +
      (filters.priceMax !== undefined ? 1 : 0);
    return count;
  }, [debouncedSearch, filters]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["marketplace", debouncedSearch, filters.categories, filters.conditions, filters.priceMin, filters.priceMax, filters.sort, page],
    queryFn: () => fetchMarketplaceItems({ ...filters, search: debouncedSearch }, page, PAGE_SIZE),
  });

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filters.categories, filters.conditions, filters.sort]);

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  return (
    <div className="flex h-full">
      {/* Filters sidebar (desktop) */}
      <motion.aside
        animate={{ width: filtersOpen ? 280 : 0, opacity: filtersOpen ? 1 : 0 }}
        transition={{ type: "spring", damping: 30, stiffness: 250 }}
        className="hidden lg:block overflow-hidden flex-shrink-0 border-r border-zinc-200 dark:border-zinc-800"
      >
        <div className="w-[280px] h-full overflow-y-auto p-4">
          <MarketplaceFilters
            filters={filters}
            onChange={setFilters}
            onClose={() => setFiltersOpen(false)}
          />
        </div>
      </motion.aside>

      {/* Mobile filters sheet */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30 }}
            className="absolute left-0 top-0 bottom-0 w-80 bg-[hsl(var(--surface))] border-r border-zinc-200 dark:border-zinc-800 overflow-y-auto p-4"
          >
            <MarketplaceFilters filters={filters} onChange={setFilters} onClose={() => setFiltersOpen(false)} />
          </motion.div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-[hsl(var(--background)/0.8)] backdrop-blur-md border-b border-zinc-200/60 dark:border-zinc-800/60 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  value={filters.search}
                  onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                  placeholder="Search items, brands, categories..."
                  className="w-full h-9 pl-3 pr-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-[hsl(var(--surface))] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 dark:focus:ring-brand-400/30 dark:focus:border-brand-400 transition-all"
                />
                {filters.search && (
                  <button
                    onClick={() => setFilters((f) => ({ ...f, search: "" }))}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Sort */}
            <select
              value={filters.sort}
              onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as SortOption }))}
              className="hidden sm:block h-9 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-[hsl(var(--surface))] text-sm text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-brand-500/30 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            {/* Filters toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFiltersOpen((o) => !o)}
              className="flex-shrink-0 gap-1.5"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilters > 0 && (
                <Badge variant="default" className="ml-0.5 h-5 min-w-5 text-[10px] px-1.5">
                  {activeFilters}
                </Badge>
              )}
            </Button>

            {/* View toggle */}
            <div className="flex items-center gap-0.5 rounded-lg border border-zinc-200 dark:border-zinc-700 p-0.5">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-1.5 rounded-md transition-all",
                  viewMode === "grid" ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900" : "text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                )}
                aria-label="Grid view"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-1.5 rounded-md transition-all",
                  viewMode === "list" ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900" : "text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                )}
                aria-label="List view"
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilters > 0 && (
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {filters.categories.map((cat) => (
                <Badge key={cat} variant="secondary" className="gap-1 cursor-pointer" onClick={() => setFilters((f) => ({ ...f, categories: f.categories.filter((c) => c !== cat) }))}>
                  {cat} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              {filters.conditions.map((cond) => (
                <Badge key={cond} variant="secondary" className="gap-1 cursor-pointer" onClick={() => setFilters((f) => ({ ...f, conditions: f.conditions.filter((c) => c !== cond) }))}>
                  {cond} <X className="h-2.5 w-2.5" />
                </Badge>
              ))}
              <button onClick={clearFilters} className="text-xs text-brand-500 dark:text-brand-400 hover:underline">
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="flex-1 px-4 sm:px-6 py-6">
          {/* Results count */}
          {!isLoading && data && (
            <motion.div {...fadeUp} className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-brand-500" />
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">{formatNumber(data.total)}</span> items
                </span>
              </div>
              {data.totalPages > 1 && (
                <span className="text-xs text-zinc-400">
                  Page {page} of {data.totalPages}
                </span>
              )}
            </motion.div>
          )}

          {/* Loading skeletons */}
          {isLoading && (
            <div className={cn(
              "grid gap-4",
              viewMode === "grid"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
                : "grid-cols-1"
            )}>
              {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
            </div>
          )}

          {/* Error */}
          {isError && (
            <EmptyState
              title="Failed to load items"
              description="Something went wrong while loading marketplace items. Please try again."
              actionLabel="Retry"
              onAction={() => window.location.reload()}
            />
          )}

          {/* Items */}
          {!isLoading && !isError && data && (
            <>
              {data.items.length === 0 ? (
                <EmptyState
                  title="No items found"
                  description="Try adjusting your search or filters to find what you're looking for."
                  actionLabel="Clear filters"
                  onAction={clearFilters}
                />
              ) : (
                <motion.div
                  variants={staggerContainer}
                  initial="initial"
                  animate="animate"
                  className={cn(
                    "grid gap-4",
                    viewMode === "grid"
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
                      : "grid-cols-1"
                  )}
                >
                  {data.items.map((item) => (
                    <motion.div key={item.id} variants={staggerItem}>
                      <ProductCard item={item} viewMode={viewMode} />
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Pagination */}
              {data.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page <= 1}
                  >
                    Previous
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(data.totalPages, 5) }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={cn(
                          "h-8 w-8 rounded-lg text-sm font-medium transition-all",
                          p === page
                            ? "bg-brand-500 text-white dark:bg-brand-400 dark:text-zinc-950"
                            : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        )}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page >= data.totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
