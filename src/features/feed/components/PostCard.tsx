import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Bookmark, MessageCircle, MoreHorizontal, BadgeCheck,
  ExternalLink, ChevronLeft, ChevronRight
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useFeedStore } from "@/store/useFeedStore";
import { cn, formatDate, formatNumber } from "@/lib/utils";
import { toast } from "sonner";
import type { FeedPost } from "@/types";

interface PostCardProps {
  post: FeedPost;
}

export function PostCard({ post }: PostCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [showAllCaption, setShowAllCaption] = useState(false);
  const { toggleLike, toggleSave, isLiked, isSaved } = useFeedStore();

  const liked = isLiked(post.id);
  const saved = isSaved(post.id);

  // Optimistic count adjustments
  const displayLikes = liked ? post.likes + 1 : post.likes;
  const displaySaves = saved ? post.saves + 1 : post.saves;

  const handleLike = () => {
    toggleLike(post.id);
    if (!liked) toast("?? Liked!", { duration: 1500 });
  };

  const handleSave = () => {
    toggleSave(post.id);
    if (!saved) toast("?? Saved to your list!", { duration: 2000 });
  };

  const captionWords = post.caption.split(" ");
  const isTruncatable = captionWords.length > 25;
  const displayCaption = showAllCaption || !isTruncatable
    ? post.caption
    : captionWords.slice(0, 25).join(" ") + "...";

  return (
    <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[hsl(var(--surface))] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <Avatar
            src={post.author.avatar}
            alt={post.author.name}
            size="md"
            verified={post.author.verified}
          />
          <div>
            <div className="flex items-center gap-1">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {post.author.name}
              </p>
              {post.author.verified && (
                <BadgeCheck className="h-3.5 w-3.5 text-blue-500" />
              )}
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[10px] py-0">{post.category}</Badge>
              <span className="text-[11px] text-zinc-400 dark:text-zinc-500">{formatDate(post.postedAt)}</span>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="More options">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>

      {/* Images */}
      <div className="relative bg-zinc-100 dark:bg-zinc-900 aspect-square sm:aspect-[4/3]">
        <img
          src={post.images[imageIndex]}
          alt={`Post by ${post.author.name}`}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        {/* Image nav */}
        {post.images.length > 1 && (
          <>
            <button
              onClick={() => setImageIndex((i) => Math.max(i - 1, 0))}
              disabled={imageIndex === 0}
              className="absolute left-3 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-full glass disabled:opacity-30 transition-all"
            >
              <ChevronLeft className="h-4 w-4 text-white" />
            </button>
            <button
              onClick={() => setImageIndex((i) => Math.min(i + 1, post.images.length - 1))}
              disabled={imageIndex === post.images.length - 1}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-full glass disabled:opacity-30 transition-all"
            >
              <ChevronRight className="h-4 w-4 text-white" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {post.images.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === imageIndex ? "w-4 bg-white" : "w-1.5 bg-white/50"
                  )}
                />
              ))}
            </div>
          </>
        )}

        {/* Related item link */}
        {post.relatedItem && (
          <Link
            to={`/marketplace/${post.relatedItem.id}`}
            className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl glass text-xs font-medium text-white hover:bg-white/20 transition-all"
          >
            <ExternalLink className="h-3 w-3" />
            View in Marketplace
          </Link>
        )}
      </div>

      {/* Actions */}
      <div className="p-4 pb-3">
        <div className="flex items-center gap-1 mb-3">
          <button
            onClick={handleLike}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all group"
            aria-label={liked ? "Unlike" : "Like"}
          >
            <motion.div
              animate={liked ? { scale: [1, 1.4, 0.9, 1.1, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Heart
                className={cn(
                  "h-5 w-5 transition-colors",
                  liked ? "fill-red-500 text-red-500" : "text-zinc-500 dark:text-zinc-400 group-hover:text-red-400"
                )}
              />
            </motion.div>
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 tabular-nums">
              {formatNumber(displayLikes)}
            </span>
          </button>

          <Link
            to={`/feed/${post.id}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all group"
          >
            <MessageCircle className="h-5 w-5 text-zinc-500 dark:text-zinc-400 group-hover:text-brand-500 transition-colors" />
            <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 tabular-nums">
              {formatNumber(post.commentCount)}
            </span>
          </Link>

          <div className="ml-auto">
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all group"
              aria-label={saved ? "Unsave" : "Save"}
            >
              <Bookmark
                className={cn(
                  "h-5 w-5 transition-colors",
                  saved ? "fill-brand-500 text-brand-500" : "text-zinc-500 dark:text-zinc-400 group-hover:text-brand-400"
                )}
              />
              <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{formatNumber(displaySaves)}</span>
            </button>
          </div>
        </div>

        {/* Caption */}
        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100 mr-1.5">{post.author.name}</span>
          {displayCaption}
          {isTruncatable && (
            <button
              onClick={() => setShowAllCaption((v) => !v)}
              className="ml-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 text-xs"
            >
              {showAllCaption ? "less" : "more"}
            </button>
          )}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-2">
          {post.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="text-[11px] text-brand-500 dark:text-brand-400 hover:underline cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>

        {/* Comments preview */}
        {post.comments.length > 0 && (
          <div className="mt-3 space-y-1.5">
            {post.comments.slice(0, 2).map((comment) => (
              <div key={comment.id} className="flex gap-2">
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex-shrink-0">
                  {comment.author.name}
                </span>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">{comment.text}</p>
              </div>
            ))}
            {post.commentCount > 2 && (
              <Link to={`/feed/${post.id}`} className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
                View all {post.commentCount} comments
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
