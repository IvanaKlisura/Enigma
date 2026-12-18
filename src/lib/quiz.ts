export const QUESTION_TIME_SECONDS = 20;
export const BASE_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 5;

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  answers: readonly [string, string, string, string];
  correctAnswer: number;
}

export interface QuizResult {
  score: number;
  correctAnswers: number;
}

export const quizQuestions = [
  {
    id: 1,
    category: "Geografija",
    question: "Koja reka protiče kroz Novi Sad?",
    answers: ["Sava", "Dunav", "Tisa", "Morava"],
    correctAnswer: 1,
  },
  {
    id: 2,
    category: "Nauka",
    question: "Koji je hemijski znak vode?",
    answers: ["CO₂", "O₂", "H₂O", "NaCl"],
    correctAnswer: 2,
  },
  {
    id: 3,
    category: "Istorija",
    question: "U kom veku je počeo Prvi svetski rat?",
    answers: ["XVIII", "XIX", "XX", "XXI"],
    correctAnswer: 2,
  },
  {
    id: 4,
    category: "Književnost",
    question: "Ko je napisao roman „Na Drini ćuprija“?",
    answers: ["Ivo Andrić", "Miloš Crnjanski", "Danilo Kiš", "Meša Selimović"],
    correctAnswer: 0,
  },
  {
    id: 5,
    category: "Sport",
    question: "Koliko igrača jedne ekipe je na terenu na početku fudbalske utakmice?",
    answers: ["9", "10", "11", "12"],
    correctAnswer: 2,
  },
  {
    id: 6,
    category: "Geografija",
    question: "Koji je najveći kontinent na svetu?",
    answers: ["Afrika", "Azija", "Evropa", "Severna Amerika"],
    correctAnswer: 1,
  },
  {
    id: 7,
    category: "Nauka",
    question: "Koja planeta je poznata kao Crvena planeta?",
    answers: ["Venera", "Jupiter", "Mars", "Saturn"],
    correctAnswer: 2,
  },
  {
    id: 8,
    category: "Muzika",
    question: "Koji instrument najčešće ima 88 tastera?",
    answers: ["Violina", "Klavir", "Gitara", "Harmonika"],
    correctAnswer: 1,
  },
{"id": 9, "category": "Geografija", "question": "Koji je glavni grad Australije?", "answers": ["Kanbera", "Sidnej", "Melburn", "Pert"], "correctAnswer": 0},
{"id": 10, "category": "Geografija", "question": "Koji okean je najveći?", "answers": ["Tihi okean", "Atlantski okean", "Indijski okean", "Severni ledeni okean"], "correctAnswer": 0},
{"id": 11, "category": "Geografija", "question": "U kojoj državi se nalazi Maču Pikču?", "answers": ["Peru", "Meksiko", "Čile", "Brazil"], "correctAnswer": 0},
{"id": 12, "category": "Geografija", "question": "Koja je najviša planina na svetu?", "answers": ["Mont Everest", "Kilimandžaro", "Monblan", "Akonkagva"], "correctAnswer": 0},
{"id": 13, "category": "Geografija", "question": "Koji je glavni grad Kanade?", "answers": ["Otava", "Toronto", "Vankuver", "Montreal"], "correctAnswer": 0},
{"id": 14, "category": "Geografija", "question": "Koja pustinja zauzima veliki deo severne Afrike?", "answers": ["Sahara", "Gobi", "Atakama", "Kalahari"], "correctAnswer": 0},
{"id": 15, "category": "Geografija", "question": "Koja reka protiče kroz London?", "answers": ["Temza", "Sena", "Rajna", "Tibar"], "correctAnswer": 0},
{"id": 16, "category": "Geografija", "question": "Koja država ima oblik čizme na karti?", "answers": ["Italija", "Grčka", "Španija", "Portugal"], "correctAnswer": 0},
{"id": 17, "category": "Nauka", "question": "Koji gas biljke upijaju tokom fotosinteze?", "answers": ["Ugljen-dioksid", "Azot", "Helijum", "Vodonik"], "correctAnswer": 0},
{"id": 18, "category": "Nauka", "question": "Koji organ pumpa krv kroz telo?", "answers": ["Srce", "Jetra", "Pluća", "Bubreg"], "correctAnswer": 0},
{"id": 19, "category": "Nauka", "question": "Koliko kostiju obično ima odraslo ljudsko telo?", "answers": ["206", "156", "306", "106"], "correctAnswer": 0},
{"id": 20, "category": "Nauka", "question": "Koji je hemijski simbol zlata?", "answers": ["Au", "Ag", "Fe", "Cu"], "correctAnswer": 0},
{"id": 21, "category": "Nauka", "question": "Koja planeta je najveća u Sunčevom sistemu?", "answers": ["Jupiter", "Mars", "Zemlja", "Venera"], "correctAnswer": 0},
{"id": 22, "category": "Nauka", "question": "Koja sila nas drži na površini Zemlje?", "answers": ["Gravitacija", "Magnetizam", "Trenje", "Elektricitet"], "correctAnswer": 0},
{"id": 23, "category": "Nauka", "question": "Na koliko stepeni Celzijusa voda ključa pri normalnom pritisku?", "answers": ["100", "90", "80", "120"], "correctAnswer": 0},
{"id": 24, "category": "Nauka", "question": "Šta je osnovna jedinica električne struje?", "answers": ["Amper", "Volt", "Vat", "Om"], "correctAnswer": 0},
{"id": 25, "category": "Istorija", "question": "Koje godine je počeo Drugi svetski rat?", "answers": ["1939.", "1918.", "1945.", "1929."], "correctAnswer": 0},
{"id": 26, "category": "Istorija", "question": "Ko je bio prvi srpski arhiepiskop?", "answers": ["Sveti Sava", "Stefan Dušan", "Knez Lazar", "Stefan Nemanja"], "correctAnswer": 0},
{"id": 27, "category": "Istorija", "question": "Koje godine je bila Kosovska bitka?", "answers": ["1389.", "1219.", "1453.", "1804."], "correctAnswer": 0},
{"id": 28, "category": "Istorija", "question": "Koje godine je počeo Prvi srpski ustanak?", "answers": ["1804.", "1815.", "1878.", "1903."], "correctAnswer": 0},
{"id": 29, "category": "Istorija", "question": "Ko je predvodio Drugi srpski ustanak?", "answers": ["Miloš Obrenović", "Karađorđe", "Petar I", "Vuk Karadžić"], "correctAnswer": 0},
{"id": 30, "category": "Istorija", "question": "Koja civilizacija je gradila piramide u Gizi?", "answers": ["Egipatska", "Rimska", "Grčka", "Persijska"], "correctAnswer": 0},
{"id": 31, "category": "Istorija", "question": "Koje godine je pao Berlinski zid?", "answers": ["1989.", "1979.", "1999.", "1969."], "correctAnswer": 0},
{"id": 32, "category": "Istorija", "question": "Ko je bio prvi čovek na Mesecu?", "answers": ["Nil Armstrong", "Jurij Gagarin", "Baz Oldrin", "Alan Šepard"], "correctAnswer": 0},
{"id": 33, "category": "Književnost", "question": "Ko je napisao „Mali princ“?", "answers": ["Antoan de Sent Egziperi", "Viktor Igo", "Žil Vern", "Albert Kami"], "correctAnswer": 0},
{"id": 34, "category": "Književnost", "question": "Ko je napisao „Derviš i smrt“?", "answers": ["Meša Selimović", "Ivo Andrić", "Branko Ćopić", "Danilo Kiš"], "correctAnswer": 0},
{"id": 35, "category": "Književnost", "question": "Ko je napisao „Romeo i Julija“?", "answers": ["Vilijam Šekspir", "Čarls Dikens", "Džejn Ostin", "Džordž Orvel"], "correctAnswer": 0},
{"id": 36, "category": "Književnost", "question": "Ko je reformisao srpsku azbuku?", "answers": ["Vuk Karadžić", "Dositej Obradović", "Jovan Jovanović Zmaj", "Đura Daničić"], "correctAnswer": 0},
{"id": 37, "category": "Književnost", "question": "Ko je autorka zbirke „Tražim pomilovanje“?", "answers": ["Desanka Maksimović", "Isidora Sekulić", "Mira Alečković", "Jelena Skerlić"], "correctAnswer": 0},
{"id": 38, "category": "Književnost", "question": "Ko je napisao „Orlovi rano lete“?", "answers": ["Branko Ćopić", "Branislav Nušić", "Ivo Andrić", "Miloš Crnjanski"], "correctAnswer": 0},
{"id": 39, "category": "Umetnost", "question": "Ko je naslikao „Mona Lizu“?", "answers": ["Leonardo da Vinči", "Pablo Pikaso", "Vinsent van Gog", "Klod Mone"], "correctAnswer": 0},
{"id": 40, "category": "Umetnost", "question": "Ko je naslikao „Zvezdanu noć“?", "answers": ["Vinsent van Gog", "Salvador Dali", "Rembrant", "Mikelanđelo"], "correctAnswer": 0},
{"id": 41, "category": "Umetnost", "question": "U kom gradu se nalazi Luvr?", "answers": ["Pariz", "Rim", "Madrid", "Beč"], "correctAnswer": 0},
{"id": 42, "category": "Umetnost", "question": "Koji umetnik je poznat po slici „Gernika“?", "answers": ["Pablo Pikaso", "Klod Mone", "Pol Sezan", "Rafael"], "correctAnswer": 0},
{"id": 43, "category": "Muzika", "question": "Ko je komponovao „Četiri godišnja doba“?", "answers": ["Antonio Vivaldi", "Volfgang Amadeus Mocart", "Ludvig van Betoven", "Johan Sebastijan Bah"], "correctAnswer": 0},
{"id": 44, "category": "Muzika", "question": "Koliko žica standardno ima violina?", "answers": ["4", "5", "6", "8"], "correctAnswer": 0},
{"id": 45, "category": "Muzika", "question": "Koji kompozitor je napisao Devetu simfoniju sa „Odom radosti“?", "answers": ["Ludvig van Betoven", "Frederik Šopen", "Petar Čajkovski", "Franc Šubert"], "correctAnswer": 0},
{"id": 46, "category": "Muzika", "question": "Koji instrument pripada duvačkim instrumentima?", "answers": ["Flauta", "Violina", "Klavir", "Bubanj"], "correctAnswer": 0},
{"id": 47, "category": "Sport", "question": "Koliko igrača jedne ekipe je na košarkaškom terenu?", "answers": ["5", "6", "7", "11"], "correctAnswer": 0},
{"id": 48, "category": "Sport", "question": "Koliko krugova ima simbol Olimpijskih igara?", "answers": ["5", "4", "6", "7"], "correctAnswer": 0},
{"id": 49, "category": "Sport", "question": "Na kojoj podlozi se igra Vimbldon?", "answers": ["Trava", "Šljaka", "Beton", "Pesak"], "correctAnswer": 0},
{"id": 50, "category": "Sport", "question": "Koliko igrača jedne ekipe je na odbojkaškom terenu?", "answers": ["6", "5", "7", "8"], "correctAnswer": 0},
{"id": 51, "category": "Sport", "question": "Kolika je zvanična dužina maratona?", "answers": ["42,195 km", "40 km", "45 km", "21,1 km"], "correctAnswer": 0},
{"id": 52, "category": "Film", "question": "Ko je režirao film „Titanik“ iz 1997. godine?", "answers": ["Džejms Kameron", "Stiven Spilberg", "Kristofer Nolan", "Martin Skorseze"], "correctAnswer": 0},
{"id": 53, "category": "Film", "question": "Kako se zove nagrada Američke filmske akademije?", "answers": ["Oskar", "Emi", "Gremi", "Toni"], "correctAnswer": 0},
{"id": 54, "category": "Film", "question": "Ko je autor knjiga o Hariju Poteru?", "answers": ["Dž. K. Rouling", "Dž. R. R. Tolkin", "Agata Kristi", "Suzan Kolins"], "correctAnswer": 0},
{"id": 55, "category": "Tehnologija", "question": "Šta znači skraćenica CPU?", "answers": ["Centralna procesorska jedinica", "Računarska mreža", "Grafička kartica", "Trajna memorija"], "correctAnswer": 0},
{"id": 56, "category": "Tehnologija", "question": "Koliko bitova ima jedan bajt?", "answers": ["8", "4", "16", "32"], "correctAnswer": 0},
{"id": 57, "category": "Tehnologija", "question": "Koji jezik se koristi za strukturu veb-stranica?", "answers": ["HTML", "SQL", "Python", "C++"], "correctAnswer": 0},
{"id": 58, "category": "Tehnologija", "question": "Šta je URL?", "answers": ["Adresa resursa na internetu", "Vrsta procesora", "Program za crtanje", "Računarski virus"], "correctAnswer": 0},
{"id": 59, "category": "Priroda", "question": "Koji je najveći sisar na svetu?", "answers": ["Plavi kit", "Afrički slon", "Žirafa", "Beli medved"], "correctAnswer": 0},
{"id": 60, "category": "Priroda", "question": "Kako se zove proces pretvaranja gusenice u leptira?", "answers": ["Metamorfoza", "Fotosinteza", "Fermentacija", "Kondenzacija"], "correctAnswer": 0},
{"id": 61, "category": "Priroda", "question": "Koja ptica ne može da leti?", "answers": ["Noj", "Orao", "Lastavica", "Soko"], "correctAnswer": 0},
{"id": 62, "category": "Priroda", "question": "Koja životinja je poznata kao „brod pustinje“?", "answers": ["Kamila", "Konj", "Lama", "Magarac"], "correctAnswer": 0},
{"id": 63, "category": "Matematika", "question": "Koliki je zbir unutrašnjih uglova trougla?", "answers": ["180°", "90°", "270°", "360°"], "correctAnswer": 0},
{"id": 64, "category": "Matematika", "question": "Koliko je kvadratni koren broja 144?", "answers": ["12", "14", "16", "18"], "correctAnswer": 0},
] satisfies readonly QuizQuestion[];

export function calculateQuestionPoints(isCorrect: boolean, remainingSeconds: number): number {
  if (!isCorrect) return 0;

  const safeRemaining = Math.min(
    QUESTION_TIME_SECONDS,
    Math.max(0, Math.floor(remainingSeconds)),
  );
  return BASE_POINTS + safeRemaining * TIME_BONUS_PER_SECOND;
}

export function calculateQuizResult(
  answers: readonly number[],
  timeRemaining: readonly number[],
  questions: readonly QuizQuestion[] = quizQuestions,
): QuizResult {
  return questions.reduce<QuizResult>(
    (result, question, index) => {
      const isCorrect = answers[index] === question.correctAnswer;
      return {
        score: result.score + calculateQuestionPoints(isCorrect, timeRemaining[index] ?? 0),
        correctAnswers: result.correctAnswers + (isCorrect ? 1 : 0),
      };
    },
    { score: 0, correctAnswers: 0 },
  );
}

export function calculateDuration(timeRemaining: readonly number[]): number {
  return timeRemaining.reduce(
    (total, remaining) =>
      total + QUESTION_TIME_SECONDS - Math.min(QUESTION_TIME_SECONDS, Math.max(0, remaining)),
    0,
  );
}

export function normalizeWord(word: string): string { return word.trim().toLocaleLowerCase('sr-Latn').normalize('NFC'); }
export function serbianLetters(word: string): string[] { return normalizeWord(word).match(/dž|lj|nj|[a-zčćžšđ]/g) ?? []; }
export function fitsLetters(word: string, offered: readonly string[]): boolean {
  const used = [...offered];
  const letters = serbianLetters(word);
  if (!/^[a-zčćžšđ]+$/.test(normalizeWord(word)) || letters.length < 2) return false;
  return letters.every((letter) => { const index = used.indexOf(letter); if (index < 0) return false; used.splice(index, 1); return true; });
}
export function wordPoints(word: string, offered: readonly string[], valid: boolean): number {
  return valid && fitsLetters(word, offered) ? serbianLetters(word).length * 10 : 0;
}
export function randomSource(seed: number): () => number {
  let state = seed >>> 0;
  return () => { state = (Math.imul(1664525, state) + 1013904223) >>> 0; return state / 4294967296; };
}
export function shuffle<T>(values: readonly T[], random: () => number): T[] {
  const items = [...values];
  for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); const a = items[i]; const b = items[j]; if (a !== undefined && b !== undefined) { items[i] = b; items[j] = a; } }
  return items;
}
export interface Association { columns: { clues: string[]; solution: string }[]; solution: string; }
export const associations: Association[] = [
 {columns:[{clues:['Oblak','Kap','Kišobran','Pljusak'],solution:'kiša'},{clues:['Česma','Čaša','Piti','Žeđ'],solution:'voda'},{clues:['Dunav','Sava','Obala','Tok'],solution:'reka'},{clues:['Slano','Plaža','Talas','Brod'],solution:'more'}],solution:'voda'},
 {columns:[{clues:['Gol','Teren','Lopta','Jedanaest'],solution:'fudbal'},{clues:['Reket','Mreža','Vimbldon','Servis'],solution:'tenis'},{clues:['Koš','Pet','Trojka','Dribling'],solution:'košarka'},{clues:['Bazen','Stil','Kraul','Leptir'],solution:'plivanje'}],solution:'sport'},
 {columns:[{clues:['Dirke','Pedale','Pijanista','88'],solution:'klavir'},{clues:['Gudalo','Žice','Četiri','Gudački'],solution:'violina'},{clues:['Žice','Trzalica','Akustična','Električna'],solution:'gitara'},{clues:['Palice','Ritam','Udaraljka','Doboš'],solution:'bubanj'}],solution:'muzika'},
 {columns:[{clues:['Stranica','Korice','Čitanje','Biblioteka'],solution:'knjiga'},{clues:['Stih','Rima','Strofa','Pesnik'],solution:'pesma'},{clues:['Poglavlje','Proza','Junak','Duga priča'],solution:'roman'},{clues:['Bina','Glumac','Čin','Dijalog'],solution:'drama'}],solution:'književnost'},
 {columns:[{clues:['Crvena','Krater','Četvrta planeta','Rover'],solution:'mars'},{clues:['Prstenovi','Šesta planeta','Titan','Gasni džin'],solution:'saturn'},{clues:['Zemlja','Jedan satelit','Mene','Pun'],solution:'mesec'},{clues:['Svetlost','Toplota','Zvezda','Zora'],solution:'sunce'}],solution:'svemir'},
 {columns:[{clues:['Monitor','Tastatura','Miš','Procesor'],solution:'računar'},{clues:['Mreža','Sajt','Pregledač','Onlajn'],solution:'internet'},{clues:['Poziv','Ekran','Poruka','Mobilni'],solution:'telefon'},{clues:['Kod','Aplikacija','Programer','Operativni sistem'],solution:'softver'}],solution:'tehnologija'},
 {columns:[{clues:['Stanica','Šine','Vagon','Lokomotiva'],solution:'voz'},{clues:['Krila','Pilot','Aerodrom','Let'],solution:'avion'},{clues:['Luka','Kapetan','Paluba','Jedro'],solution:'brod'},{clues:['Točkovi','Volan','Garaža','Motor'],solution:'automobil'}],solution:'saobraćaj'},
 {columns:[{clues:['Latice','Miris','Ruža','Vaza'],solution:'cvet'},{clues:['Stablo','Krošnja','Koren','Šuma'],solution:'drvo'},{clues:['Zelena','Livada','Košenje','Vlat'],solution:'trava'},{clues:['Zrno','Suncokret','Klijanje','Setva'],solution:'seme'}],solution:'biljke'},
];
export const matchingSets = [
 {theme:'Gradovi i države',pairs:[['Pariz','Francuska'],['Rim','Italija'],['Atina','Grčka'],['Madrid','Španija'],['Oslo','Norveška'],['Tokio','Japan']]},
 {theme:'Pisci i dela',pairs:[['Ivo Andrić','Na Drini ćuprija'],['Meša Selimović','Derviš i smrt'],['Branko Ćopić','Orlovi rano lete'],['Vilijam Šekspir','Hamlet'],['Žil Vern','Put oko sveta za 80 dana'],['Antoan de Sent Egziperi','Mali princ']]},
 {theme:'Nauka i simboli',pairs:[['Zlato','Au'],['Srebro','Ag'],['Gvožđe','Fe'],['Bakar','Cu'],['Kiseonik','O'],['Vodonik','H']]},
 {theme:'Sportovi i oprema',pairs:[['Tenis','Reket'],['Fudbal','Kopačke'],['Hokej','Pak'],['Boks','Rukavice'],['Skijanje','Skije'],['Streličarstvo','Luk i strela']]},
 {theme:'Slikari i dela',pairs:[['Leonardo da Vinči','Mona Liza'],['Vinsent van Gog','Zvezdana noć'],['Pablo Pikaso','Gernika'],['Edvard Munk','Krik'],['Salvador Dali','Upornost sećanja'],['Johanes Vermer','Devojka sa bisernom minđušom']]},
 {theme:'Filmovi i likovi',pairs:[['Hari Poter','Hermiona'],['Ratovi zvezda','Dart Vejder'],['Gospodar prstenova','Frodo'],['Kralj lavova','Simba'],['Šrek','Magarence'],['Priča o igračkama','Badi']]},
 {theme:'Kompozitori i dela',pairs:[['Vivaldi','Četiri godišnja doba'],['Mocart','Čarobna frula'],['Betoven','Oda radosti'],['Čajkovski','Labudovo jezero'],['Bizе','Karmen'],['Verdi','Aida']]},
 {theme:'Životinje i staništa',pairs:[['Kamila','Pustinja'],['Polarni medved','Arktik'],['Pingvin car','Antarktik'],['Delfin','More'],['Krtica','Podzemni tuneli'],['Orangutan','Tropska šuma']]},
];
const wordSeeds = ['planina','radost','znanje','sloboda','svetlost','priroda','zvezda','muzika','istorija','nauka','proleće','pitanje','knjiga','igrač','vreme','računar','more','sreća','oblak','jesen','leptir','ljubav','čovek','sunce'];
export function createGame(seed: number) {
  const random = randomSource(seed);
  const word = wordSeeds[Math.floor(random() * wordSeeds.length)] ?? 'planina';
  const letters = serbianLetters(word);
  const alphabet = serbianLetters('aaaeiiooubrstknmčćđžš');
  while (letters.length < 12) letters.push(alphabet[Math.floor(random() * alphabet.length)] ?? 'a');
  const numbers = Array.from({length:4},()=>1+Math.floor(random()*9));
  numbers.push([10,15,20][Math.floor(random()*3)] ?? 10, [25,50,75][Math.floor(random()*3)] ?? 25);
  const target = ((numbers[5] ?? 25) + (numbers[4] ?? 10)) * (numbers[0] ?? 1) - (numbers[1] ?? 1);
  const questions = shuffle(quizQuestions, random).slice(0,10).map((q) => {
    const order = shuffle([0,1,2,3],random);
    return {...q,answers: order.map(i=>q.answers[i] ?? '') as [string,string,string,string],correctAnswer:order.indexOf(q.correctAnswer)};
  });
  const association = associations[Math.floor(random()*associations.length)] ?? associations[0]!;
  const matching = matchingSets[Math.floor(random()*matchingSets.length)] ?? matchingSets[0]!;
  return {letters:shuffle(letters,random),numbers,target,questions,association,matching,rightOrder:shuffle([0,1,2,3,4,5],random)};
}
// Recursive-descent arithmetic parser: no evaluation of JavaScript or arbitrary input.
export function evaluateExpression(tokens: readonly string[], numbers: readonly number[]): number | null {
  let position = 0; const used = new Set<number>();
  function atom(): number {
    const token = tokens[position++];
    if (token === '(') { const value = sum(); if (tokens[position++] !== ')') throw Error(); return value; }
    if (!token || !/^n[0-5]$/.test(token)) throw Error();
    const index = Number(token.slice(1)); const value = numbers[index];
    if (value === undefined || used.has(index)) throw Error(); used.add(index); return value;
  }
  function product(): number {
    let value = atom();
    while (tokens[position] === '*' || tokens[position] === '/') {
      const operator = tokens[position++]; const right = atom();
      if (operator === '/') { if (right === 0 || value % right !== 0) throw Error(); value /= right; } else value *= right;
      if (!Number.isSafeInteger(value) || value < 0) throw Error();
    } return value;
  }
  function sum(): number {
    let value = product();
    while (tokens[position] === '+' || tokens[position] === '-') {
      const operator = tokens[position++]; const right = product(); value = operator === '+' ? value+right : value-right;
      if (!Number.isSafeInteger(value) || value < 0) throw Error();
    } return value;
  }
  try { const value = sum(); return position === tokens.length ? value : null; } catch { return null; }
}
export function numberPoints(value: number | null, target: number): number {
  if (value === null) return 0; const difference = Math.abs(value-target);
  return difference === 0 ? 100 : difference <= 5 ? 60 : difference <= 10 ? 30 : 0;
}
export function matchesSolution(guess: string, solution: string): boolean {
  const clean = (s: string) => normalizeWord(s).replace(/đ/g,'dj').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
  return clean(guess) === clean(solution);
}
export interface GameSubmission {
 seed: number; gameId: string; playerName: string; word: string; expression: string[];
 answers: number[]; timeRemaining: number[]; columns: string[]; finalGuess: string; pairs: number[]; roundSeconds: number[];
}
export function calculateGameResult(data: GameSubmission, validWord: boolean) {
 const game = createGame(data.seed);
 const knowledge = calculateQuizResult(data.answers,data.timeRemaining,game.questions);
 const scores = [wordPoints(data.word,game.letters,validWord),numberPoints(evaluateExpression(data.expression,game.numbers),game.target),knowledge.score,
 game.association.columns.reduce((total,c,i)=>total+(matchesSolution(data.columns[i]??'',c.solution)?40:0),0)+(matchesSolution(data.finalGuess,game.association.solution)?100:0),
 game.matching.pairs.reduce((total,_,i)=>total+(data.pairs[i]===i?10:0),0)];
 return {score:scores.reduce((a,b)=>a+b,0),correctAnswers:knowledge.correctAnswers,scores,durationSeconds:data.roundSeconds.reduce((a,b)=>a+b,0)};
}
export function earnedTitles(score: number, correctAnswers: number, rank: number): string[] {
 const titles: string[] = [];
 if(rank === 1) titles.push('Šampion Enigme');
 if(score >= 1800) titles.push('Zlatna Enigma');
 if(correctAnswers === 10) titles.push('Sveznajuća Enigma');
 return titles;
}
export const roundDescriptions = ['Složi najdužu reč','Dostigni traženi broj','Odgovori na 10 pitanja','Otkrij konačno rešenje','Poveži tačne parove'];
export const roundRules = [
 'Imaš 60 sekundi i 12 slova. Svako ponuđeno slovo koristi najviše jednom. LJ, NJ i DŽ su jedno slovo. Unesi jednu reč srpskom latinicom: 10 bodova po slovu. Proveravaju se osnovne reči iz srpskog rečnika, bez vlastitih imena i automatskih padežnih oblika. Neprihvaćenu reč možeš ispraviti dok vreme traje.',
 'Za 90 sekundi od šest ponuđenih brojeva sastavi izraz koristeći +, −, ×, ÷ i zagrade. Svaki broj koristi najviše jednom, nije obavezno koristiti sve. Međurezultati moraju biti nenegativni celi brojevi, a deljenje bez ostatka. Tačan cilj nosi 100 bodova, razlika do 5 nosi 60, do 10 nosi 30 bodova.',
 'Dobijaš 10 nasumičnih pitanja iz različitih oblasti. Za svako imaš 20 sekundi i četiri odgovora. Tačan odgovor donosi 100 bodova i 5 po preostaloj sekundi. Netačan odgovor ili istek vremena donose 0. Odgovor se ne može promeniti.',
 'Za 90 sekundi otvaraj tragove u četiri kolone. Pogodi rešenje svake kolone ili odmah konačni pojam. Tačna kolona nosi 40 bodova, konačno rešenje 100. Netačan pokušaj ne oduzima bodove; možeš pokušati ponovo do isteka vremena. Predaja zaključava rundu.',
 'Za 60 sekundi poveži šest parova. Izaberi pojam levo, zatim odgovarajući pojam desno. Jedan pojam može pripadati samo jednom paru. Svaki tačan par nosi 10 bodova. Pre predaje možeš ukloniti par klikom na levi pojam. Ukupan rezultat svih pet rundi čuva se na zajedničkoj top 5 listi; kod jednakih bodova prednost ima kraće vreme.'
];
