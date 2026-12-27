import { create } from 'zustand';
import { Category } from '@/types/tutoring';

type FilterState = {
    query : string;
    category : Category | 'All';
    setQuery : (query: string) => void;
    setCategory : (category: Category | 'All') => void;
    clear: () => void 

}

export const useFilterStore = create<FilterState>()((set) => ({
    query: '',
    category: 'All',
    setQuery: (query) => set({query}),
    setCategory: (category) => set({category}),
    clear: () => set({query: '', category: 'All'}),

}));