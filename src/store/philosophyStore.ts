import { create } from 'zustand';
import { PhilosophyStore, PhilosophicalDomain } from '../types/philosophy';

export const usePhilosophyStore = create<PhilosophyStore>((set, get) => ({
  userState: {
    endorsedPhilosophers: [],
    domainWeights: {
      Logic: 0.2,
      Ethics: 0.2,
      Politics: 0.2,
      Aesthetics: 0.2,
      Metaphysics: 0.2
    },
    conflictRegions: []
  },
  selectedPhilosopher: null,
  activeLayer: 'historical',
  filterDomain: null,

  actions: {
    endorsePhilosopher: (id: string) => {
      set((state) => {
        const isAlreadyEndorsed = state.userState.endorsedPhilosophers.includes(id);
        if (isAlreadyEndorsed) return state;

        return {
          ...state,
          userState: {
            ...state.userState,
            endorsedPhilosophers: [...state.userState.endorsedPhilosophers, id]
          }
        };
      });
    },

    unselectPhilosopher: (id: string) => {
      set((state) => ({
        ...state,
        userState: {
          ...state.userState,
          endorsedPhilosophers: state.userState.endorsedPhilosophers.filter(
            (philosopherId) => philosopherId !== id
          )
        }
      }));
    },

    selectPhilosopher: (id: string) => {
      set({ selectedPhilosopher: id });
    },

    setActiveLayer: (layer: 'personal' | 'historical' | 'resonance') => {
      set({ activeLayer: layer });
    },

    setFilterDomain: (domain: PhilosophicalDomain | null) => {
      set({ filterDomain: domain });
    },

    updateDomainWeight: (domain: PhilosophicalDomain, weight: number) => {
      set((state) => ({
        ...state,
        userState: {
          ...state.userState,
          domainWeights: {
            ...state.userState.domainWeights,
            [domain]: Math.max(0, Math.min(1, weight))
          }
        }
      }));
    }
  }
}));