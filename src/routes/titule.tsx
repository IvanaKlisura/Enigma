import { createFileRoute } from "@tanstack/react-router";
import { QuizInfoLayout, TitlesContent } from "@/components/quiz-info";
export const Route=createFileRoute("/titule")({head:()=>({meta:[{title:"Virtuelne titule — Enigma"},{name:"description",content:"Saznaj kako se osvajaju titule Šampion Enigme, Zlatna Enigma i Sveznajuća Enigma."},{property:"og:title",content:"Virtuelne titule — Enigma"},{property:"og:description",content:"Saznaj kako se osvajaju titule Šampion Enigme, Zlatna Enigma i Sveznajuća Enigma."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),component:InfoPage});
function InfoPage(){return <QuizInfoLayout title="Virtuelne titule"><TitlesContent/></QuizInfoLayout>;}
