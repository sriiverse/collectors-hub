import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

// ── Formatting
export function formatPrice(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return n.toString();
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  const hrs  = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 60)  return mins <= 1 ? 'just now' : `${mins}m ago`;
  if (hrs  < 24)  return `${hrs}h ago`;
  if (days < 7)   return `${days}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: d.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined });
}

export function formatRelativeDate(date: string | Date): string { return formatDate(date); }

// ── Condition colours
export function getConditionColor(condition: string): string {
  switch (condition) {
    case 'Mint':       return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400';
    case 'Near Mint':  return 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400';
    case 'Excellent':  return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400';
    case 'Good':       return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400';
    case 'Fair':       return 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400';
    case 'Poor':       return 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400';
    default:           return 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400';
  }
}

// ── Rarity colours (text only)
export function getRarityColor(rarity: string): string {
  switch (rarity) {
    case 'Legendary':  return 'text-amber-600 dark:text-amber-400';
    case 'Ultra Rare': return 'text-purple-600 dark:text-purple-400';
    case 'Rare':       return 'text-blue-600 dark:text-blue-400';
    case 'Uncommon':   return 'text-green-600 dark:text-green-400';
    default:           return 'text-zinc-500 dark:text-zinc-400';
  }
}

// ── Price change calculation
export function getPriceChange(price: number, estimatedValue: number) {
  const diff = estimatedValue - price;
  const percent = (diff / estimatedValue) * 100;
  return { diff, percent, positive: diff > 0 };
}

// ── Slugify
export function slugify(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// ── Truncate
export function truncate(str: string, length: number): string {
  return str.length <= length ? str : str.slice(0, length).trimEnd() + '...';
}

// ── Random int
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ── Group by
export function groupBy<T>(arr: T[], key: (item: T) => string): Record<string, T[]> {
  return arr.reduce((acc, item) => {
    const k = key(item);
    if (!acc[k]) acc[k] = [];
    acc[k].push(item);
    return acc;
  }, {} as Record<string, T[]>);
}

// ── Sort items helper
export function sortItems<T extends { price: number; listedAt: string; views: number; title: string }>(
  items: T[],
  sort: string
): T[] {
  return [...items].sort((a, b) => {
    switch (sort) {
      case 'price_asc':   return a.price - b.price;
      case 'price_desc':  return b.price - a.price;
      case 'newest':      return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
      case 'oldest':      return new Date(a.listedAt).getTime() - new Date(b.listedAt).getTime();
      case 'popular':     return b.views - a.views;
      case 'name_asc':    return a.title.localeCompare(b.title);
      default:            return 0;
    }
  });
}

// ── Debounce fn
export function debounce<T extends (...args: any[]) => any>(fn: T, delay: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }) as T;
}