export const QUESTION_TIME_SECONDS = 20;
export const BASE_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 5;

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  answers: readonly [string, string, string, string];
  correctAnswer: number;
}

export interface QuizResult {
  score: number;
  correctAnswers: number;
}

export const quizQuestions = [
  {
    id: 1,
    category: "Geografija",
    question: "Koja reka protiče kroz Novi Sad?",
    answers: ["Sava", "Dunav", "Tisa", "Morava"],
    correctAnswer: 1,
  },
  {
    id: 2,
    category: "Nauka",
    question: "Koji je hemijski znak vode?",
    answers: ["CO₂", "O₂", "H₂O", "NaCl"],
    correctAnswer: 2,
  },
  {
    id: 3,
    category: "Istorija",
    question: "U kom veku je počeo Prvi svetski rat?",
    answers: ["XVIII", "XIX", "XX", "XXI"],
    correctAnswer: 2,
  },
  {
    id: 4,
    category: "Književnost",
    question: "Ko je napisao roman „Na Drini ćuprija“?",
    answers: ["Ivo Andrić", "Miloš Crnjanski", "Danilo Kiš", "Meša Selimović"],
    correctAnswer: 0,
  },
  {
    id: 5,
    category: "Sport",
    question: "Koliko igrača jedne ekipe je na terenu na početku fudbalske utakmice?",
    answers: ["9", "10", "11", "12"],
    correctAnswer: 2,
  },
  {
    id: 6,
    category: "Geografija",
    question: "Koji je najveći kontinent na svetu?",
    answers: ["Afrika", "Azija", "Evropa", "Severna Amerika"],
    correctAnswer: 1,
  },
  {
    id: 7,
    category: "Nauka",
    question: "Koja planeta je poznata kao Crvena planeta?",
    answers: ["Venera", "Jupiter", "Mars", "Saturn"],
    correctAnswer: 2,
  },
  {
    id: 8,
    category: "Muzika",
    question: "Koji instrument najčešće ima 88 tastera?",
    answers: ["Violina", "Klavir", "Gitara", "Harmonika"],
    correctAnswer: 1,
  },
] satisfies readonly QuizQuestion[];

export function calculateQuestionPoints(isCorrect: boolean, remainingSeconds: number): number {
  if (!isCorrect) return 0;

  const safeRemaining = Math.min(
    QUESTION_TIME_SECONDS,
    Math.max(0, Math.floor(remainingSeconds)),
  );
  return BASE_POINTS + safeRemaining * TIME_BONUS_PER_SECOND;
}

export function calculateQuizResult(
  answers: readonly number[],
  timeRemaining: readonly number[],
): QuizResult {
  return quizQuestions.reduce<QuizResult>(
    (result, question, index) => {
      const isCorrect = answers[index] === question.correctAnswer;
      return {
        score: result.score + calculateQuestionPoints(isCorrect, timeRemaining[index] ?? 0),
        correctAnswers: result.correctAnswers + (isCorrect ? 1 : 0),
      };
    },
    { score: 0, correctAnswers: 0 },
  );
}

export function calculateDuration(timeRemaining: readonly number[]): number {
  return timeRemaining.reduce(
    (total, remaining) =>
      total + QUESTION_TIME_SECONDS - Math.min(QUESTION_TIME_SECONDS, Math.max(0, remaining)),
    0,
  );
}
