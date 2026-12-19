import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { checkWord } from "@/lib/word.functions";
import { fitsLetters } from "@/lib/quiz";
import { controlClass, inputClass, SubmitRound } from "./round-shell";
export function RoundLetters({letters,timeLeft,onDone}:{letters:string[];timeLeft:number;onDone:(word:string,valid:boolean)=>void}) {
 const [word,setWord]=useState(''); const [message,setMessage]=useState(''); const [used,setUsed]=useState<number[]>([]);
 const check=useServerFn(checkWord);
 const mutation=useMutation({mutationFn:check,onSuccess:({valid})=>{if(timeLeft===0)return;if(valid)onDone(word,true);else setMessage('Reč nije pronađena u srpskom rečniku. Pokušaj drugu reč.');},onError:()=>setMessage('Provera reči nije dostupna. Pokušaj ponovo ili preskoči rundu.')});
 useEffect(()=>{if(timeLeft===0)onDone('',false);},[timeLeft,onDone]);
 function submit(){if(!fitsLetters(word,letters)){setMessage('Koristi samo ponuđena slova, svako najviše jednom. Reč mora imati najmanje dva slova.');return;}setMessage('');mutation.mutate({data:{word}});}
 return <><p className="text-sm leading-6 text-muted-foreground">Od 12 slova sastavi jednu srpsku reč. Svako slovo nosi 10 bodova. LJ, NJ i DŽ računaju se kao jedno slovo.</p>
 <div className="my-6 grid grid-cols-6 gap-2 sm:grid-cols-12">{letters.map((letter,i)=><button key={i} type="button" aria-label={`Slovo ${i+1}: ${letter.toUpperCase()}`} disabled={used.includes(i)||mutation.isPending||timeLeft===0} onClick={()=>{setWord(word+letter);setUsed([...used,i]);setMessage('');}} className={`${controlClass} px-0 font-display text-xl uppercase`}>{letter}</button>)}</div>
 <form onSubmit={e=>{e.preventDefault();if(!mutation.isPending&&timeLeft>0)submit();}}><label htmlFor="word" className="mb-2 block text-sm font-semibold">Tvoja reč</label><input id="word" maxLength={24} value={word} disabled={mutation.isPending||timeLeft===0} onChange={e=>{setWord(e.target.value);setUsed([]);setMessage('');}} className={inputClass} autoComplete="off"/><div className="mt-3 flex gap-3"><button type="button" onClick={()=>{setWord('');setUsed([]);setMessage('');}} className={controlClass} disabled={mutation.isPending||timeLeft===0}>Obriši reč</button><button type="button" onClick={()=>onDone('',false)} className={controlClass} disabled={mutation.isPending}>Preskoči rundu</button></div><p role="status" className="mt-4 text-sm text-muted-foreground">{message}</p><SubmitRound onClick={submit} disabled={mutation.isPending||timeLeft===0} label={mutation.isPending?'Proveravam reč…':'Potvrdi reč'}/></form></>;
}
