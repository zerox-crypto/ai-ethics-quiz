import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    scenario: "Je demande à l'IA de m'expliquer un chapitre",
    choices: {
      a: 'autorisé',
      b: 'à vérifier',
      c: 'interdit / risqué'
    },
    correctAnswer: 'a',
    explanation: "C'est autorisé ! L'IA est un outil d'aide à la compréhension, comme un tuteur personnel. Tu restes actif dans ton apprentissage.",
    illustration: '📚'
  },
  {
    id: 2,
    scenario: "Je colle un devoir généré par IA dans mon mémoire",
    choices: {
      a: 'autorisé',
      b: 'à vérifier',
      c: 'interdit / risqué'
    },
    correctAnswer: 'c',
    explanation: "C'est interdit et risqué ! C'est du plagiat. Tu dois produire ton propre travail. L'IA peut aider, mais pas remplacer ta réflexion.",
    illustration: '📄'
  },
  {
    id: 3,
    scenario: "Je fais créer 20 questions d'entraînement",
    choices: {
      a: 'autorisé',
      b: 'à vérifier',
      c: 'interdit / risqué'
    },
    correctAnswer: 'a',
    explanation: "C'est autorisé ! Générer des exercices pour s'entraîner est une excellente utilisation de l'IA. Tu restes maître de ton apprentissage.",
    illustration: '✏️'
  },
  {
    id: 4,
    scenario: "Je demande à l'IA de corriger ma grammaire",
    choices: {
      a: 'autorisé',
      b: 'à vérifier',
      c: 'interdit / risqué'
    },
    correctAnswer: 'b',
    explanation: "À vérifier ! Cela dépend du contexte. Dans un cours d'écriture, c'est risqué car tu ne développes pas tes propres compétences. Pour un email professionnel, c'est acceptable.",
    illustration: '📝'
  },
  {
    id: 5,
    scenario: "Je laisse l'IA rédiger mon introduction finale",
    choices: {
      a: 'autorisé',
      b: 'à vérifier',
      c: 'interdit / risqué'
    },
    correctAnswer: 'c',
    explanation: "C'est interdit et risqué ! L'introduction d'un mémoire ou travail final doit refléter TA pensée. C'est une tromperie intellectuelle.",
    illustration: '🎓'
  },
  {
    id: 6,
    scenario: "J'utilise l'IA pendant une épreuve surveillée",
    choices: {
      a: 'autorisé',
      b: 'à vérifier',
      c: 'interdit / risqué'
    },
    correctAnswer: 'c',
    explanation: "C'est strictement interdit ! C'est de la triche et peut entraîner des sanctions graves, voire l'exclusion. Jamais pendant un examen !",
    illustration: '🚫'
  }
];
