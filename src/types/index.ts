export interface QuizSettings {
  numQuestions: number;
  category: string;
  difficulty: string;
  type: string;
  mode: GameMode;
}

export type GameMode = 'timeAttack' | 'unlimited';

export interface Question {
  category: string;
  type: 'multiple' | 'boolean';
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  all_answers: string[];
}

export interface UserAnswer {
  questionIndex: number;
  selectedAnswer: string | null;
  isCorrect: boolean;
  timeLeft?: number;
  skipped?: boolean;
}

export interface ApiResponse {
  response_code: number;
  results: Question[];
}