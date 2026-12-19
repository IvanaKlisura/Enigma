import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { calculateGameResult } from "./quiz";

const saveResultSchema = z.object({
  seed: z.number().int().min(0).max(4294967295),
  gameId: z.string().uuid(), playerName: z.string().trim().min(1).max(30),
  word: z.string().max(24), expression: z.array(z.string().regex(/^(n[0-5]|[+*/()\-])$/)).max(40),
  answers: z.array(z.number().int().min(-1).max(3)).length(10),
  timeRemaining: z.array(z.number().int().min(0).max(20)).length(10),
  columns: z.array(z.string().max(60)).length(4), finalGuess: z.string().max(60),
  pairs: z.array(z.number().int().min(-1).max(5)).length(6),
  roundSeconds: z.tuple([z.number().int().min(0).max(60),z.number().int().min(0).max(90),z.number().int().min(0).max(200),z.number().int().min(0).max(90),z.number().int().min(0).max(60)]),
}).refine(d => new Set(d.pairs.filter(i => i >= 0)).size === d.pairs.filter(i => i >= 0).length, "Parovi moraju biti jedinstveni.");
export const getLeaderboard = createServerFn({ method: "GET" }).handler(async () => {
  const { fetchTopResults } = await import("./leaderboard.server");
  return fetchTopResults();
});
export const saveQuizResult = createServerFn({ method: "POST" })
  .inputValidator(input => saveResultSchema.parse(input))
  .handler(async ({ data }) => {
    const { isSerbianWord } = await import("./word.server");
    const result = calculateGameResult(data, await isSerbianWord(data.word));
    const { insertQuizResult } = await import("./leaderboard.server");
    return insertQuizResult({ ...result, gameId: data.gameId, playerName: data.playerName });
  });
