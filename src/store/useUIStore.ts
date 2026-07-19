import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/lib/constants';
import type { Theme, ViewMode } from '@/types';

interface UIState {
  theme:                Theme;
  sidebarCollapsed:     boolean;
  commandPaletteOpen:   boolean;
  viewMode:             ViewMode;
  recentlyViewed:       string[];
  setTheme:             (t: Theme) => void;
  setSidebarCollapsed:  (v: boolean) => void;
  setCommandPaletteOpen:(v: boolean) => void;
  setViewMode:          (v: ViewMode) => void;
  addRecentlyViewed:    (id: string) => void;
  clearRecentlyViewed:  () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme:              'dark',
      sidebarCollapsed:   false,
      commandPaletteOpen: false,
      viewMode:           'grid',
      recentlyViewed:     [],

      setTheme:             (theme) => set({ theme }),
      setSidebarCollapsed:  (sidebarCollapsed) => set({ sidebarCollapsed }),
      setCommandPaletteOpen:(commandPaletteOpen) => set({ commandPaletteOpen }),
      setViewMode:          (viewMode) => set({ viewMode }),
      addRecentlyViewed:    (id) => set((s) => ({
        recentlyViewed: [id, ...s.recentlyViewed.filter((r) => r !== id)].slice(0, 10),
      })),
      clearRecentlyViewed:  () => set({ recentlyViewed: [] }),
    }),
    { name: STORAGE_KEYS.UI, partialize: (s) => ({ theme: s.theme, sidebarCollapsed: s.sidebarCollapsed, viewMode: s.viewMode, recentlyViewed: s.recentlyViewed }) }
  )
);