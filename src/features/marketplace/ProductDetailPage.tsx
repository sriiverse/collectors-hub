import { useParams, useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  ArrowLeft, Heart, Plus, Check, Share2, Star, MapPin, BadgeCheck,
  Shield, TrendingUp, Eye, Calendar, Tag, Gem, ChevronLeft, ChevronRight
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Skeleton } from "@/components/ui/Skeleton";
import { ProductCard } from "./components/ProductCard";
import { fetchItemById } from "@/services/api";
import { useCollectionStore } from "@/store/useCollectionStore";
import { useUIStore } from "@/store/useUIStore";
import { MARKETPLACE_ITEMS } from "@/data/items";
import { cn, formatPrice, formatDate, getConditionColor, getRarityColor, getPriceChange } from "@/lib/utils";
import { staggerContainer, staggerItem, fadeUp } from "@/lib/motion";
import { toast } from "sonner";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem, removeItem, isInCollection } = useCollectionStore();
  const { addRecentlyViewed } = useUIStore();

  const { data: item, isLoading, isError } = useQuery({
    queryKey: ["item", id],
    queryFn: () => fetchItemById(id!),
    enabled: !!id,
  });

  const inWishlist = item ? isInCollection(item.id, "wishlist") : false;
  const inOwned = item ? isInCollection(item.id, "owned") : false;

  // Related items (same category)
  const relatedItems = item
    ? MARKETPLACE_ITEMS.filter((i) => i.category === item.category && i.id !== item.id).slice(0, 4)
    : [];

  const handleWishlist = () => {
    if (!item) return;
    if (inWishlist) {
      removeItem(item.id, "wishlist");
      toast.success("Removed from wishlist");
    } else {
      addItem(item, "wishlist");
      toast.success("Added to wishlist!", { description: item.title });
    }
  };

  const handleAddToCollection = () => {
    if (!item || inOwned) return;
    addItem(item, "owned");
    toast.success("Added to collection!", { description: item.title });
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <Skeleton className="h-8 w-24" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !item) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-20">
        <p className="text-zinc-500 mb-4">Item not found</p>
        <Button onClick={() => navigate("/marketplace")}>Back to Marketplace</Button>
      </div>
    );
  }

  const priceChange = getPriceChange(item.price, item.estimatedValue);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-10">
      {/* Back button */}
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="gap-2">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back
      </Button>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image gallery */}
        <motion.div {...fadeUp} className="space-y-4">
          {/* Main image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 shadow-floating">
            <img
              src={item.images[selectedImage]}
              alt={`${item.title} - Image ${selectedImage + 1}`}
              className="h-full w-full object-cover"
            />
            {/* Nav arrows */}
            {item.images.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedImage((i) => Math.max(i - 1, 0))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-xl glass text-zinc-700 dark:text-zinc-300 hover:bg-white/50 dark:hover:bg-zinc-900/50 transition-all disabled:opacity-30"
                  disabled={selectedImage === 0}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setSelectedImage((i) => Math.min(i + 1, item.images.length - 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-xl glass text-zinc-700 dark:text-zinc-300 hover:bg-white/50 dark:hover:bg-zinc-900/50 transition-all disabled:opacity-30"
                  disabled={selectedImage === item.images.length - 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
            {/* Rarity bar */}
            <div className={cn("absolute bottom-0 left-0 right-0 h-1", {
              "bg-zinc-400": item.rarity === "Common",
              "bg-green-400": item.rarity === "Uncommon",
              "bg-blue-400": item.rarity === "Rare",
              "bg-purple-500": item.rarity === "Ultra Rare",
              "bg-gradient-gold": item.rarity === "Legendary",
            })} />
          </div>

          {/* Thumbnails */}
          {item.images.length > 1 && (
            <div className="flex gap-2">
              {item.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative h-16 w-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0",
                    selectedImage === i
                      ? "border-brand-500 dark:border-brand-400 shadow-md"
                      : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
                  )}
                >
                  <img src={img} alt={`Thumbnail ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Item info */}
        <motion.div {...fadeUp} className="space-y-6">
          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{item.category}</Badge>
            <Badge className={cn(getConditionColor(item.condition))}>{item.condition}</Badge>
            <Badge variant="secondary" className={cn("font-medium", getRarityColor(item.rarity))}>
              {item.rarity}
            </Badge>
            {item.featured && <Badge variant="premium"><Star className="h-2.5 w-2.5 mr-1" /> Featured</Badge>}
          </div>

          {/* Title */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight mb-1">
              {item.title}
            </h1>
            {item.brand && (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">by {item.brand} ï¿½ {item.year}</p>
            )}
          </div>

          {/* Price */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Asking Price</p>
              <div className="flex items-center gap-1">
                {priceChange.positive ? (
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                ) : null}
                <span className="text-xs font-medium text-emerald-500">
                  {priceChange.positive ? "+" : ""}{priceChange.percent.toFixed(0)}% vs. est. value
                </span>
              </div>
            </div>
            <p className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 font-mono">{formatPrice(item.price)}</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Estimated Value: <span className="font-medium text-emerald-600 dark:text-emerald-400">{formatPrice(item.estimatedValue)}</span>
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="premium"
              size="lg"
              onClick={handleAddToCollection}
              disabled={inOwned}
              className="flex-1"
            >
              {inOwned ? (
                <><Check className="h-4 w-4 mr-2" /> In Collection</>
              ) : (
                <><Plus className="h-4 w-4 mr-2" /> Add to Collection</>
              )}
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              onClick={handleWishlist}
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={cn("h-5 w-5 transition-colors", inWishlist && "fill-red-500 text-red-500")} />
            </Button>
            <Button variant="outline" size="icon-lg" aria-label="Share">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-500" />
              <span>Buyer Protection</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-brand-500" />
              <span>{item.views.toLocaleString()} views</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>Listed {formatDate(item.listedAt)}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Description</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[11px]">
                <Tag className="h-2.5 w-2.5 mr-1" />{tag}
              </Badge>
            ))}
          </div>

          {/* Seller */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[hsl(var(--surface))] p-4">
            <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3">Seller</p>
            <div className="flex items-start gap-3">
              <Avatar src={item.seller.avatar} alt={item.seller.name} size="lg" verified={item.seller.verified} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">{item.seller.name}</p>
                  {item.seller.verified && <BadgeCheck className="h-4 w-4 text-blue-500" />}
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="font-medium">{item.seller.rating}</span>
                    <span>({item.seller.reviewCount} reviews)</span>
                  </div>
                  <span>ï¿½</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{item.seller.location}</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">{item.seller.bio}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Items */}
      {relatedItems.length > 0 && (
        <motion.section variants={staggerContainer} initial="initial" animate="animate">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
            More {item.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedItems.map((related) => (
              <motion.div key={related.id} variants={staggerItem}>
                <ProductCard item={related} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
}
