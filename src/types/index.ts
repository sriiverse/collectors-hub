export type Theme = 'light' | 'dark' | 'system';
export type ViewMode = 'grid' | 'list';
export type SortOption = 'newest' | 'oldest' | 'price_asc' | 'price_desc' | 'popular' | 'name_asc';
export type CollectionTab = 'owned' | 'wishlist' | 'selling';
export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Ultra Rare' | 'Legendary';
export type Category =
  | 'Trading Cards' | 'Sneakers' | 'Vinyl Records' | 'Watches' | 'Comics'
  | 'Sports Memorabilia' | 'Art' | 'Coins' | 'Toys' | 'Stamps';
export type Condition = 'Mint' | 'Near Mint' | 'Excellent' | 'Good' | 'Fair' | 'Poor';

export interface Seller {
  id:          string;
  name:        string;
  avatar:      string;
  rating:      number;
  reviewCount: number;
  verified:    boolean;
  location:    string;
  bio:         string;
  memberSince: string;
  totalSales:  number;
}

export interface MarketplaceItem {
  id:             string;
  title:          string;
  description:    string;
  price:          number;
  estimatedValue: number;
  category:       Category;
  condition:      Condition;
  rarity:         Rarity;
  images:         string[];
  seller:         Seller;
  tags:           string[];
  featured:       boolean;
  views:          number;
  listedAt:       string;
  brand?:         string;
  year?:          string;
  gradeCompany?:  string;
  gradeScore?:    string;
}

export type CollectionItem = MarketplaceItem;

export interface Comment {
  id:       string;
  author:   Pick<Seller, 'id' | 'name' | 'avatar' | 'verified'>;
  text:     string;
  postedAt: string;
  likes:    number;
}

export interface FeedPost {
  id:           string;
  author:       Pick<Seller, 'id' | 'name' | 'avatar' | 'verified'>;
  caption:      string;
  images:       string[];
  category:     Category;
  tags:         string[];
  likes:        number;
  saves:        number;
  commentCount: number;
  comments:     Comment[];
  postedAt:     string;
  relatedItem?: { id: string; title: string };
}

export interface FilterState {
  search:     string;
  categories: Category[];
  conditions: Condition[];
  sort:       SortOption;
  priceMin?:  number;
  priceMax?:  number;
}

export interface PaginatedResponse<T> {
  items:      T[];
  total:      number;
  page:       number;
  pageSize:   number;
  totalPages: number;
}