import { Philosopher } from '../types/philosophy';

// Sample philosophical data organized by domain and era
export const philosophers: Philosopher[] = [
  // Ancient Logic & Metaphysics
  {
    id: 'aristotle',
    name: 'Aristotle',
    era: 'Ancient',
    domain: 'Logic',
    coords: [2.5, Math.PI * 0.2, Math.PI * 0.3],
    birth: -384,
    death: -322,
    description: 'Founder of formal logic and systematic philosophy',
    keyIdeas: ['Syllogistic Logic', 'Categories', 'Substance Theory']
  },
  {
    id: 'plato',
    name: 'Plato',
    era: 'Ancient',
    domain: 'Metaphysics',
    coords: [2.3, Math.PI * 0.7, Math.PI * 0.25],
    birth: -428,
    death: -348,
    description: 'Theory of Forms and idealist philosophy',
    keyIdeas: ['Theory of Forms', 'Allegory of the Cave', 'Philosopher Kings']
  },
  {
    id: 'socrates',
    name: 'Socrates',
    era: 'Ancient',
    domain: 'Ethics',
    coords: [2.1, Math.PI * 0.4, Math.PI * 0.2],
    birth: -470,
    death: -399,
    description: 'Socratic method and ethical inquiry',
    keyIdeas: ['Know Thyself', 'Socratic Method', 'Virtue is Knowledge']
  },

  // Medieval Synthesis
  {
    id: 'aquinas',
    name: 'Thomas Aquinas',
    era: 'Medieval',
    domain: 'Metaphysics',
    coords: [2.6, Math.PI * 0.8, Math.PI * 0.4],
    birth: 1225,
    death: 1274,
    description: 'Synthesis of Aristotelian philosophy and Christian theology',
    keyIdeas: ['Five Ways', 'Natural Law', 'Scholasticism']
  },
  {
    id: 'augustine',
    name: 'Augustine',
    era: 'Medieval',
    domain: 'Ethics',
    coords: [2.4, Math.PI * 0.5, Math.PI * 0.35],
    birth: 354,
    death: 430,
    description: 'Christian philosophy and theory of time',
    keyIdeas: ['Divine Illumination', 'Just War Theory', 'Confessions']
  },

  // Modern Rationalism & Empiricism
  {
    id: 'descartes',
    name: 'René Descartes',
    era: 'Modern',
    domain: 'Metaphysics',
    coords: [2.7, Math.PI * 0.1, Math.PI * 0.5],
    birth: 1596,
    death: 1650,
    description: 'Father of modern philosophy and rationalism',
    keyIdeas: ['Cogito Ergo Sum', 'Mind-Body Dualism', 'Method of Doubt']
  },
  {
    id: 'kant',
    name: 'Immanuel Kant',
    era: 'Modern',
    domain: 'Logic',
    coords: [2.8, Math.PI * 0.3, Math.PI * 0.6],
    birth: 1724,
    death: 1804,
    description: 'Critical philosophy and transcendental idealism',
    keyIdeas: ['Categorical Imperative', 'Transcendental Idealism', 'Synthetic A Priori']
  },
  {
    id: 'hume',
    name: 'David Hume',
    era: 'Modern',
    domain: 'Logic',
    coords: [2.5, Math.PI * 0.6, Math.PI * 0.55],
    birth: 1711,
    death: 1776,
    description: 'Empiricism and skeptical philosophy',
    keyIdeas: ['Problem of Induction', 'Is-Ought Problem', 'Bundle Theory']
  },

  // Political Philosophy
  {
    id: 'hobbes',
    name: 'Thomas Hobbes',
    era: 'Modern',
    domain: 'Politics',
    coords: [2.2, Math.PI * 0.9, Math.PI * 0.4],
    birth: 1588,
    death: 1679,
    description: 'Social contract theory and political absolutism',
    keyIdeas: ['State of Nature', 'Social Contract', 'Leviathan']
  },
  {
    id: 'rawls',
    name: 'John Rawls',
    era: 'Contemporary',
    domain: 'Politics',
    coords: [2.3, Math.PI * 0.85, Math.PI * 0.7],
    birth: 1921,
    death: 2002,
    description: 'Theory of justice and political liberalism',
    keyIdeas: ['Original Position', 'Veil of Ignorance', 'Justice as Fairness']
  },

  // Aesthetics
  {
    id: 'benjamin',
    name: 'Walter Benjamin',
    era: 'Contemporary',
    domain: 'Aesthetics',
    coords: [2.4, Math.PI * 0.15, Math.PI * 0.8],
    birth: 1892,
    death: 1940,
    description: 'Critical theory and philosophy of art',
    keyIdeas: ['Aura', 'Mechanical Reproduction', 'Messianic Time']
  },

  // Contemporary Ethics
  {
    id: 'singer',
    name: 'Peter Singer',
    era: 'Contemporary',
    domain: 'Ethics',
    coords: [2.6, Math.PI * 0.45, Math.PI * 0.75],
    birth: 1946,
    description: 'Utilitarian ethics and animal rights',
    keyIdeas: ['Preference Utilitarianism', 'Animal Liberation', 'Expanding Circle']
  },

  // Contemporary Logic & Mind
  {
    id: 'dennett',
    name: 'Daniel Dennett',
    era: 'Contemporary',
    domain: 'Logic',
    coords: [2.7, Math.PI * 0.25, Math.PI * 0.85],
    birth: 1942,
    description: 'Philosophy of mind and consciousness studies',
    keyIdeas: ['Multiple Drafts Model', 'Intuition Pumps', 'Eliminative Materialism']
  },

  // Contemporary Metaphysics
  {
    id: 'chalmers',
    name: 'David Chalmers',
    era: 'Contemporary',
    domain: 'Metaphysics',
    coords: [2.5, Math.PI * 0.75, Math.PI * 0.9],
    birth: 1966,
    description: 'Philosophy of mind and consciousness',
    keyIdeas: ['Hard Problem of Consciousness', 'Property Dualism', 'Extended Mind']
  },

  // Contemporary Politics
  {
    id: 'butler',
    name: 'Judith Butler',
    era: 'Contemporary',
    domain: 'Politics',
    coords: [2.8, Math.PI * 0.95, Math.PI * 0.65],
    birth: 1956,
    description: 'Gender theory and poststructuralist politics',
    keyIdeas: ['Gender Performativity', 'Judith Butler', 'Precarious Life']
  }
];

// Domain color mapping for visual organization
export const domainColors = {
  Logic: '#00FF00',      // Phosphor Green
  Ethics: '#FF0000',     // Accent Red  
  Politics: '#00FFFF',   // Cyan Grid
  Aesthetics: '#FFAA00', // Amber Glow
  Metaphysics: '#AA00FF' // Purple Deep
} as const;