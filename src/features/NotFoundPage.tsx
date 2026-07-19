import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Gem, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { fadeUp } from "@/lib/motion";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <motion.div {...fadeUp} className="space-y-6">
        <div className="flex justify-center">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-brand shadow-glow">
            <Gem className="h-12 w-12 text-white" />
            <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 dark:bg-zinc-100 border-2 border-white dark:border-zinc-900 text-xs font-bold text-white dark:text-zinc-900">
              404
            </span>
          </div>
        </div>
        <div>
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">Page not found</h1>
          <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-md">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <Button variant="premium" size="lg" asChild>
          <Link to="/marketplace">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Marketplace
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}
