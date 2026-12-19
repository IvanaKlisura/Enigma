import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import type { LeaderboardEntry } from "./leaderboard";

type QuizResultRow = Pick<Database["public"]["Tables"]["quiz_results"]["Row"], "id" | "player_name" | "score" | "correct_answers" | "duration_seconds" | "created_at">;

interface NewQuizResult {
  gameId: string;
  playerName: string;
  score: number;
  correctAnswers: number;
  durationSeconds: number;
}

function createPublicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

function toLeaderboardEntry(row: QuizResultRow): LeaderboardEntry {
  return {
    id: row.id,
    playerName: row.player_name,
    score: row.score,
    correctAnswers: row.correct_answers,
    durationSeconds: row.duration_seconds,
    createdAt: row.created_at,
  };
}

export async function fetchTopResults(): Promise<LeaderboardEntry[]> {
  const { data, error } = await createPublicClient()
    .from("quiz_results")
    .select("id, player_name, score, correct_answers, duration_seconds, created_at")
    .eq("format_version", 2)
    .order("score", { ascending: false })
    .order("duration_seconds", { ascending: true })
    .order("created_at", { ascending: true })
    .order("id", { ascending: true })
    .limit(5);

  if (error) throw new Error("Rang-lista trenutno nije dostupna.");
  return data.map(toLeaderboardEntry);
}

export async function insertQuizResult(result: NewQuizResult): Promise<LeaderboardEntry> {
  const client = createPublicClient();
  const existing = await client.from("quiz_results").select("id, player_name, score, correct_answers, duration_seconds, created_at").eq("game_id", result.gameId).maybeSingle();
  if (existing.data) return toLeaderboardEntry(existing.data);
  const { data, error } = await client
    .from("quiz_results")
    .insert({
      game_id: result.gameId,
      format_version: 2,
      player_name: result.playerName,
      score: result.score,
      correct_answers: result.correctAnswers,
      duration_seconds: result.durationSeconds,
    })
    .select("id, player_name, score, correct_answers, duration_seconds, created_at")
    .single();

  if (error) throw new Error("Rezultat nije sačuvan. Pokušaj ponovo.");
  return toLeaderboardEntry(data);
}
