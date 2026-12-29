import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type State = { photos: Record<string, string>; setPhoto: (userId: string, uri: string) => void };

export const useProfileStore = create<State>()(
  persist(
    (set) => ({ photos: {}, setPhoto: (id, uri) => set((s) => ({ photos: { ...s.photos, [id]: uri } })) }),
    { name: 'tutorhub:profile:v1', storage: createJSONStorage(() => AsyncStorage) },
  ),
);