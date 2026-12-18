import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
export const checkWord = createServerFn({ method: 'POST' })
 .inputValidator((input) => z.object({ word: z.string().max(24) }).parse(input))
 .handler(async ({ data }) => {
   const { isSerbianWord } = await import('./word.server');
   return { valid: await isSerbianWord(data.word) };
 });
