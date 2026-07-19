import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Flame, Search, X } from "lucide-react";
import { PostCard } from "./components/PostCard";
import { PostSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { fetchFeedPosts, fetchTrendingPosts } from "@/services/api";
import { useDebounce } from "@/hooks";
import { CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { staggerContainer, staggerItem } from "@/lib/motion";

export default function FeedPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading } = useQuery({
    queryKey: ["feed", debouncedSearch, category],
    queryFn: () => fetchFeedPosts(category, debouncedSearch, 1, 20),
  });

  const { data: trending } = useQuery({
    queryKey: ["trending"],
    queryFn: fetchTrendingPosts,
    staleTime: 10 * 60 * 1000,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">Community Feed</h1>
        <p className="text-zinc-500 dark:text-zinc-400">Discover what collectors are sharing</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search posts, collectors, tags..."
          className="w-full h-11 pl-10 pr-10 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-[hsl(var(--surface))] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 dark:focus:ring-brand-400/30 dark:focus:border-brand-400 transition-all shadow-card"
        />
        {search && (
          <button onClick={() => setSearch("")} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {["All", ...CATEGORIES.slice(0, 8)].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "flex-shrink-0 px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all",
              category === cat
                ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trending */}
      {trending && trending.length > 0 && !search && category === "All" && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Flame className="h-4 w-4 text-orange-500" />
            <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wide">Trending</h2>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {trending.map((post) => (
              <div
                key={post.id}
                className="flex-shrink-0 w-36 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 cursor-pointer hover:shadow-card-hover transition-all"
              >
                <div className="h-24 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                  <img src={post.images[0]} alt={post.author.name} className="h-full w-full object-cover" />
                </div>
                <div className="p-2">
                  <p className="text-[10px] font-medium text-zinc-700 dark:text-zinc-300 truncate">{post.author.name}</p>
                  <p className="text-[10px] text-zinc-400">{post.likes.toLocaleString()} likes</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Posts */}
      {isLoading && (
        <div className="space-y-6">
          {Array.from({ length: 4 }).map((_, i) => <PostSkeleton key={i} />)}
        </div>
      )}

      {!isLoading && data && (
        <>
          {data.posts.length === 0 ? (
            <EmptyState
              title="No posts found"
              description="Try adjusting your search or category filter."
              actionLabel="Clear filters"
              onAction={() => { setSearch(""); setCategory("All"); }}
            />
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="space-y-6"
            >
              {data.posts.map((post) => (
                <motion.div key={post.id} variants={staggerItem}>
                  <PostCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}
