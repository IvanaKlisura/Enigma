import { Crown, Medal, Trophy } from "lucide-react";

import type { LeaderboardEntry } from "@/lib/leaderboard";
import { cn } from "@/lib/utils";

interface LeaderboardCardProps {
  entries: LeaderboardEntry[];
  highlightId?: string;
}

const rankStyles = [
  "bg-accent text-accent-foreground",
  "bg-secondary text-foreground",
  "bg-secondary text-foreground",
  "bg-secondary/60 text-muted-foreground",
  "bg-secondary/60 text-muted-foreground",
];

export function LeaderboardCard({ entries, highlightId = "" }: LeaderboardCardProps) {
  return (
    <section
      id="rang-lista"
      aria-labelledby="leaderboard-title"
      className="overflow-hidden rounded-3xl border border-border/80 bg-card/90 shadow-panel backdrop-blur-xl"
    >
      <div className="flex items-center justify-between border-b border-border/80 px-6 py-5">
        <div>
          <p className="mb-1 text-xs font-semibold tracking-[0.16em] text-primary-foreground/70 uppercase">
            Najbolji rezultati
          </p>
          <h2 id="leaderboard-title" className="font-display text-xl font-bold">
            Top 5 učesnika
          </h2>
        </div>
        <span className="grid size-11 place-items-center rounded-2xl bg-accent/15 text-accent">
          <Trophy className="size-5" aria-hidden="true" />
        </span>
      </div>

      <div className="divide-y divide-border/60 px-3 py-2">
        {entries.length === 0 ? (
          <p className="px-3 py-10 text-center text-sm text-muted-foreground">
            Prvi odigran kviz će otvoriti rang-listu.
          </p>
        ) : (
          entries.map((entry, index) => {
            const isHighlighted = entry.id === highlightId;
            const rank = index + 1;
            return (
              <div
                key={entry.id}
                className={cn(
                  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl px-3 py-3.5",
                  isHighlighted && "bg-primary/20 ring-1 ring-primary/50",
                )}
              >
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-lg text-xs font-bold",
                    rankStyles[index] ?? rankStyles[4],
                  )}
                >
                  {rank === 1 ? <Crown className="size-4" aria-label="1. mesto" /> : rank}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {entry.playerName}
                    {isHighlighted && <span className="ml-2 text-xs text-accent">Ti</span>}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {entry.correctAnswers}/10 tačnih · {entry.durationSeconds} sek
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-bold text-foreground">{entry.score}</p>
                  <p className="text-[10px] tracking-wide text-muted-foreground uppercase">bodova</p>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="flex items-center gap-2 border-t border-border/80 bg-secondary/30 px-6 py-4 text-xs text-muted-foreground">
        <Medal className="size-4 shrink-0 text-primary-foreground/70" aria-hidden="true" />
        Veći broj bodova nosi bolju poziciju. Kod izjednačenja pobeđuje kraće vreme.
      </div>
    </section>
  );
}
