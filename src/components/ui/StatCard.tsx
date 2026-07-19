import { motion } from "framer-motion";
import { staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: LucideIcon;
  iconColor?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  change,
  changeLabel,
  icon: Icon,
  iconColor = "text-brand-500",
  className,
}: StatCardProps) {
  const isPositive = change !== undefined ? change >= 0 : null;

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[hsl(var(--surface))] p-6",
        "shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{label}</p>
        {Icon && (
          <div className={cn("p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800", iconColor)}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 font-mono tabular-nums">
        {value}
      </p>
      {change !== undefined && (
        <div className="flex items-center gap-1 mt-2">
          {isPositive ? (
            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-red-500" />
          )}
          <span
            className={cn(
              "text-xs font-medium",
              isPositive ? "text-emerald-500" : "text-red-500"
            )}
          >
            {isPositive ? "+" : ""}{change?.toFixed(1)}%
          </span>
          {changeLabel && (
            <span className="text-xs text-zinc-400 dark:text-zinc-500">{changeLabel}</span>
          )}
        </div>
      )}
    </motion.div>
  );
}
