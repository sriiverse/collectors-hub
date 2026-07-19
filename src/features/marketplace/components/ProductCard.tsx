import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Eye, Star, MapPin, BadgeCheck, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { useCollectionStore } from "@/store/useCollectionStore";
import { useUIStore } from "@/store/useUIStore";
import { cn, formatPrice, formatNumber, getConditionColor, getRarityColor } from "@/lib/utils";
import { toast } from "sonner";
import type { MarketplaceItem, ViewMode } from "@/types";

interface ProductCardProps {
  item: MarketplaceItem;
  viewMode?: ViewMode;
}

export function ProductCard({ item, viewMode = "grid" }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { addItem, removeItem, isInCollection } = useCollectionStore();
  const { addRecentlyViewed } = useUIStore();

  const inWishlist = isInCollection(item.id, "wishlist");
  const inOwned = isInCollection(item.id, "owned");

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeItem(item.id, "wishlist");
      toast.success(`Removed from wishlist`);
    } else {
      addItem(item, "wishlist");
      toast.success(`Added to wishlist!`, { description: item.title });
    }
  };

  const handleAddToCollection = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inOwned) {
      addItem(item, "owned");
      toast.success("Added to collection!", { description: item.title });
    }
  };

  if (viewMode === "list") {
    return (
      <Link
        to={`/marketplace/${item.id}`}
        onClick={() => addRecentlyViewed(item.id)}
        className="group flex items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[hsl(var(--surface))] p-4 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
      >
        {/* Image */}
        <div className="relative h-20 w-20 flex-shrink-0 rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <img
            src={item.images[0]}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 mb-1">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate flex-1">{item.title}</h3>
            <Badge variant="secondary" className="flex-shrink-0 text-[10px]">{item.category}</Badge>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mb-2">{item.description}</p>
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className={cn("px-1.5 py-0.5 rounded-full font-medium text-[10px]", getConditionColor(item.condition))}>{item.condition}</span>
            <span className="flex items-center gap-1"><MapPin className="h-2.5 w-2.5" />{item.seller.location}</span>
            <span className="flex items-center gap-1"><Eye className="h-2.5 w-2.5" />{formatNumber(item.views)}</span>
          </div>
        </div>
        {/* Price & actions */}
        <div className="flex-shrink-0 flex flex-col items-end gap-2">
          <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100 font-mono">{formatPrice(item.price)}</p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-sm" onClick={handleWishlist}>
              <Heart className={cn("h-3.5 w-3.5", inWishlist && "fill-red-500 text-red-500")} />
            </Button>
            {!inOwned && (
              <Button variant="outline" size="sm" onClick={handleAddToCollection}>
                <Plus className="h-3 w-3 mr-1" /> Add
              </Button>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/marketplace/${item.id}`}
      onClick={() => addRecentlyViewed(item.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[hsl(var(--surface))] overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
      aria-label={`${item.title} - ${formatPrice(item.price)}`}
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        {!imageLoaded && <div className="absolute inset-0 shimmer" />}
        <img
          src={item.images[0]}
          alt={item.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={cn(
            "h-full w-full object-cover transition-transform duration-500",
            hovered && "scale-105",
            !imageLoaded && "opacity-0"
          )}
        />

        {/* Overlay actions */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end justify-between p-3"
            >
              <Button
                variant="glass"
                size="sm"
                onClick={handleAddToCollection}
                className="text-white border-white/20 bg-white/10 hover:bg-white/20 text-xs h-8"
              >
                {inOwned ? (
                  <><Check className="h-3 w-3 mr-1" /> In Collection</>
                ) : (
                  <><Plus className="h-3 w-3 mr-1" /> Add to Collection</>
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {item.featured && (
            <Badge variant="premium" className="text-[10px] px-2 py-0.5">
              <Star className="h-2.5 w-2.5 mr-1" /> Featured
            </Badge>
          )}
          <Badge variant="secondary" className={cn("text-[10px] px-2 py-0.5", getConditionColor(item.condition))}>
            {item.condition}
          </Badge>
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg glass transition-all hover:scale-110 active:scale-95"
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <motion.div animate={inWishlist ? { scale: [1, 1.3, 1] } : {}}>
            <Heart className={cn("h-4 w-4 transition-colors", inWishlist ? "fill-red-500 text-red-500" : "text-white/80")} />
          </motion.div>
        </button>

        {/* Rarity indicator */}
        <div className={cn("absolute bottom-0 left-0 right-0 h-0.5", {
          "bg-zinc-400": item.rarity === "Common",
          "bg-green-400": item.rarity === "Uncommon",
          "bg-blue-400": item.rarity === "Rare",
          "bg-purple-500": item.rarity === "Ultra Rare",
          "bg-gradient-gold": item.rarity === "Legendary",
        })} />
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-3 p-4">
        <div>
          <div className="flex items-start gap-2 mb-1">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-tight line-clamp-2 flex-1">
              {item.title}
            </h3>
          </div>
          <Badge variant="outline" className="text-[10px]">{item.category}</Badge>
        </div>

        {/* Seller */}
        <div className="flex items-center gap-2">
          <Avatar src={item.seller.avatar} alt={item.seller.name} size="xs" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 truncate">{item.seller.name}</span>
              {item.seller.verified && <BadgeCheck className="h-3 w-3 text-blue-500 flex-shrink-0" />}
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-2.5 w-2.5 text-zinc-400" />
              <span className="text-[10px] text-zinc-400 dark:text-zinc-500 truncate">{item.seller.location}</span>
            </div>
          </div>
          <div className="flex items-center gap-0.5 flex-shrink-0">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400">{item.seller.rating}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-1 border-t border-zinc-100 dark:border-zinc-800">
          <div>
            <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100 font-mono">{formatPrice(item.price)}</p>
            {item.estimatedValue > item.price && (
              <p className="text-[10px] text-zinc-400 dark:text-zinc-500">
                Est. <span className="text-emerald-500 font-medium">{formatPrice(item.estimatedValue)}</span>
              </p>
            )}
          </div>
          <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
            <Eye className="h-3 w-3" />
            <span className="text-[10px]">{formatNumber(item.views)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
