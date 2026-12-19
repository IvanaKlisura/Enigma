import { queryOptions } from "@tanstack/react-query";

import { getLeaderboard } from "./leaderboard.functions";

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  correctAnswers: number;
  durationSeconds: number;
  createdAt: string;
}

export type SaveQuizResultInput = import("./quiz").GameSubmission;

export const leaderboardQueryOptions = queryOptions({
  queryKey: ["leaderboard"],
  queryFn: () => getLeaderboard(),
  staleTime: 10_000,
});
