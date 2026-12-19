import { describe, expect, it } from "vitest";

import {
  calculateDuration,
  calculateQuestionPoints,
  calculateQuizResult,
  createGame,
  evaluateExpression,
  numberPoints,
  wordPoints,
  matchesSolution,
  earnedTitles,
  calculateGameResult,
  type GameSubmission,
} from "@/lib/quiz";

describe("Enigma bodovanje", () => {
  it("tačan odgovor nosi 100 bodova i 5 bodova za svaku preostalu sekundu", () => {
    expect(calculateQuestionPoints(true, 12)).toBe(160);
  });

  it("netačan odgovor i isteklo vreme ne donose bodove", () => {
    expect(calculateQuestionPoints(false, 12)).toBe(0);
    expect(calculateQuestionPoints(false, 0)).toBe(0);
  });

  it("svih deset tačnih odgovora sa punim preostalim vremenom nosi 2000 bodova", () => {
    const quizQuestions = createGame(42).questions;
    const answers = quizQuestions.map((question) => question.correctAnswer);
    const timeRemaining = quizQuestions.map(() => 20);

    expect(calculateQuizResult(answers, timeRemaining, quizQuestions)).toEqual({
      score: 2000,
      correctAnswers: 10,
    });
  });

  it("ukupno vreme je zbir vremena utrošenog na sva pitanja", () => {
    expect(calculateDuration([20, 15, 0])).toBe(25);
  });
});


describe("Pet rundi Enigme", () => {
 it("srpska slova i rečnik određuju bodove, bez ponovnog korišćenja slova", () => {
  expect(wordPoints('ljubav',['lj','u','b','a','v'],true)).toBe(50);
  expect(wordPoints('ljubav',['l','j','u','b','a','v'],true)).toBe(0);
  expect(wordPoints('ana',['a','n'],true)).toBe(0);
  expect(wordPoints('ana',['a','n','a'],false)).toBe(0);
 });
 it("brojevi se koriste najviše jednom i deljenje mora biti bez ostatka", () => {
  expect(evaluateExpression(['n0','+','n0'],[5,3])).toBeNull();
  expect(evaluateExpression(['n0','/','n1'],[5,3])).toBeNull();
  expect(evaluateExpression(['n0','-','n1'],[3,5])).toBeNull();
  expect(evaluateExpression(['(','n0','+','n1',')','*','n2'],[5,3,2])).toBe(16);
 });
 it("tačan broj i bliski rezultati nose odgovarajuće bodove", () => {
  expect([100,104,108,111].map(n=>numberPoints(n,100))).toEqual([100,60,30,0]);
  expect(numberPoints(null,100)).toBe(0);
 });
 it("svaka partija ima deset različitih pitanja i dostižan cilj", () => {
  for(let seed=1;seed<20;seed++){
   const game=createGame(seed);
   expect(new Set(game.questions.map(q=>q.id)).size).toBe(10);
   expect(evaluateExpression(['(','n5','+','n4',')','*','n0','-','n1'],game.numbers)).toBe(game.target);
  }
  expect(createGame(1).questions.map(q=>q.id)).not.toEqual(createGame(2).questions.map(q=>q.id));
 });
 it("asocijacije prihvataju latinicu bez kvačica i boduju kolone i konačno rešenje", () => {
  expect(matchesSolution(' KOSARKA ','košarka')).toBe(true);
  const game=createGame(42);
  const input:GameSubmission={seed:42,gameId:'test',playerName:'Test',word:'',expression:[],answers:Array(10).fill(-1),timeRemaining:Array(10).fill(0),columns:game.association.columns.map(c=>c.solution),finalGuess:game.association.solution,pairs:[0,1,2,3,4,5],roundSeconds:[60,90,200,90,60]};
  expect(calculateGameResult(input,false)).toEqual({score:320,correctAnswers:0,scores:[0,0,0,260,60],durationSeconds:500});
  input.pairs=[1,0,-1,-1,-1,-1];
  expect(calculateGameResult(input,false).scores[4]).toBe(0);
 });
 it("virtuelne titule imaju jasne uslove", () => {
  expect(earnedTitles(1800,10,1)).toEqual(['Šampion Enigme','Zlatna Enigma','Sveznajuća Enigma']);
  expect(earnedTitles(1799,9,2)).toEqual([]);
 });
});
