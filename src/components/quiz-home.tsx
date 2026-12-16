import { ArrowRight, BrainCircuit, Clock3, Sparkles, Target, Trophy, Zap } from "lucide-react";

import { LeaderboardCard } from "@/components/leaderboard-card";
import type { LeaderboardEntry } from "@/lib/leaderboard";
import { BASE_POINTS, QUESTION_TIME_SECONDS, TIME_BONUS_PER_SECOND } from "@/lib/quiz";

interface QuizHomeProps {
  playerName: string;
  nameError: string;
  entries: LeaderboardEntry[];
  onPlayerNameChange: (name: string) => void;
  onStart: () => void;
}

const categories = ["Geografija", "Nauka", "Istorija", "Sport", "Kultura"];

export function QuizHome({
  playerName,
  nameError,
  entries,
  onPlayerNameChange,
  onStart,
}: QuizHomeProps) {
  return (
    <main>
      <section className="relative mx-auto grid w-full max-w-7xl gap-8 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.75fr)] lg:items-center lg:gap-14 lg:pt-20 lg:pb-24">
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3.5 py-2 text-xs font-semibold tracking-[0.13em] text-primary-foreground uppercase">
            <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
            Kviz opšteg znanja
          </div>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.04] font-bold tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
            Složi znanje.
            <span className="mt-2 block text-primary-foreground">Osvoji mozaik.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Osam pitanja, ograničeno vreme i samo jedan cilj — da se tvoje ime nađe na vrhu
            rang-liste.
          </p>

          <div className="mt-6 flex flex-wrap gap-2" aria-label="Oblasti kviza">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-secondary-foreground"
              >
                {category}
              </span>
            ))}
          </div>

          <form
            className="mt-9 max-w-xl rounded-3xl border border-border bg-card/70 p-3 shadow-panel backdrop-blur-xl"
            onSubmit={(event) => {
              event.preventDefault();
              onStart();
            }}
          >
            <label
              htmlFor="player-name"
              className="block px-3 pt-2 pb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
            >
              Kako ćemo te zvati na rang-listi?
            </label>
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
              <input
                id="player-name"
                value={playerName}
                onChange={(event) => onPlayerNameChange(event.target.value)}
                maxLength={30}
                autoComplete="nickname"
                placeholder="Upiši ime i prezime"
                aria-describedby={nameError ? "player-name-error" : "player-name-note"}
                style={{}}
                className="min-w-0 rounded-2xl border border-input bg-background/60 px-4 py-3.5 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-3 focus:ring-primary/30"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring"
              >
                Započni kviz
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
            {nameError ? (
              <p id="player-name-error" role="alert" className="px-3 pt-2 text-sm text-destructive">
                {nameError}
              </p>
            ) : (
              <p id="player-name-note" className="px-3 pt-2 text-xs text-muted-foreground">
                Ime će biti vidljivo svima na zajedničkoj rang-listi.
              </p>
            )}
          </form>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Target className="size-4 text-accent" aria-hidden="true" /> 8 pitanja
            </span>
            <span className="flex items-center gap-2">
              <Clock3 className="size-4 text-accent" aria-hidden="true" /> {QUESTION_TIME_SECONDS} sekundi po pitanju
            </span>
            <span className="flex items-center gap-2">
              <Zap className="size-4 text-accent" aria-hidden="true" /> Brzina donosi bonus
            </span>
          </div>
        </div>

        <LeaderboardCard entries={entries} />
      </section>

      <section id="pravila" className="border-t border-border/70 bg-secondary/20">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="mb-9 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Kako se igra</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Znanje je važno. Brzina pravi razliku.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-3xl border border-border bg-card/60 p-6">
              <span className="mb-5 grid size-11 place-items-center rounded-2xl bg-primary/20 text-primary-foreground">
                <BrainCircuit className="size-5" aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold text-muted-foreground">01 · ODGOVORI</p>
              <h3 className="mt-2 font-display text-xl font-semibold">Izaberi jedan odgovor</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Svako pitanje ima četiri ponuđena odgovora. Posle izbora odmah vidiš tačno rešenje.
              </p>
            </article>
            <article className="rounded-3xl border border-border bg-card/60 p-6">
              <span className="mb-5 grid size-11 place-items-center rounded-2xl bg-accent/15 text-accent">
                <Zap className="size-5" aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold text-muted-foreground">02 · SAKUPLJAJ BODOVE</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{BASE_POINTS} bodova + bonus</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Tačan odgovor nosi {BASE_POINTS} bodova i još {TIME_BONUS_PER_SECOND} za svaku
                preostalu sekundu. Netačan odgovor ne oduzima bodove.
              </p>
            </article>
            <article className="rounded-3xl border border-border bg-card/60 p-6">
              <span className="mb-5 grid size-11 place-items-center rounded-2xl bg-primary/20 text-primary-foreground">
                <Trophy className="size-5" aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold text-muted-foreground">03 · IZAĐI NA VRH</p>
              <h3 className="mt-2 font-display text-xl font-semibold">Zauzmi mesto u top 5</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Rezultat se čuva odmah posle kviza. Ako je dovoljno visok, tvoje ime ulazi na
                zajedničku rang-listu.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
