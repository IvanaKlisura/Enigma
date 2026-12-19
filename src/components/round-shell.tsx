import type { ReactNode } from "react";
import { Clock3 } from "lucide-react";
import { roundDescriptions } from "@/lib/quiz";
export const controlClass = "rounded-xl border border-border bg-secondary px-4 py-3 text-sm font-semibold transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring disabled:opacity-40";
export const inputClass = "w-full min-w-0 rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:ring-3 focus:ring-ring";
export function RoundShell({round,timeLeft,score,children,onQuit}:{round:number;timeLeft:number;score:number;children:ReactNode;onQuit:()=>void}) {
 return <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8"><div className="mb-6 flex items-center justify-between gap-3"><p className="text-xs font-semibold tracking-widest text-accent uppercase">Runda {round} / 5</p><button type="button" onClick={onQuit} className={controlClass}>Prekini kviz</button></div>
 <div className="mb-6 flex gap-2" aria-label={`Runda ${round} od 5`}>{[1,2,3,4,5].map(i=><span key={i} className={`h-1.5 flex-1 rounded-full ${i<=round?'bg-primary':'bg-secondary'}`}/>)}</div>
 <section className="rounded-3xl border border-border bg-card p-5 shadow-panel sm:p-8"><div className="mb-6 flex items-center justify-between gap-3 border-b border-border pb-5"><p className="text-sm text-muted-foreground">Bodovi <strong className="ml-2 text-foreground">{score}</strong></p><div role="timer" aria-label={`Preostalo vreme: ${timeLeft} sekundi`} className={`flex items-center gap-2 font-display text-xl font-bold ${timeLeft<=10?'text-destructive':'text-accent'}`}><Clock3 className="size-5"/>{Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,'0')}</div></div>
 <h1 className="mb-3 font-display text-2xl font-bold sm:text-3xl">{roundDescriptions[round-1]}</h1>{children}</section></main>;
}
export function SubmitRound({onClick,disabled=false,label="Predaj rundu"}:{onClick:()=>void;disabled?:boolean;label?:string}) {return <button type="button" disabled={disabled} onClick={onClick} className="mt-7 w-full rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring disabled:opacity-40 sm:w-auto">{label}</button>;}
