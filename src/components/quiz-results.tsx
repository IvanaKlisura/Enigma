import { Check, Clock3, Home, LoaderCircle, RotateCcw, Target, Trophy, X } from "lucide-react";

import { LeaderboardCard } from "@/components/leaderboard-card";
import type { LeaderboardEntry } from "@/lib/leaderboard";
import {
  calculateDuration,
  calculateQuestionPoints,
  quizQuestions,
  type QuizResult,
} from "@/lib/quiz";
import { cn } from "@/lib/utils";

interface QuizResultsProps {
  result: QuizResult;
  answers: number[];
  timeRemaining: number[];
  entries: LeaderboardEntry[];
  savedEntryId: string;
  isSaving: boolean;
  saveError: string;
  onRetrySave: () => void;
  onRestart: () => void;
  onHome: () => void;
}

export function QuizResults({
  result,
  answers,
  timeRemaining,
  entries,
  savedEntryId,
  isSaving,
  saveError,
  onRetrySave,
  onRestart,
  onHome,
}: QuizResultsProps) {
  const duration = calculateDuration(timeRemaining);
  const message =
    result.correctAnswers >= 7
      ? "Odlično složen mozaik!"
      : result.correctAnswers >= 4
        ? "Dobar rezultat — imaš prostora za vrh."
        : "Svaka igra gradi novo znanje.";

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
        <div>
          <section className="relative overflow-hidden rounded-3xl border border-primary/40 bg-card p-6 text-center shadow-panel sm:p-10">
            <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-accent text-accent-foreground shadow-glow">
              <Trophy className="size-8" aria-hidden="true" />
            </div>
            <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-accent uppercase">Kviz je završen</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{message}</h1>
            <div className="mt-7">
              <p className="font-display text-7xl font-bold tracking-[-0.05em] text-primary-foreground sm:text-8xl">
                {result.score}
              </p>
              <p className="mt-1 text-sm tracking-[0.15em] text-muted-foreground uppercase">ukupno bodova</p>
            </div>
            <div className="mx-auto mt-8 grid max-w-lg grid-cols-2 gap-3">
              <div className="rounded-2xl border border-border bg-secondary/45 p-4">
                <Target className="mx-auto size-5 text-accent" aria-hidden="true" />
                <p className="mt-2 font-display text-xl font-bold">{result.correctAnswers}/8</p>
                <p className="mt-1 text-xs text-muted-foreground">tačnih odgovora</p>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/45 p-4">
                <Clock3 className="mx-auto size-5 text-accent" aria-hidden="true" />
                <p className="mt-2 font-display text-xl font-bold">{duration} sek</p>
                <p className="mt-1 text-xs text-muted-foreground">ukupno vreme</p>
              </div>
            </div>

            <div className="mt-7 min-h-6" aria-live="polite">
              {isSaving ? (
                <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Čuvamo rezultat na rang-listi…
                </p>
              ) : saveError ? (
                <div className="rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
                  <p className="text-destructive">{saveError}</p>
                  <button type="button" onClick={onRetrySave} className="mt-2 font-semibold text-foreground underline underline-offset-4">
                    Pokušaj ponovo
                  </button>
                </div>
              ) : (
                <p className="inline-flex items-center gap-2 text-sm text-success">
                  <Check className="size-4" aria-hidden="true" /> Rezultat je sačuvan na zajedničkoj rang-listi.
                </p>
              )}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring"
              >
                <RotateCcw className="size-4" aria-hidden="true" /> Igraj ponovo
              </button>
              <button
                type="button"
                onClick={onHome}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-secondary/50 px-5 py-3.5 font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <Home className="size-4" aria-hidden="true" /> Na početnu
              </button>
            </div>
          </section>

          <section className="mt-6 rounded-3xl border border-border bg-card/60 p-5 sm:p-7" aria-labelledby="review-title">
            <h2 id="review-title" className="font-display text-xl font-bold">Pregled odgovora</h2>
            <div className="mt-4 divide-y divide-border/70">
              {quizQuestions.map((question, index) => {
                const isCorrect = answers[index] === question.correctAnswer;
                const points = calculateQuestionPoints(isCorrect, timeRemaining[index] ?? 0);
                return (
                  <div key={question.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3.5">
                    <span
                      className={cn(
                        "grid size-7 place-items-center rounded-lg",
                        isCorrect ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive",
                      )}
                    >
                      {isCorrect ? <Check className="size-4" aria-label="Tačno" /> : <X className="size-4" aria-label="Netačno ili isteklo vreme" />}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{index + 1}. {question.question}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{question.category}</p>
                    </div>
                    <p className={cn("font-display text-sm font-bold", isCorrect ? "text-success" : "text-muted-foreground")}>
                      +{points}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <LeaderboardCard entries={entries} highlightId={savedEntryId} />
          <p className="mt-4 px-3 text-center text-xs leading-5 text-muted-foreground">
            Rang-lista prikazuje pet najboljih rezultata svih igrača. Tvoj rezultat je sačuvan i kada nije u top 5.
          </p>
        </div>
      </div>
    </main>
  );
}
