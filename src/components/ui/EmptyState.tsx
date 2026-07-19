import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { Button } from "./Button";
import type { LucideIcon } from "lucide-react";
import { PackageSearch } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon = PackageSearch,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      {...fadeUp}
      className={`flex flex-col items-center justify-center py-20 px-4 text-center ${className ?? ""}`}
    >
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800/60">
        <Icon className="h-10 w-10 text-zinc-400 dark:text-zinc-500" strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{title}</h3>
      {description && (
        <p className="max-w-sm text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-6">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="premium">
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}
