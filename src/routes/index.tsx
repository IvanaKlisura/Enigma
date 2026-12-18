import {
  useMutation,
  useQueryClient,
  useQueryErrorResetBoundary,
  useSuspenseQuery,
} from "@tanstack/react-query";
import {
  createFileRoute,
  useHydrated,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CircleHelp, UserRound } from "lucide-react";
import { useEffect, useState } from "react";

import { MozaikLogo } from "@/components/mozaik-logo";
import { QuizHome } from "@/components/quiz-home";
import { QuizPlay } from "@/components/quiz-play";
import { QuizResults } from "@/components/quiz-results";
import {
  leaderboardQueryOptions,
  type SaveQuizResultInput,
} from "@/lib/leaderboard";
import { saveQuizResult } from "@/lib/leaderboard.functions";
import {
  calculateQuizResult,
  QUESTION_TIME_SECONDS,
  quizQuestions,
  type QuizResult,
} from "@/lib/quiz";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mozaik — kviz znanja i brzine" },
      {
        name: "description",
        content:
          "Odgovori na osam pitanja, sakupi bodove uz bonus za brzinu i zauzmi mesto na zajedničkoj top 5 rang-listi.",
      },
      { property: "og:title", content: "Mozaik — kviz znanja i brzine" },
      {
        property: "og:description",
        content: "Složi znanje, osvoji bodove i uporedi rezultat sa drugim učenicima.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(leaderboardQueryOptions),
  component: Index,
  errorComponent: HomeError,
  notFoundComponent: HomeNotFound,
});

type Screen = "home" | "quiz" | "results";

const emptyAnswers = () => quizQuestions.map(() => -2);
const emptyTimes = () => quizQuestions.map(() => 0);

function Index() {
  const isHydrated = useHydrated();
  const { data: leaderboard } = useSuspenseQuery(leaderboardQueryOptions);
  const queryClient = useQueryClient();
  const saveResult = useServerFn(saveQuizResult);

  const [screen, setScreen] = useState<Screen>("home");
  const [playerName, setPlayerName] = useState("");
  const [nameError, setNameError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_SECONDS);
  const [answers, setAnswers] = useState<number[]>(emptyAnswers);
  const [timeRemaining, setTimeRemaining] = useState<number[]>(emptyTimes);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [lastPayload, setLastPayload] = useState<SaveQuizResultInput | null>(null);
  const [savedEntryId, setSavedEntryId] = useState("");

  const saveMutation = useMutation({
    mutationFn: saveResult,
    onSuccess: (entry) => {
      setSavedEntryId(entry.id);
      void queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
    },
  });

  useEffect(() => {
    if (screen !== "quiz" || isLocked) return;

    if (timeLeft === 0) {
      setSelectedAnswer(-1);
      setIsLocked(true);
      setAnswers((previous) => {
        const next = [...previous];
        next[currentIndex] = -1;
        return next;
      });
      setTimeRemaining((previous) => {
        const next = [...previous];
        next[currentIndex] = 0;
        return next;
      });
      return;
    }

    const timeout = window.setTimeout(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);
    return () => window.clearTimeout(timeout);
  }, [currentIndex, isLocked, screen, timeLeft]);

  const submitResult = (payload: SaveQuizResultInput) => {
    setLastPayload(payload);
    saveMutation.mutate({ data: payload });
  };

  const startQuiz = () => {
    const trimmedName = playerName.trim();
    if (!trimmedName) {
      setNameError("Upiši ime pre početka kviza.");
      return;
    }

    setPlayerName(trimmedName);
    setNameError("");
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsLocked(false);
    setTimeLeft(QUESTION_TIME_SECONDS);
    setAnswers(emptyAnswers());
    setTimeRemaining(emptyTimes());
    setResult(null);
    setSavedEntryId("");
    saveMutation.reset();
    setScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setScreen("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const answerQuestion = (answer: number) => {
    if (isLocked) return;
    setSelectedAnswer(answer);
    setIsLocked(true);
    setAnswers((previous) => {
      const next = [...previous];
      next[currentIndex] = answer;
      return next;
    });
    setTimeRemaining((previous) => {
      const next = [...previous];
      next[currentIndex] = timeLeft;
      return next;
    });
  };

  const nextQuestion = () => {
    if (!isLocked) return;

    if (currentIndex === quizQuestions.length - 1) {
      const finalResult = calculateQuizResult(answers, timeRemaining);
      setResult(finalResult);
      setScreen("results");
      submitResult({ playerName, answers, timeRemaining });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setCurrentIndex((previous) => previous + 1);
    setSelectedAnswer(null);
    setIsLocked(false);
    setTimeLeft(QUESTION_TIME_SECONDS);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen bg-background bg-quiz-grid text-foreground"
      data-hydrated={isHydrated ? "true" : "false"}
    >
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <button type="button" onClick={goHome} aria-label="Mozaik — početna" className="rounded-xl">
            <MozaikLogo />
          </button>

          {screen === "home" ? (
            <nav className="flex items-center gap-1 sm:gap-2" aria-label="Glavna navigacija">
              <button
                type="button"
                onClick={() => scrollTo("pravila")}
                className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <span className="hidden sm:inline">Kako se igra</span>
                <CircleHelp className="size-5 sm:hidden" aria-label="Kako se igra" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("rang-lista")}
                className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Rang-lista
              </button>
              <button
                type="button"
                onClick={() => {
                  document.getElementById("player-name")?.focus();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="ml-1 hidden items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground sm:inline-flex"
              >
                Započni <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </nav>
          ) : (
            <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3.5 py-2 text-sm text-muted-foreground">
              <UserRound className="size-4 text-accent" aria-hidden="true" />
              <span className="max-w-40 truncate">{playerName}</span>
            </div>
          )}
        </div>
      </header>

      {screen === "home" && (
        <QuizHome
          playerName={playerName}
          nameError={nameError}
          entries={leaderboard}
          onPlayerNameChange={(name) => {
            setPlayerName(name);
            if (nameError) setNameError("");
          }}
          onStart={startQuiz}
        />
      )}

      {screen === "quiz" && (
        <QuizPlay
          currentIndex={currentIndex}
          selectedAnswer={selectedAnswer}
          isLocked={isLocked}
          timeLeft={timeLeft}
          currentScore={calculateQuizResult(answers, timeRemaining).score}
          answers={answers}
          timeRemaining={timeRemaining}
          onAnswer={answerQuestion}
          onNext={nextQuestion}
          onQuit={() => {
            if (window.confirm("Ako izađeš sada, rezultat ove igre neće biti sačuvan. Izaći iz kviza?")) {
              goHome();
            }
          }}
        />
      )}

      {screen === "results" && result && (
        <QuizResults
          result={result}
          answers={answers}
          timeRemaining={timeRemaining}
          entries={leaderboard}
          savedEntryId={savedEntryId}
          isSaving={saveMutation.isPending}
          saveError={saveMutation.isError ? "Rezultat nije sačuvan. Proveri vezu i pokušaj ponovo." : ""}
          onRetrySave={() => {
            if (lastPayload) submitResult(lastPayload);
          }}
          onRestart={startQuiz}
          onHome={goHome}
        />
      )}

      <footer className="border-t border-border/60 bg-background/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>MOZAIK · Kviz znanja i brzine</p>
          <p>Studentski projekat · Upravljanje razvojem informacionih sistema</p>
        </div>
      </footer>
    </div>
  );
}

function HomeError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  const queryErrorResetBoundary = useQueryErrorResetBoundary();

  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-foreground">
      <div className="max-w-md rounded-3xl border border-border bg-card p-8 text-center">
        <h1 className="font-display text-2xl font-bold">Mozaik se nije učitao</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Proveri internet vezu i pokušaj ponovo. Tvoji ranije sačuvani rezultati nisu izbrisani.
        </p>
        <button
          type="button"
          onClick={() => {
            queryErrorResetBoundary.reset();
            void router.invalidate();
            reset();
          }}
          className="mt-6 rounded-2xl bg-primary px-5 py-3 font-semibold text-primary-foreground"
        >
          Pokušaj ponovo
        </button>
      </div>
    </main>
  );
}

function HomeNotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-foreground">
      <p>Stranica nije pronađena.</p>
    </main>
  );
}
