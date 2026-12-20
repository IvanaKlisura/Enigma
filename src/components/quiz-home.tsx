import { ArrowRight, Award, BookOpen, Clock3, Sparkles, Trophy } from "lucide-react";
import { Link } from "@tanstack/react-router";
interface QuizHomeProps { playerName: string; nameError: string; onPlayerNameChange: (name:string)=>void; onStart:()=>void; }
export function QuizHome({playerName,nameError,onPlayerNameChange,onStart}:QuizHomeProps) {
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
  <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
   {[{to:'/pravila' as const,title:'Pravila',description:'Upoznaj svih pet rundi, vreme i način bodovanja.',icon:BookOpen},{to:'/najbolji' as const,title:'Najbolji',description:'Pogledaj zajedničku listu najboljih pet učesnika.',icon:Trophy},{to:'/titule' as const,title:'Titule',description:'Saznaj koje virtuelne titule možeš da osvojiš.',icon:Award}].map(({to,title,description,icon:Icon})=><Link key={to} to={to} className="group rounded-3xl border border-border bg-card/80 p-6 transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-ring"><Icon className="size-7 text-accent"/><h2 className="mt-5 font-display text-xl font-bold">{title}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground">Otvori <ArrowRight className="size-4"/></span></Link>)}
  </div>
 </main>;
}
