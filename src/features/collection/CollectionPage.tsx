import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Heart, Tag, DollarSign, TrendingUp, BarChart2, Search, ArrowUpRight, Trash2, MoveRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductCard } from "@/features/marketplace/components/ProductCard";
import { useCollectionStore } from "@/store/useCollectionStore";
import { cn, formatPrice, formatNumber } from "@/lib/utils";
import { staggerContainer, staggerItem, fadeUp } from "@/lib/motion";
import { toast } from "sonner";
import type { CollectionTab, CollectionItem } from "@/types";
import { Link } from "react-router-dom";

const TABS: { id: CollectionTab; label: string; icon: typeof Package }[] = [
  { id: "owned", label: "Owned", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "selling", label: "Selling", icon: Tag },
];

export default function CollectionPage() {
  const [activeTab, setActiveTab] = useState<CollectionTab>("owned");
  const [search, setSearch] = useState("");
  const { owned, wishlist, selling, removeItem, moveItem, getTotalValue } = useCollectionStore();

  const collections = { owned, wishlist, selling };
  const currentItems = collections[activeTab];

  const filteredItems = currentItems.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalOwnedValue = getTotalValue("owned");
  const totalWishlistValue = getTotalValue("wishlist");
  const totalItems = owned.length + wishlist.length + selling.length;

  const handleMove = (item: CollectionItem, to: CollectionTab) => {
    moveItem(item.id, activeTab, to);
    toast.success(`Moved to ${to}`);
  };

  const handleRemove = (id: string) => {
    removeItem(id, activeTab);
    toast.success("Removed from collection");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <motion.div {...fadeUp}>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">My Collection</h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          {totalItems === 0
            ? "Your collection is empty. Start by adding items from the marketplace."
            : `${totalItems} items across all collections`}
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard
          label="Owned Items"
          value={owned.length}
          icon={Package}
          iconColor="text-brand-500"
        />
        <StatCard
          label="Total Value"
          value={formatPrice(totalOwnedValue)}
          icon={DollarSign}
          iconColor="text-emerald-500"
          change={totalOwnedValue > 0 ? 12.4 : undefined}
          changeLabel="vs. purchase"
        />
        <StatCard
          label="Wishlist"
          value={wishlist.length}
          icon={Heart}
          iconColor="text-red-500"
        />
        <StatCard
          label="Wishlist Value"
          value={formatPrice(totalWishlistValue)}
          icon={TrendingUp}
          iconColor="text-amber-500"
        />
      </motion.div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-zinc-200 dark:border-zinc-800">
        {TABS.map(({ id, label, icon: Icon }) => {
          const count = collections[id].length;
          return (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setSearch(""); }}
              className={cn(
                "relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all",
                activeTab === id
                  ? "text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
              {count > 0 && (
                <Badge variant={activeTab === id ? "default" : "secondary"} className="text-[10px] px-1.5 min-w-5 h-5">
                  {count}
                </Badge>
              )}
              {activeTab === id && (
                <motion.span
                  layoutId="collection-tab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-900 dark:bg-zinc-100"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Search */}
      {currentItems.length > 0 && (
        <div className="relative max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${activeTab}...`}
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-[hsl(var(--surface))] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all"
          />
        </div>
      )}

      {/* Items */}
      {filteredItems.length === 0 ? (
        <EmptyState
          icon={TABS.find((t) => t.id === activeTab)?.icon}
          title={
            currentItems.length === 0
              ? `No items in ${activeTab}`
              : "No items match your search"
          }
          description={
            currentItems.length === 0
              ? activeTab === "owned"
                ? "Items you add from the marketplace will appear here."
                : activeTab === "wishlist"
                ? "Save items you want to buy by clicking the heart icon."
                : "Mark items from your collection as selling to list them here."
              : undefined
          }
          actionLabel={currentItems.length === 0 ? "Browse Marketplace" : undefined}
          onAction={currentItems.length === 0 ? () => window.location.href = "/marketplace" : undefined}
        />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filteredItems.map((item) => (
            <motion.div key={item.id} variants={staggerItem} className="relative group">
              <ProductCard item={item} />

              {/* Collection actions overlay */}
              <div className="absolute top-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-200 flex flex-wrap gap-1 z-10">
                {activeTab !== "owned" && (
                  <button
                    onClick={() => handleMove(item, "owned")}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900/80 text-white text-[10px] font-medium hover:bg-zinc-900 transition-all backdrop-blur-sm"
                  >
                    <Package className="h-3 w-3" /> Own
                  </button>
                )}
                {activeTab !== "wishlist" && (
                  <button
                    onClick={() => handleMove(item, "wishlist")}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900/80 text-white text-[10px] font-medium hover:bg-zinc-900 transition-all backdrop-blur-sm"
                  >
                    <Heart className="h-3 w-3" /> Wishlist
                  </button>
                )}
                {activeTab !== "selling" && (
                  <button
                    onClick={() => handleMove(item, "selling")}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-900/80 text-white text-[10px] font-medium hover:bg-zinc-900 transition-all backdrop-blur-sm"
                  >
                    <Tag className="h-3 w-3" /> Sell
                  </button>
                )}
                <button
                  onClick={() => handleRemove(item.id)}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg bg-red-500/80 text-white text-[10px] font-medium hover:bg-red-600 transition-all backdrop-blur-sm"
                >
                  <Trash2 className="h-3 w-3" /> Remove
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
