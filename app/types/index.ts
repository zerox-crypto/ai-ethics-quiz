export type AnswerChoice = 'a' | 'b' | 'c';

export interface Question {
  id: number;
  scenario: string;
  choices: {
    a: string;
    b: string;
    c: string;
  };
  correctAnswer: AnswerChoice;
  explanation: string;
  illustration: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  selectedAnswer: AnswerChoice | null;
  score: number;
  timeRemaining: number;
  showResult: boolean;
  canAnswer: boolean;
  isFinished: boolean;
}
