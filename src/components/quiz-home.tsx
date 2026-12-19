import { ArrowRight, Award, Clock3, Sparkles, Trophy } from "lucide-react";
import { LeaderboardCard } from "./leaderboard-card";
import type { LeaderboardEntry } from "@/lib/leaderboard";
import { roundDescriptions, roundRules } from "@/lib/quiz";
interface QuizHomeProps { playerName: string; nameError: string; entries: LeaderboardEntry[]; onPlayerNameChange: (name:string)=>void; onStart:()=>void; }
export function QuizHome({playerName,nameError,entries,onPlayerNameChange,onStart}:QuizHomeProps) {
 return <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
  <section className="mx-auto max-w-3xl text-center">
   <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 py-2 text-xs font-semibold tracking-widest text-primary-foreground uppercase"><Sparkles className="size-4"/> Pet rundi. Jedan izazov.</p>
   <h1 className="mt-6 font-display text-5xl font-bold tracking-tight sm:text-7xl">Svaki odgovor<br/><span className="text-primary-foreground">otkriva novu Enigmu.</span></h1>
   <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground">Slova, brojevi, znanje i povezivanje pojmova. Pokaži koliko znaš, sakupi bodove i pronađi svoje mesto među najboljim učesnicima.</p>
   <form onSubmit={e=>{e.preventDefault();onStart();}} className="mx-auto mt-8 max-w-xl rounded-3xl border border-primary/40 bg-card p-5 text-left shadow-panel sm:p-6">
    <label htmlFor="player-name" className="text-sm font-semibold">Ime učesnika</label>
    <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
     <input id="player-name" autoComplete="nickname" maxLength={30} value={playerName} onChange={e=>onPlayerNameChange(e.target.value)} placeholder="Upiši svoje ime" aria-invalid={Boolean(nameError)} aria-describedby="name-note" className="min-w-0 rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:ring-3 focus:ring-ring"/>
     <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Započni kviz <ArrowRight className="size-4"/></button>
    </div>
    <p id="name-note" role={nameError?'alert':undefined} className="mt-3 text-xs text-muted-foreground">{nameError || 'Bez naloga i lozinke. Ime i rezultat biće javno vidljivi na zajedničkoj rang-listi.'}</p>
   </form>
   <p className="mt-5 inline-flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-4"/> 5 rundi · 10 pitanja · virtuelne titule</p>
  </section>
  <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
   <section id="pravila" className="scroll-mt-28 rounded-3xl border border-border bg-card/80 p-6 lg:col-span-2">
    <p className="text-xs font-semibold tracking-widest text-accent uppercase">Pre nego što počneš</p>
    <h2 className="mt-2 font-display text-2xl font-bold">Pravila igre</h2>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">Runde igraš redom. Vreme teče samo dok rešavaš zadatak. Posle svake runde vidiš osvojene bodove i sam biraš kada nastavljaš. Nema negativnih bodova.</p>
    <div className="mt-5 space-y-3">{roundDescriptions.map((description,i)=><details key={description} className="rounded-2xl border border-border bg-secondary/30 p-4"><summary className="cursor-pointer text-sm font-semibold"><span className="mr-3 text-accent">0{i+1}</span>{description}</summary><p className="mt-3 text-sm leading-6 text-muted-foreground">{roundRules[i]}</p></details>)}</div>
   </section>
   <div className="space-y-6"><LeaderboardCard entries={entries}/><section id="titule" className="scroll-mt-28 rounded-3xl border border-border bg-card p-6">
    <div className="flex items-center gap-3"><Award className="size-6 text-accent"/><h2 className="font-display text-xl font-bold">Šta možeš da osvojiš?</h2></div>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">Znanje donosi priznanje! Osvoji virtuelne titule — bez novčanih ili materijalnih nagrada.</p>
    <div className="mt-5 space-y-4">{[['Šampion Enigme','Prvo mesto na zajedničkoj rang-listi.'],['Zlatna Enigma','Najmanje 1.800 bodova u jednoj partiji.'],['Sveznajuća Enigma','Svih 10 tačnih odgovora u trećoj rundi.']].map(([title,rule])=><div key={title} className="flex gap-3"><Trophy className="mt-1 size-4 shrink-0 text-accent"/><div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{rule}</p></div></div>)}</div>
   </section></div>
  </div>
 </main>;
}
