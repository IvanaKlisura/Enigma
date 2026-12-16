import { describe, expect, it } from "vitest";

import {
  calculateDuration,
  calculateQuestionPoints,
  calculateQuizResult,
  quizQuestions,
} from "@/lib/quiz";

describe("Mozaik bodovanje", () => {
  it("tačan odgovor nosi 100 bodova i 5 bodova za svaku preostalu sekundu", () => {
    expect(calculateQuestionPoints(true, 12)).toBe(160);
  });

  it("netačan odgovor i isteklo vreme ne donose bodove", () => {
    expect(calculateQuestionPoints(false, 12)).toBe(0);
    expect(calculateQuestionPoints(false, 0)).toBe(0);
  });

  it("svih osam tačnih odgovora sa punim preostalim vremenom nosi 1600 bodova", () => {
    const answers = quizQuestions.map((question) => question.correctAnswer);
    const timeRemaining = quizQuestions.map(() => 20);

    expect(calculateQuizResult(answers, timeRemaining)).toEqual({
      score: 1600,
      correctAnswers: 8,
    });
  });

  it("ukupno vreme je zbir vremena utrošenog na sva pitanja", () => {
    expect(calculateDuration([20, 15, 0])).toBe(25);
  });
});
