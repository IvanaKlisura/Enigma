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

export interface SaveQuizResultInput {
  playerName: string;
  answers: number[];
  timeRemaining: number[];
}

export const leaderboardQueryOptions = queryOptions({
  queryKey: ["leaderboard"],
  queryFn: () => getLeaderboard(),
  staleTime: 10_000,
});
