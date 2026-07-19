import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CATEGORIES, CONDITIONS } from "@/lib/constants";
import { getConditionColor } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { FilterState, Category, Condition } from "@/types";

interface MarketplaceFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClose?: () => void;
}

export function MarketplaceFilters({ filters, onChange, onClose }: MarketplaceFiltersProps) {
  const toggleCategory = (cat: Category) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories: next });
  };

  const toggleCondition = (cond: Condition) => {
    const next = filters.conditions.includes(cond)
      ? filters.conditions.filter((c) => c !== cond)
      : [...filters.conditions, cond];
    onChange({ ...filters, conditions: next });
  };

  const clearAll = () => onChange({ search: "", categories: [], conditions: [], sort: "newest" });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Filters</h3>
        <div className="flex items-center gap-2">
          <button onClick={clearAll} className="text-xs text-brand-500 dark:text-brand-400 hover:underline">
            Clear all
          </button>
          {onClose && (
            <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600 lg:hidden">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div>
        <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
          Category
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-medium border transition-all",
                filters.categories.includes(cat)
                  ? "bg-brand-500 text-white border-brand-500 dark:bg-brand-400 dark:border-brand-400 dark:text-zinc-950"
                  : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-brand-300 hover:text-brand-600 dark:hover:border-brand-600 dark:hover:text-brand-400"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
          Condition
        </p>
        <div className="space-y-2">
          {CONDITIONS.map((cond) => (
            <label key={cond} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                className={cn(
                  "h-4 w-4 rounded border-2 flex items-center justify-center transition-all flex-shrink-0",
                  filters.conditions.includes(cond)
                    ? "border-brand-500 bg-brand-500 dark:border-brand-400 dark:bg-brand-400"
                    : "border-zinc-300 dark:border-zinc-600 group-hover:border-brand-300"
                )}
                onClick={() => toggleCondition(cond)}
              >
                {filters.conditions.includes(cond) && (
                  <svg className="h-2.5 w-2.5 text-white dark:text-zinc-950" viewBox="0 0 10 10" fill="none">
                    <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span className={cn("text-sm px-2 py-0.5 rounded-full", getConditionColor(cond))}>{cond}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
          Price Range
        </p>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400">$</span>
            <input
              type="number"
              placeholder="Min"
              value={filters.priceMin ?? ""}
              onChange={(e) => onChange({ ...filters, priceMin: e.target.value ? Number(e.target.value) : undefined })}
              className="w-full h-9 pl-6 pr-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-[hsl(var(--surface))] text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all"
            />
          </div>
          <span className="text-zinc-400 text-sm">�</span>
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400">$</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.priceMax ?? ""}
              onChange={(e) => onChange({ ...filters, priceMax: e.target.value ? Number(e.target.value) : undefined })}
              className="w-full h-9 pl-6 pr-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-[hsl(var(--surface))] text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
