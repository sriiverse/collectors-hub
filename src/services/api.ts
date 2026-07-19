import { MARKETPLACE_ITEMS } from '@/data/items';
import { FEED_POSTS } from '@/data/posts';
import { SELLERS } from '@/data/sellers';
import { sortItems } from '@/lib/utils';
import type { FilterState, PaginatedResponse, MarketplaceItem, FeedPost } from '@/types';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

// ── Marketplace
export async function fetchMarketplaceItems(
  filters: FilterState,
  page = 1,
  pageSize = 12
): Promise<PaginatedResponse<MarketplaceItem>> {
  await delay();
  let items = [...MARKETPLACE_ITEMS];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    items = items.filter((i) =>
      i.title.toLowerCase().includes(q) ||
      i.description.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q) ||
      i.tags.some((t) => t.includes(q)) ||
      (i.brand ?? '').toLowerCase().includes(q)
    );
  }
  if (filters.categories.length)  items = items.filter((i) => filters.categories.includes(i.category));
  if (filters.conditions.length)  items = items.filter((i) => filters.conditions.includes(i.condition));
  if (filters.priceMin !== undefined) items = items.filter((i) => i.price >= filters.priceMin!);
  if (filters.priceMax !== undefined) items = items.filter((i) => i.price <= filters.priceMax!);

  items = sortItems(items, filters.sort);

  const total      = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start      = (page - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), total, page, pageSize, totalPages };
}

export async function fetchItemById(id: string): Promise<MarketplaceItem> {
  await delay(300);
  const item = MARKETPLACE_ITEMS.find((i) => i.id === id);
  if (!item) throw new Error(`Item ${id} not found`);
  return item;
}

// ── Feed
export async function fetchFeedPosts(
  category = 'All',
  search = '',
  page = 1,
  pageSize = 20
): Promise<{ posts: FeedPost[]; total: number; totalPages: number }> {
  await delay(350);
  let posts = [...FEED_POSTS];
  if (category !== 'All') posts = posts.filter((p) => p.category === category);
  if (search) {
    const q = search.toLowerCase();
    posts = posts.filter((p) =>
      p.caption.toLowerCase().includes(q) ||
      p.author.name.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
    );
  }
  const total      = posts.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start      = (page - 1) * pageSize;
  return { posts: posts.slice(start, start + pageSize), total, totalPages };
}

export async function fetchPostById(id: string): Promise<FeedPost> {
  await delay(250);
  const post = FEED_POSTS.find((p) => p.id === id);
  if (!post) throw new Error(`Post ${id} not found`);
  return post;
}

export async function fetchTrendingPosts(): Promise<FeedPost[]> {
  await delay(200);
  return [...FEED_POSTS].sort((a, b) => b.likes - a.likes).slice(0, 6);
}

// ── Sellers
export async function fetchSellerById(id: string) {
  await delay(200);
  return SELLERS.find((s) => s.id === id);
}

export async function fetchTopSellers() {
  await delay(300);
  return [...SELLERS].sort((a, b) => b.rating - a.rating).slice(0, 5);
}