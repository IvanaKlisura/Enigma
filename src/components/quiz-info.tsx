import { Link } from "@tanstack/react-router";
import { ArrowLeft, Award, Trophy } from "lucide-react";
import type { ReactNode } from "react";
import { MozaikLogo } from "./mozaik-logo";
import { roundDescriptions, roundRules } from "@/lib/quiz";

export function QuizInfoLayout({title,children}:{title:string;children:ReactNode}) {
 return <div className="min-h-screen bg-background bg-quiz-grid text-foreground">
  <header className="border-b border-border/60 bg-background/80"><div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8"><Link to="/" aria-label="Enigma — početna"><MozaikLogo/></Link><Link to="/" className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-3 py-2 text-sm"><ArrowLeft className="size-4"/>Nazad na početnu</Link></div></header>
  <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8"><p className="text-xs font-semibold tracking-widest text-accent uppercase">Enigma · Pet rundi. Jedan izazov.</p><h1 className="mt-3 mb-8 font-display text-4xl font-bold sm:text-5xl">{title}</h1>{children}</main>
 </div>;
}
export function RulesContent(){return (
   <section id="pravila" className="scroll-mt-28 rounded-3xl border border-border bg-card/80 p-6 lg:col-span-2">
    <p className="text-xs font-semibold tracking-widest text-accent uppercase">Pre nego što počneš</p>
    <h2 className="mt-2 font-display text-2xl font-bold">Pravila igre</h2>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">Runde igraš redom. Vreme teče samo dok rešavaš zadatak. Posle svake runde vidiš osvojene bodove i sam biraš kada nastavljaš. Nema negativnih bodova.</p>
    <div className="mt-5 space-y-3">{roundDescriptions.map((description,i)=><details key={description} className="rounded-2xl border border-border bg-secondary/30 p-4"><summary className="cursor-pointer text-sm font-semibold"><span className="mr-3 text-accent">0{i+1}</span>{description}</summary><p className="mt-3 text-sm leading-6 text-muted-foreground">{roundRules[i]}</p></details>)}</div>
   </section>
);}
export function TitlesContent(){return (
<section id="titule" className="scroll-mt-28 rounded-3xl border border-border bg-card p-6">
    <div className="flex items-center gap-3"><Award className="size-6 text-accent"/><h2 className="font-display text-xl font-bold">Šta možeš da osvojiš?</h2></div>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">Znanje donosi priznanje! Osvoji virtuelne titule — bez novčanih ili materijalnih nagrada.</p>
    <div className="mt-5 space-y-4">{[['Šampion Enigme','Prvo mesto na zajedničkoj rang-listi.'],['Zlatna Enigma','Najmanje 1.800 bodova u jednoj partiji.'],['Sveznajuća Enigma','Svih 10 tačnih odgovora u trećoj rundi.']].map(([title,rule])=><div key={title} className="flex gap-3"><Trophy className="mt-1 size-4 shrink-0 text-accent"/><div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{rule}</p></div></div>)}</div>
   </section>);}
