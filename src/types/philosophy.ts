// Philosopher data model and type definitions

export type PhilosophicalDomain = 'Logic' | 'Ethics' | 'Politics' | 'Aesthetics' | 'Metaphysics';
export type Era = 'Ancient' | 'Medieval' | 'Modern' | 'Contemporary';

export interface Philosopher {
  id: string;
  name: string;
  era: Era;
  domain: PhilosophicalDomain;
  coords: [number, number, number]; // spherical coordinates [radius, phi, theta]
  birth: number;
  death?: number;
  description: string;
  keyIdeas: string[];
}

export interface UserPhilosophyState {
  endorsedPhilosophers: string[];
  domainWeights: Record<PhilosophicalDomain, number>;
  conflictRegions: Array<{
    id: string;
    description: string;
    intensity: number;
    relatedPhilosophers: string[];
  }>;
}

export interface PhilosophyStore {
  userState: UserPhilosophyState;
  selectedPhilosopher: string | null;
  activeLayer: 'personal' | 'historical' | 'resonance';
  filterDomain: PhilosophicalDomain | null;
  actions: {
    endorsePhilosopher: (id: string) => void;
    unselectPhilosopher: (id: string) => void;
    selectPhilosopher: (id: string) => void;
    setActiveLayer: (layer: 'personal' | 'historical' | 'resonance') => void;
    setFilterDomain: (domain: PhilosophicalDomain | null) => void;
    updateDomainWeight: (domain: PhilosophicalDomain, weight: number) => void;
  };
}