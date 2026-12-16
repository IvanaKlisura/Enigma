import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  calculateDuration,
  calculateQuizResult,
  QUESTION_TIME_SECONDS,
  quizQuestions,
} from "./quiz";

const saveResultSchema = z.object({
  playerName: z.string().trim().min(1).max(30),
  answers: z.array(z.number().int().min(-1).max(3)).length(quizQuestions.length),
  timeRemaining: z
    .array(z.number().int().min(0).max(QUESTION_TIME_SECONDS))
    .length(quizQuestions.length),
});

export const getLeaderboard = createServerFn({ method: "GET" }).handler(async () => {
  const { fetchTopResults } = await import("./leaderboard.server");
  return fetchTopResults();
});

export const saveQuizResult = createServerFn({ method: "POST" })
  .inputValidator((input) => saveResultSchema.parse(input))
  .handler(async ({ data }) => {
    const result = calculateQuizResult(data.answers, data.timeRemaining);
    const { insertQuizResult } = await import("./leaderboard.server");

    return insertQuizResult({
      playerName: data.playerName,
      score: result.score,
      correctAnswers: result.correctAnswers,
      durationSeconds: calculateDuration(data.timeRemaining),
    });
  });
