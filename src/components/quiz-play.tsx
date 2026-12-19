import { ArrowRight, Check, Clock3, Flag, X } from "lucide-react";

import {
  BASE_POINTS,
  calculateQuestionPoints,
  QUESTION_TIME_SECONDS,
  type QuizQuestion,
} from "@/lib/quiz";
import { cn } from "@/lib/utils";

interface QuizPlayProps {
  questions: readonly QuizQuestion[];
  currentIndex: number;
  selectedAnswer: number | null;
  isLocked: boolean;
  timeLeft: number;
  currentScore: number;
  answers: number[];
  timeRemaining: number[];
  onAnswer: (answer: number) => void;
  onNext: () => void;
  onQuit: () => void;
}

const letters = ["A", "B", "C", "D"];

export function QuizPlay({
  questions: quizQuestions,
  currentIndex,
  selectedAnswer,
  isLocked,
  timeLeft,
  currentScore,
  answers,
  timeRemaining,
  onAnswer,
  onNext,
  onQuit,
}: QuizPlayProps) {
  const question = quizQuestions[currentIndex];
  if (!question) return null;

  const isLastQuestion = currentIndex === quizQuestions.length - 1;
  const answeredCorrectly = selectedAnswer === question.correctAnswer;
  const earnedPoints = calculateQuestionPoints(
    answeredCorrectly,
    timeRemaining[currentIndex] ?? 0,
  );

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:py-16">
      <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.15em] text-accent uppercase">
            {question.category}
          </p>
          <h1 className="mt-1 font-display text-xl font-bold sm:text-2xl">
            Pitanje {currentIndex + 1} <span className="text-muted-foreground">/ {quizQuestions.length}</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={onQuit}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-3.5 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Flag className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Prekini kviz</span>
          <span className="sm:hidden">Izađi</span>
        </button>
      </div>

      <div className="mb-6 flex gap-1.5" aria-label={`Napredak: ${currentIndex + 1} od ${quizQuestions.length}`}>
        {quizQuestions.map((item, index) => (
          <span
            key={item.id}
            className={cn(
              "h-1.5 flex-1 rounded-full",
              index < currentIndex
                ? "bg-primary"
                : index === currentIndex
                  ? "bg-accent"
                  : "bg-secondary",
            )}
          />
        ))}
      </div>

      <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-panel">
        <div className="border-b border-border/80 bg-secondary/25 px-5 py-4 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="hidden sm:inline">Trenutni rezultat</span>
              <span className="sm:hidden">Bodovi</span>
              <strong className="font-display text-lg text-foreground">{currentScore}</strong>
            </div>
            <div
              role="timer"
              aria-label={`Preostalo vreme: ${timeLeft} sekundi`}
              className={cn(
                "flex items-center gap-2 font-display text-xl font-bold",
                timeLeft <= 5 ? "text-destructive" : "text-accent",
              )}
            >
              <Clock3 className="size-5" aria-hidden="true" />
              00:{String(timeLeft).padStart(2, "0")}
            </div>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-1000 ease-linear",
                timeLeft <= 5 ? "bg-destructive" : "bg-accent",
              )}
              style={{ width: `${(timeLeft / QUESTION_TIME_SECONDS) * 100}%` }}
            />
          </div>
        </div>

        <div className="p-5 sm:p-8 lg:p-10">
          <h2 className="max-w-3xl font-display text-2xl leading-snug font-bold tracking-tight sm:text-3xl">
            {question.question}
          </h2>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {question.answers.map((answer, index) => {
              const isCorrect = index === question.correctAnswer;
              const isSelected = index === selectedAnswer;
              return (
                <button
                  key={answer}
                  type="button"
                  disabled={isLocked}
                  onClick={() => onAnswer(index)}
                  className={cn(
                    "group flex min-h-18 items-center gap-4 rounded-2xl border border-border bg-secondary/45 p-4 text-left text-sm font-medium text-foreground transition-all",
                    !isLocked && "hover:-translate-y-0.5 hover:border-primary/70 hover:bg-primary/15 focus-visible:ring-3 focus-visible:ring-ring",
                    isLocked && "cursor-default opacity-55",
                    isLocked && isCorrect && "border-success bg-success/15 opacity-100",
                    isLocked && isSelected && !isCorrect && "border-destructive bg-destructive/15 opacity-100",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-xl bg-secondary font-display text-xs font-bold text-muted-foreground transition-colors",
                      !isLocked && "group-hover:bg-primary group-hover:text-primary-foreground",
                      isLocked && isCorrect && "bg-success text-success-foreground",
                      isLocked && isSelected && !isCorrect && "bg-destructive text-destructive-foreground",
                    )}
                  >
                    {isLocked && isCorrect ? (
                      <Check className="size-4" aria-hidden="true" />
                    ) : isLocked && isSelected && !isCorrect ? (
                      <X className="size-4" aria-hidden="true" />
                    ) : (
                      letters[index]
                    )}
                  </span>
                  <span className="min-w-0 leading-6">{answer}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 min-h-20 border-t border-border/70 pt-6">
            {isLocked ? (
              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div aria-live="polite">
                  {selectedAnswer === -1 ? (
                    <>
                      <p className="font-semibold text-destructive">Vreme je isteklo!</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Tačan odgovor: <strong className="text-foreground">{question.answers[question.correctAnswer]}</strong>
                      </p>
                    </>
                  ) : answeredCorrectly ? (
                    <>
                      <p className="font-semibold text-success">Tačno! +{earnedPoints} bodova</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {BASE_POINTS} osnovnih + {earnedPoints - BASE_POINTS} bonusa za brzinu.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-destructive">Ovaj put nije tačno.</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Tačan odgovor: <strong className="text-foreground">{question.answers[question.correctAnswer]}</strong>
                      </p>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onNext}
                  autoFocus
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {isLastQuestion ? "Sledeća runda" : "Sledeće pitanje"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Izaberi jedan odgovor. Posle toga se odgovor ne može promeniti.
              </p>
            )}
          </div>
        </div>
      </section>

      <p className="mt-5 text-center text-xs text-muted-foreground">
        Pitanje {currentIndex + 1}: {answers.filter((answer) => answer !== -2).length} od {quizQuestions.length} odgovoreno
      </p>
    </main>
  );
}
