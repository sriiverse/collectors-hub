import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/lib/constants';

interface FeedState {
  liked:       string[];
  saved:       string[];
  toggleLike:  (id: string) => void;
  toggleSave:  (id: string) => void;
  isLiked:     (id: string) => boolean;
  isSaved:     (id: string) => boolean;
}

export const useFeedStore = create<FeedState>()(
  persist(
    (set, get) => ({
      liked: [],
      saved: [],
      toggleLike: (id) => set((s) => ({ liked: s.liked.includes(id) ? s.liked.filter((i) => i !== id) : [...s.liked, id] })),
      toggleSave: (id) => set((s) => ({ saved: s.saved.includes(id) ? s.saved.filter((i) => i !== id) : [...s.saved, id] })),
      isLiked: (id) => get().liked.includes(id),
      isSaved: (id) => get().saved.includes(id),
    }),
    { name: STORAGE_KEYS.FEED }
  )
);