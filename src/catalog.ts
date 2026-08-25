import { LEXICON } from "./lexicon";
import { levenshtein, normalizeLatin } from "./lookup";
import type { Lexeme } from "./types";

export function findLexeme(query: string): Lexeme | undefined {
  const needle = normalizeLatin(query);
  if (!needle) return undefined;
  return LEXICON.find((item) => normalizeLatin(item.latin) === needle);
}

export function nearestLexemes(query: string, count = 3): Lexeme[] {
  const needle = normalizeLatin(query);
  if (!needle) return LEXICON.slice(0, count);

  return [...LEXICON]
    .map((item) => ({
      item,
      distance: levenshtein(needle, normalizeLatin(item.latin)),
    }))
    .sort((a, b) => {
      if (a.distance !== b.distance) return a.distance - b.distance;
      return a.item.latin.localeCompare(b.item.latin, "en");
    })
    .slice(0, count)
    .map((entry) => entry.item);
}

export function randomLexeme(exceptLatin?: string): Lexeme {
  const pool =
    exceptLatin && LEXICON.length > 1
      ? LEXICON.filter((item) => item.latin !== exceptLatin)
      : LEXICON;
  return pool[Math.floor(Math.random() * pool.length)]!;
}
