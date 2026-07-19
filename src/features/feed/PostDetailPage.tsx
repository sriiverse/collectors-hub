import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Heart, Bookmark, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PostCard } from "./components/PostCard";
import { PostSkeleton } from "@/components/ui/Skeleton";
import { fetchPostById } from "@/services/api";
import { useFeedStore } from "@/store/useFeedStore";
import { Avatar } from "@/components/ui/Avatar";
import { formatDate } from "@/lib/utils";

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: post, isLoading } = useQuery({
    queryKey: ["post", id],
    queryFn: () => fetchPostById(id!),
    enabled: !!id,
  });

  if (isLoading) return <div className="max-w-2xl mx-auto px-4 py-8"><PostSkeleton /></div>;
  if (!post) return <div className="flex items-center justify-center h-full py-20 text-zinc-500">Post not found</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="gap-2">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Feed
      </Button>

      <PostCard post={post} />

      {/* Comments section */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[hsl(var(--surface))] p-6">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
          {post.commentCount} Comments
        </h3>
        <div className="space-y-4">
          {post.comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <Avatar src={comment.author.avatar} alt={comment.author.name} size="sm" />
              <div className="flex-1 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl px-3 py-2.5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{comment.author.name}</span>
                  <span className="text-[10px] text-zinc-400">{formatDate(comment.postedAt)}</span>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{comment.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
