import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/lib/constants';
import type { CollectionItem, CollectionTab } from '@/types';

interface CollectionState {
  owned:    CollectionItem[];
  wishlist: CollectionItem[];
  selling:  CollectionItem[];
  addItem:         (item: CollectionItem, tab: CollectionTab) => void;
  removeItem:      (id: string, tab: CollectionTab) => void;
  moveItem:        (id: string, from: CollectionTab, to: CollectionTab) => void;
  isInCollection:  (id: string, tab: CollectionTab) => boolean;
  getTotalValue:   (tab: CollectionTab) => number;
  clearCollection: (tab: CollectionTab) => void;
}

export const useCollectionStore = create<CollectionState>()(
  persist(
    (set, get) => ({
      owned:   [],
      wishlist:[],
      selling: [],

      addItem: (item, tab) => set((s) => {
        if (s[tab].some((i) => i.id === item.id)) return s;
        return { [tab]: [...s[tab], item] };
      }),

      removeItem: (id, tab) => set((s) => ({ [tab]: s[tab].filter((i) => i.id !== id) })),

      moveItem: (id, from, to) => set((s) => {
        const item = s[from].find((i) => i.id === id);
        if (!item) return s;
        if (s[to].some((i) => i.id === id)) return { [from]: s[from].filter((i) => i.id !== id) };
        return { [from]: s[from].filter((i) => i.id !== id), [to]: [...s[to], item] };
      }),

      isInCollection: (id, tab) => get()[tab].some((i) => i.id === id),

      getTotalValue: (tab) => get()[tab].reduce((sum, i) => sum + i.estimatedValue, 0),

      clearCollection: (tab) => set({ [tab]: [] }),
    }),
    { name: STORAGE_KEYS.COLLECTION }
  )
);