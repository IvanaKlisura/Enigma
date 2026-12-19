import { useMutation, useQueryClient, useQueryErrorResetBoundary, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useHydrated, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { MozaikLogo } from "@/components/mozaik-logo";
import { QuizHome } from "@/components/quiz-home";
import { QuizPlay } from "@/components/quiz-play";
import { QuizResults } from "@/components/quiz-results";
import { RoundShell } from "@/components/round-shell";
import { RoundLetters } from "@/components/round-letters";
import { RoundNumbers } from "@/components/round-numbers";
import { RoundAssociations } from "@/components/round-associations";
import { RoundMatching } from "@/components/round-matching";
import { leaderboardQueryOptions } from "@/lib/leaderboard";
import { saveQuizResult } from "@/lib/leaderboard.functions";
import { calculateGameResult, calculateQuizResult, createGame, roundDescriptions, type GameSubmission } from "@/lib/quiz";
export const Route = createFileRoute("/")({
 head:()=>({meta:[{title:"Enigma — pet rundi znanja i veštine"},{name:"description",content:"Složi reč, dostigni broj, odgovori na pitanja i poveži pojmove. Pet rundi, virtuelne titule i zajednička top 5 rang-lista."},{property:"og:title",content:"Enigma — pet rundi znanja i veštine"},{property:"og:description",content:"Prihvati izazov Enigme i pronađi svoje mesto među najboljim učesnicima."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),
 loader:({context})=>context.queryClient.ensureQueryData(leaderboardQueryOptions), component:Index,errorComponent:HomeError,notFoundComponent:()=> <p className="p-10">Stranica nije pronađena.</p>,
});
const limits=[60,90,20,90,60];
type Screen='home'|'game'|'review'|'results';
function Index(){
 const hydrated=useHydrated(); const {data:entries}=useSuspenseQuery(leaderboardQueryOptions);const client=useQueryClient();const save=useServerFn(saveQuizResult);
 const [screen,setScreen]=useState<Screen>('home');const [name,setName]=useState('');const [nameError,setNameError]=useState('');
 const [submission,setSubmission]=useState<GameSubmission|null>(null);const [validWord,setValidWord]=useState(false);const [round,setRound]=useState(0);const [timeLeft,setTimeLeft]=useState(60);const [questionIndex,setQuestionIndex]=useState(0);const [locked,setLocked]=useState(false);const [savedId,setSavedId]=useState('');
 const deadline=useRef(0);const completed=useRef(false);
 const mutation=useMutation({mutationFn:save,onSuccess:entry=>{setSavedId(entry.id);void client.invalidateQueries({queryKey:['leaderboard']});}});
 const game=submission?createGame(submission.seed):null;const result=submission?calculateGameResult(submission,validWord):null;
 function beginTimer(seconds:number){deadline.current=Date.now()+seconds*1000;setTimeLeft(seconds);}
 function start(){const playerName=name.trim();if(!playerName){setNameError('Upiši ime pre početka kviza.');return;}setName(playerName);setNameError('');const seed=crypto.getRandomValues(new Uint32Array(1))[0]??1;setSubmission({seed,gameId:crypto.randomUUID(),playerName,word:'',expression:[],answers:Array(10).fill(-1),timeRemaining:Array(10).fill(0),columns:['','','',''],finalGuess:'',pairs:Array(6).fill(-1),roundSeconds:[0,0,0,0,0]});setRound(0);setValidWord(false);setQuestionIndex(0);setLocked(false);setSavedId('');mutation.reset();completed.current=false;beginTimer(60);setScreen('game');window.scrollTo(0,0);}
 function quit(){if(screen==='game'||screen==='review'){if(!window.confirm('Ako izađeš sada, rezultat ove partije neće biti sačuvan. Izaći iz kviza?'))return;}setScreen('home');}
 function remaining(){return Math.max(0,Math.ceil((deadline.current-Date.now())/1000));}
 function answer(index:number){if(!submission||locked)return;const seconds=remaining();const answers=[...submission.answers];const times=[...submission.timeRemaining];answers[questionIndex]=seconds>0?index:-1;times[questionIndex]=seconds;setSubmission({...submission,answers,timeRemaining:times});setLocked(true);setTimeLeft(seconds);}
 useEffect(()=>{if(screen!=='game'||(round===2&&locked))return;function tick(){const seconds=Math.max(0,Math.ceil((deadline.current-Date.now())/1000));setTimeLeft(seconds);}tick();const interval=window.setInterval(tick,200);return()=>window.clearInterval(interval);},[screen,round,questionIndex,locked]);
 useEffect(()=>{if(screen==='game'&&round===2&&timeLeft===0&&!locked)answer(-1);},[screen,round,timeLeft,locked]);
 function finish(patch:Partial<GameSubmission>,wordValid=validWord){if(!submission||completed.current)return;completed.current=true;const seconds=[...submission.roundSeconds];seconds[round]=round===2?submission.timeRemaining.reduce((s,t)=>s+20-t,0):Math.min(limits[round]??60,(limits[round]??60)-remaining());setSubmission({...submission,...patch,roundSeconds:seconds});setValidWord(wordValid);setScreen('review');window.scrollTo(0,0);}
 function nextQuestion(){if(!locked)return;if(questionIndex===9){finish({});return;}setQuestionIndex(questionIndex+1);setLocked(false);beginTimer(20);}
 function nextRound(){if(!submission)return;if(round===4){setScreen('results');mutation.mutate({data:submission});}else {const next=round+1;setRound(next);completed.current=false;setLocked(false);beginTimer(limits[next]??60);setScreen('game');}window.scrollTo(0,0);}
 return <div className="min-h-screen bg-background bg-quiz-grid text-foreground" data-hydrated={hydrated?'true':'false'}>
 <header className="border-b border-border/60 bg-background/80"><div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8"><button type="button" aria-label="Enigma — početna" onClick={quit}><MozaikLogo/></button>{screen==='home'?<nav aria-label="Glavna navigacija" className="flex gap-3 text-xs text-muted-foreground sm:text-sm">{[['pravila','Pravila'],['rang-lista','Najbolji'],['titule','Titule']].map(([id,label])=><button type="button" key={id} onClick={()=>document.getElementById(id??'')?.scrollIntoView({behavior:'smooth'})}>{label}</button>)}</nav>:<span className="max-w-40 truncate rounded-full border border-border bg-secondary px-3 py-2 text-xs">{name}</span>}</div></header>
 {screen==='home'&&<QuizHome playerName={name} nameError={nameError} entries={entries} onPlayerNameChange={n=>{setName(n);setNameError('');}} onStart={start}/>}
 {screen==='game'&&game&&submission&&round!==2&&<RoundShell round={round+1} timeLeft={timeLeft} score={result?.score??0} onQuit={quit}>
 {round===0&&<RoundLetters letters={game.letters} timeLeft={timeLeft} onDone={(word,valid)=>finish({word},valid)}/>}
 {round===1&&<RoundNumbers numbers={game.numbers} target={game.target} timeLeft={timeLeft} onDone={expression=>finish({expression})}/>}
 {round===3&&<RoundAssociations association={game.association} timeLeft={timeLeft} onDone={(columns,finalGuess)=>finish({columns,finalGuess})}/>}
 {round===4&&<RoundMatching matching={game.matching} rightOrder={game.rightOrder} timeLeft={timeLeft} onDone={pairs=>finish({pairs})}/>}
 </RoundShell>}
 {screen==='game'&&round===2&&game&&submission&&<><p className="mx-auto mt-8 max-w-5xl px-5 text-xs font-semibold tracking-widest text-accent uppercase">Runda 3 / 5 · Odgovori na 10 pitanja</p><QuizPlay questions={game.questions} currentIndex={questionIndex} selectedAnswer={locked?(submission.answers[questionIndex]??-1):null} isLocked={locked} timeLeft={timeLeft} currentScore={result?.score??0} answers={submission.answers} timeRemaining={submission.timeRemaining} onAnswer={answer} onNext={nextQuestion} onQuit={quit}/></>}
 {screen==='review'&&result&&game&&submission&&<main className="mx-auto max-w-3xl px-5 py-12"><section className="rounded-3xl border border-primary/40 bg-card p-8 text-center shadow-panel"><p className="text-xs font-semibold tracking-widest text-accent uppercase">Runda {round+1} / 5 je završena</p><h1 className="mt-3 font-display text-3xl font-bold">{roundDescriptions[round]}</h1><p className="mt-6 font-display text-6xl font-bold text-primary-foreground">+{result.scores[round]}</p><p className="mt-2 text-sm text-muted-foreground">Ukupno {result.score} bodova</p><div className="mt-6 text-sm leading-7 text-muted-foreground">{round===0&&<p>{submission.word?`Tvoja reč: ${submission.word}`:'Nema potvrđene reči.'}</p>}{round===1&&<p>Traženi broj: {game.target}. Jedno rešenje: ({game.numbers[5]} + {game.numbers[4]}) × {game.numbers[0]} − {game.numbers[1]}.</p>}{round===2&&<p>Tačnih odgovora: {calculateQuizResult(submission.answers,submission.timeRemaining,game.questions).correctAnswers} / 10</p>}{round===3&&<><p>Kolone: {game.association.columns.map(c=>c.solution).join(' · ')}</p><p>Konačno rešenje: {game.association.solution}</p></>}{round===4&&game.matching.pairs.map(p=><p key={p[0]}>{p[0]} ↔ {p[1]}</p>)}</div><button type="button" onClick={nextRound} className="mt-8 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground">{round===4?'Vidi rezultat':'Nastavi na sledeću rundu'}</button></section></main>}
 {screen==='results'&&result&&submission&&<QuizResults result={result} submission={submission} entries={entries} savedEntryId={savedId} isSaving={mutation.isPending} saveError={mutation.isError?'Rezultat nije sačuvan. Proveri vezu i pokušaj ponovo.':''} onRetrySave={()=>mutation.mutate({data:submission})} onRestart={start} onHome={()=>setScreen('home')}/>}
 <footer className="border-t border-border/60 px-5 py-6 text-center text-xs text-muted-foreground">ENIGMA · Studentski projekat · Upravljanje razvojem informacionih sistema</footer></div>;
}
function HomeError({reset}:ErrorComponentProps){const router=useRouter();const boundary=useQueryErrorResetBoundary();return <main className="grid min-h-screen place-items-center bg-background px-5 text-foreground"><section className="max-w-md rounded-3xl border border-border bg-card p-8 text-center"><h1 className="font-display text-2xl font-bold">Enigma se nije učitala</h1><p className="mt-3 text-sm text-muted-foreground">Proveri internet vezu i pokušaj ponovo. Sačuvani rezultati nisu izbrisani.</p><button type="button" onClick={()=>{boundary.reset();void router.invalidate();reset();}} className="mt-6 rounded-xl bg-primary px-5 py-3">Pokušaj ponovo</button></section></main>;}
