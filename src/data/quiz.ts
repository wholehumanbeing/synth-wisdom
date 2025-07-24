import { PhilosophicalDomain } from '../types/philosophy';

export interface QuizQuestion {
  id: string;
  title: string;
  question: string;
  options: QuizOption[];
  domain: PhilosophicalDomain;
  weight: number; // How much this question affects domain scoring
}

export interface QuizOption {
  id: string;
  text: string;
  position: string; // The philosophical position this represents
  domainWeights: Partial<Record<PhilosophicalDomain, number>>;
  explanation: string;
}

export interface QuizResult {
  position: string;
  description: string;
  domain: PhilosophicalDomain;
  confidence: number; // 0-1
}

export const philosophicalQuiz: QuizQuestion[] = [
  {
    id: 'abstract-objects',
    title: 'Abstract Objects',
    question: 'Do abstract objects like numbers and mathematical truths exist independently of human minds?',
    domain: 'Metaphysics',
    weight: 0.8,
    options: [
      {
        id: 'platonist',
        text: 'Abstract objects exist independently of human thought',
        position: 'Platonist',
        domainWeights: { Metaphysics: 0.7, Logic: 0.3 },
        explanation: 'You believe numbers and concepts are discovered, not invented. They exist in a realm beyond physical reality.'
      },
      {
        id: 'nominalist',
        text: 'Abstract objects are just mental constructs or linguistic conventions',
        position: 'Nominalist',
        domainWeights: { Logic: 0.6, Metaphysics: 0.4 },
        explanation: 'You think abstract objects are useful fictions created by human minds for organizing experience.'
      }
    ]
  },
  {
    id: 'aesthetic-beauty',
    title: 'Aesthetic Beauty',
    question: 'Is beauty objective or subjective?',
    domain: 'Aesthetics',
    weight: 0.9,
    options: [
      {
        id: 'aesthetic-objectivist',
        text: 'There are objective facts about beauty independent of personal opinion',
        position: 'Aesthetic Objectivist',
        domainWeights: { Aesthetics: 0.8, Metaphysics: 0.2 },
        explanation: 'You believe beauty has objective properties that exist independent of individual preferences.'
      },
      {
        id: 'aesthetic-subjectivist',
        text: 'Beauty is in the eye of the beholder - purely subjective',
        position: 'Aesthetic Subjectivist',
        domainWeights: { Aesthetics: 0.9, Ethics: 0.1 },
        explanation: 'You think aesthetic judgments reflect personal taste and cultural conditioning, not objective truth.'
      }
    ]
  },
  {
    id: 'free-will',
    title: 'Free Will',
    question: 'Do humans have free will in a deterministic universe?',
    domain: 'Metaphysics',
    weight: 0.9,
    options: [
      {
        id: 'hard-determinist',
        text: 'Determinism is true, so free will is an illusion',
        position: 'Hard Determinist',
        domainWeights: { Metaphysics: 0.7, Logic: 0.3 },
        explanation: 'You believe the universe is causally determined, making genuine choice impossible.'
      },
      {
        id: 'libertarian',
        text: 'We have free will, so determinism must be false at least for human actions',
        position: 'Libertarian',
        domainWeights: { Metaphysics: 0.6, Ethics: 0.4 },
        explanation: 'You think genuine free will requires causal indeterminism in human decision-making.'
      },
      {
        id: 'compatibilist',
        text: 'Free will is compatible with determinism',
        position: 'Compatibilist',
        domainWeights: { Logic: 0.5, Ethics: 0.3, Metaphysics: 0.2 },
        explanation: 'You believe freedom consists in acting according to your own desires, even if those desires are determined.'
      }
    ]
  },
  {
    id: 'moral-realism',
    title: 'Moral Reality',
    question: 'Are there objective moral facts?',
    domain: 'Ethics',
    weight: 1.0,
    options: [
      {
        id: 'moral-realist',
        text: 'There are objective moral truths independent of what people believe',
        position: 'Moral Realist',
        domainWeights: { Ethics: 0.8, Metaphysics: 0.2 },
        explanation: 'You think moral facts exist objectively, like scientific facts, waiting to be discovered.'
      },
      {
        id: 'moral-anti-realist',
        text: 'Morality is cultural convention or personal belief, not objective fact',
        position: 'Moral Anti-Realist',
        domainWeights: { Ethics: 0.7, Politics: 0.3 },
        explanation: 'You believe moral claims express attitudes, emotions, or cultural norms rather than objective truths.'
      }
    ]
  },
  {
    id: 'normative-ethics',
    title: 'Right Action',
    question: 'What makes an action morally right?',
    domain: 'Ethics',
    weight: 0.9,
    options: [
      {
        id: 'deontologist',
        text: 'Following correct ethical principles, regardless of consequences',
        position: 'Deontologist',
        domainWeights: { Ethics: 0.8, Logic: 0.2 },
        explanation: 'You think good intentions and duties matter more than outcomes. Some acts are inherently right or wrong.'
      },
      {
        id: 'consequentialist',
        text: 'Producing the best outcomes or consequences',
        position: 'Consequentialist',
        domainWeights: { Ethics: 0.7, Logic: 0.3 },
        explanation: 'You judge actions solely by their results. The ends can justify the means if they maximize good.'
      },
      {
        id: 'virtue-ethicist',
        text: 'What a virtuous person would do in the situation',
        position: 'Virtue Ethicist',
        domainWeights: { Ethics: 0.9, Aesthetics: 0.1 },
        explanation: 'You focus on character and virtue rather than rules or consequences. Good people naturally do good things.'
      }
    ]
  },
  {
    id: 'political-philosophy',
    title: 'Political Society',
    question: 'What kind of society is most just?',
    domain: 'Politics',
    weight: 0.8,
    options: [
      {
        id: 'communitarian',
        text: 'One that emphasizes community bonds and shared values over individual rights',
        position: 'Communitarian',
        domainWeights: { Politics: 0.8, Ethics: 0.2 },
        explanation: 'You think individual identity comes from community membership. Society should cultivate virtue and solidarity.'
      },
      {
        id: 'egalitarian',
        text: 'One that ensures equal rights and opportunities for all citizens',
        position: 'Egalitarian',
        domainWeights: { Politics: 0.7, Ethics: 0.3 },
        explanation: 'You believe fundamental human equality demands fair distribution of resources and opportunities.'
      },
      {
        id: 'libertarian',
        text: 'One with minimal government interference in individual liberty',
        position: 'Libertarian',
        domainWeights: { Politics: 0.9, Ethics: 0.1 },
        explanation: 'You prioritize individual freedom and voluntary cooperation over collective goals or redistribution.'
      }
    ]
  },
  {
    id: 'mind-body',
    title: 'Mind and Consciousness',
    question: 'What is the relationship between mind and brain?',
    domain: 'Metaphysics',
    weight: 0.8,
    options: [
      {
        id: 'physicalist',
        text: 'The mind is entirely physical - it is the brain',
        position: 'Physicalist',
        domainWeights: { Metaphysics: 0.6, Logic: 0.4 },
        explanation: 'You think consciousness emerges from complex neural activity. Everything mental reduces to physical processes.'
      },
      {
        id: 'anti-physicalist',
        text: 'The mind has non-physical properties or substance',
        position: 'Anti-Physicalist',
        domainWeights: { Metaphysics: 0.8, Ethics: 0.2 },
        explanation: 'You believe consciousness involves something beyond mere physical matter - perhaps a soul or irreducible mental properties.'
      }
    ]
  },
  {
    id: 'knowledge-truth',
    title: 'Nature of Knowledge',
    question: 'What does it mean to "know" something?',
    domain: 'Logic',
    weight: 0.7,
    options: [
      {
        id: 'contextualist',
        text: 'The meaning of "knowledge" changes depending on context and situation',
        position: 'Contextualist',
        domainWeights: { Logic: 0.6, Aesthetics: 0.4 },
        explanation: 'You think knowledge standards vary by context. What counts as "knowing" depends on practical stakes and environment.'
      },
      {
        id: 'invariantist',
        text: 'Knowledge has a fixed meaning independent of context',
        position: 'Invariantist',
        domainWeights: { Logic: 0.8, Metaphysics: 0.2 },
        explanation: 'You believe "knowledge" refers to the same mental state regardless of practical circumstances or cultural context.'
      }
    ]
  }
];

// User's specific quiz results for reference
export const userPhilosophicalProfile = {
  positions: {
    'abstract-objects': 'Platonist',
    'aesthetic-beauty': 'Aesthetic Subjectivist', 
    'external-world': 'External-world Realist',
    'free-will': 'Compatibilist',
    'god': 'Theist',
    'knowledge': 'Contextualist',
    'laws-of-nature': 'Humean',
    'meta-ethics': 'Moral Realist',
    'mind': 'Anti-Physicalist',
    'moral-judgment': 'Cognitivist',
    'newcomb': 'One-Boxer',
    'normative-ethics': 'Deontologist',
    'politics': 'Egalitarian',
    'science': 'Scientific Realist',
    'teletransporter': 'Death',
    'truth': 'Correspondence Truth',
    'zombies': 'Inconceivable'
  },
  domainStrengths: {
    Logic: 0.25,      // Kantian logic, contextualist epistemology
    Ethics: 0.30,     // Strong moral realism + deontology
    Politics: 0.20,   // Egalitarian but not primary focus
    Aesthetics: 0.10, // Subjectivist view
    Metaphysics: 0.35 // Strong on abstract objects, mind-body dualism, theism
  }
} as const;