import { useEffect, useState } from "react";
import { evaluateExpression, numberPoints } from "@/lib/quiz";
import { controlClass, SubmitRound } from "./round-shell";
export function RoundNumbers({numbers,target,timeLeft,onDone}:{numbers:number[];target:number;timeLeft:number;onDone:(expression:string[])=>void}) {
 const [tokens,setTokens]=useState<string[]>([]);const value=evaluateExpression(tokens,numbers);
 useEffect(()=>{if(timeLeft===0)onDone(tokens);},[timeLeft,onDone,tokens]);
 return <><p className="text-sm leading-6 text-muted-foreground">Koristi ponuđene brojeve najviše jednom. Deljenje mora biti bez ostatka, a međurezultati nenegativni. Tačan rezultat: 100 bodova.</p><div className="my-6 text-center"><p className="text-xs uppercase tracking-widest text-muted-foreground">Traženi broj</p><p className="mt-2 font-display text-6xl font-bold text-accent">{target}</p></div>
 <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">{numbers.map((n,i)=><button type="button" key={i} aria-label={`Broj ${i+1}: ${n}`} disabled={tokens.includes(`n${i}`)||timeLeft===0} onClick={()=>setTokens([...tokens,`n${i}`])} className={`${controlClass} font-display text-2xl`}>{n}</button>)}</div>
 <div className="mt-4 grid grid-cols-6 gap-2">{['+','-','*','/','(',')'].map((op,i)=><button type="button" key={op} aria-label={['Dodaj','Oduzmi','Pomnoži','Podeli','Otvori zagradu','Zatvori zagradu'][i]} onClick={()=>setTokens([...tokens,op])} disabled={tokens.length>=40||timeLeft===0} className={controlClass}>{({'*':'×','/':'÷','-':'−'} as Record<string,string>)[op]??op}</button>)}</div>
 <div className="mt-6 min-h-24 rounded-2xl border border-border bg-background p-5"><p className="break-words font-display text-xl" aria-label="Tvoj izraz">{tokens.map(t=>t.startsWith('n')?numbers[Number(t.slice(1))]:t==='*'?'×':t==='/'?'÷':t).join(' ')||'Sastavi izraz…'}</p><p role="status" className="mt-3 text-sm text-muted-foreground">{value===null?'Izraz još nije potpun ili nije dozvoljen.':`Rezultat: ${value} · ${numberPoints(value,target)} bodova`}</p></div>
 <div className="mt-3 flex gap-3"><button type="button" className={controlClass} onClick={()=>setTokens(tokens.slice(0,-1))}>Obriši poslednje</button><button type="button" className={controlClass} onClick={()=>setTokens([])}>Obriši izraz</button></div><SubmitRound onClick={()=>onDone(tokens)}/></>;
}
