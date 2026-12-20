import { createFileRoute } from "@tanstack/react-router";
import { QuizInfoLayout, RulesContent } from "@/components/quiz-info";
export const Route=createFileRoute("/pravila")({head:()=>({meta:[{title:"Pravila igre — Enigma"},{name:"description",content:"Upoznaj pet rundi Enigme, ograničeno vreme i način bodovanja."},{property:"og:title",content:"Pravila igre — Enigma"},{property:"og:description",content:"Upoznaj pet rundi Enigme, ograničeno vreme i način bodovanja."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),component:InfoPage});
function InfoPage(){return <QuizInfoLayout title="Pravila igre"><RulesContent/></QuizInfoLayout>;}
