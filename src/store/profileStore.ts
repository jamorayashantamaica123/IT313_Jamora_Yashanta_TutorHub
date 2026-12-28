
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import {
  createJSONStorage,
  persist,
} from 'zustand/middleware';

type ProfileState = {
  photoUri: string | null;
  hasHydrated: boolean;

  setPhotoUri: (uri: string | null) => void;
  clearProfile: () => void;
  setHasHydrated: (value: boolean) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photoUri: null,
      hasHydrated: false,

      setPhotoUri: (photoUri) => set({ photoUri }),

      clearProfile: () => set({ photoUri: null }),

      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: 'tutorhub-profile-storage',
      storage: createJSONStorage(() => AsyncStorage),

      partialize: (state) => ({
        photoUri: state.photoUri,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
