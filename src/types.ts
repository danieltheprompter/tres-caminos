export type Lang = "es" | "pt" | "fr";

export interface Stage {
  ipa: string;
  label: string;
  note: string;
}

export interface Path {
  modern: string;
  stages: Stage[];
}

export interface Lexeme {
  latin: string;
  gloss_en: string;
  es: Path;
  pt: Path;
  fr: Path;
}
