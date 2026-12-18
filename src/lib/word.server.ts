import { normalizeWord } from './quiz';
const partitions = import.meta.glob<string>('./dictionary/*.txt', { query: '?raw', import: 'default' });
export async function isSerbianWord(input: string): Promise<boolean> {
  const word = normalizeWord(input);
  if (!/^[a-zčćžšđ]{2,16}$/.test(word)) return false;
  const load = partitions[`./dictionary/${word.slice(0, 2)}.txt`];
  if (!load) return false;
  const text = await load();
  return (`\n${text}\n`).includes(`\n${word}\n`);
}
