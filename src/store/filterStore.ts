
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import {
  createJSONStorage,
  persist,
} from 'zustand/middleware';

import type { Category } from '../types/tutoring';

type FilterState = {
  searchQuery: string;
  selectedCategory: Category | 'All';
  hasHydrated: boolean;

  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: Category | 'All') => void;
  resetFilters: () => void;
  setHasHydrated: (value: boolean) => void;
};

const initialFilters = {
  searchQuery: '',
  selectedCategory: 'All' as Category | 'All',
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      ...initialFilters,
      hasHydrated: false,

      setSearchQuery: (searchQuery) => set({ searchQuery }),

      setSelectedCategory: (selectedCategory) =>
        set({ selectedCategory }),

      resetFilters: () => set(initialFilters),

      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: 'tutorhub-filter-storage',
      storage: createJSONStorage(() => AsyncStorage),

      partialize: (state) => ({
        searchQuery: state.searchQuery,
        selectedCategory: state.selectedCategory,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
