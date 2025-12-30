// API Request/Response Types

// ============= AUTH =============
export interface LoginRequest {
  mobileNumber: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export interface SignupRequest {
  name: string;
  mobileNumber: string;
  email: string;
  password: string;
}

export interface User {
  id: number;
  name: string;
  mobileNumber: string;
  email: string;
  roles: string;
}

// ============= VOCABULARY =============
export type DifficultyLevel = 'EASY' | 'MEDIUM' | 'HARD';

export interface VocabularyWord {
  id: number;
  word: string;
  tamilMeaning: string;
  exampleSentence: string;
  difficulty: DifficultyLevel;
  category: string;
}

export interface WordMeaning {
  word: string;
  tamilMeaning: string;
}

// ============= SENTENCE =============
export type TenseType = 'PRESENT' | 'PAST' | 'FUTURE' | 'PRESENT_CONTINUOUS' | 'PAST_CONTINUOUS';

export interface GenerateSentenceRequest {
  word: string;
  tense: TenseType;
}

export interface GeneratedSentence {
  word: string;
  tense: TenseType;
  sentence: string;
}

// ============= QUIZ =============
export interface QuizQuestion {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
}

export interface QuizStartResponse {
  attemptId: number;
  questions: QuizQuestion[];
}

export interface QuizSubmitRequest {
  attemptId: number;
  answers: Record<number, string>; // questionId -> selectedAnswer
}

export interface QuizResult {
  totalQuestions: number;
  score: number;
  status: 'COMPLETED' | 'IN_PROGRESS';
}

// ============= PROGRESS =============
export interface UserProgress {
  learnedWords: number;
  quizAttempts: number;
  bestScore: number;
}

// ============= DAILY WORD =============
export interface DailyWord {
  word: string;
  tamilMeaning: string;
  exampleSentence: string;
}

// ============= ERROR =============
export interface ApiError {
  message: string;
  status?: number;
}
