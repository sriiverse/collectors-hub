import type { Category, Condition, SortOption } from '@/types';

export const CATEGORIES: Category[] = [
  'Trading Cards','Sneakers','Vinyl Records','Watches','Comics',
  'Sports Memorabilia','Art','Coins','Toys','Stamps',
];

export const CONDITIONS: Condition[] = ['Mint','Near Mint','Excellent','Good','Fair','Poor'];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest',     label: 'Newest First' },
  { value: 'oldest',     label: 'Oldest First' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'popular',    label: 'Most Popular' },
  { value: 'name_asc',   label: 'Name A-Z' },
];

export const PAGE_SIZE = 12;

export const STORAGE_KEYS = {
  COLLECTION: 'collectors-hub:collection',
  UI:         'collectors-hub:ui',
  FEED:       'collectors-hub:feed',
} as const;

export const RARITY_LEVELS = ['Common','Uncommon','Rare','Ultra Rare','Legendary'] as const;
export const COLLECTION_TABS = ['owned','wishlist','selling'] as const;