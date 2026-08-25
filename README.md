# Tres Caminos

A small interactive museum of historical linguistics. You type or pick a Latin word; it splits into three inherited paths — Spanish, Portuguese, French — as a quiet animation of IPA stages, then modern spelling.

The gallery is static. There is no backend, no accounts, no analytics, and no API keys.

Stages are **pedagogical simplifications**: broad transcriptions and a handful of named sound changes, not a complete historical grammar. They are meant to be hovered, not cited.

## Run it

```bash
npm i && npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build
```

writes a static site to `dist/`.

## How to add a lexicon entry

Open `src/lexicon.ts` and push one object onto `LEXICON`. Each item needs:

- `latin` — the citation form, macrons allowed (`octō`, `cantāre`)
- `gloss_en` — a short English gloss
- `es`, `pt`, `fr` — each with:
  - `modern` — today’s spelling (`ocho`, `oito`, `huit`)
  - `stages` — an array of `{ ipa, label, note }`
    - `ipa` — a broad transcription, without slashes
    - `label` — a short rule name shown on hover/focus
    - `note` — one sentence

Lookup ignores macrons, letter case, and a final `-m`, so `OCTO`, `octō`, and `nocte` / `noctem` resolve to the same exhibit. Do not invent a path for a word that was borrowed, rebuilt, or irregular in a way this museum does not cover — leave it out. (There is no femme-from-mulier, and no más-from-plus.)

If the word should appear as an example chip, add its `latin` string to `EXAMPLE_CHIPS` in the same file.

## Keyboard

- `/` focuses the search field
- arrows move among the example labels
- Enter plays the selected label, or looks up whatever is in the search field
