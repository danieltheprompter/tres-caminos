import { EXAMPLE_CHIPS, LEXICON, REQUIRED_LATIN } from "./lexicon";
import { findLexeme, nearestLexemes, randomLexeme } from "./catalog";
import { normalizeLatin } from "./lookup";
import type { Lang, Lexeme, Stage } from "./types";

const latinEl = document.querySelector<HTMLHeadingElement>("#latin")!;
const glossEl = document.querySelector<HTMLParagraphElement>("#gloss")!;
const searchEl = document.querySelector<HTMLInputElement>("#search")!;
const chipsEl = document.querySelector<HTMLDivElement>("#chips")!;
const pathsEl = document.querySelector<HTMLElement>("#paths")!;
const emptyEl = document.querySelector<HTMLDivElement>("#empty")!;
const replayEl = document.querySelector<HTMLButtonElement>("#replay")!;
const randomEl = document.querySelector<HTMLButtonElement>("#random")!;
const segmentedEl = document.querySelector<HTMLDivElement>("#segmented")!;

const LANGS: { id: Lang; title: string }[] = [
  { id: "es", title: "Español" },
  { id: "pt", title: "Português" },
  { id: "fr", title: "Français" },
];

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

let current: Lexeme | null = null;
let selectedChip = 0;
let mobileLang: Lang = "es";
let playToken = 0;

function missingRequired(): string[] {
  const have = new Set(LEXICON.map((item) => item.latin));
  return REQUIRED_LATIN.filter((latin) => !have.has(latin));
}

const missing = missingRequired();
if (missing.length > 0) {
  throw new Error(`Lexicon is missing required entries: ${missing.join(", ")}`);
}

if (LEXICON.length < 36) {
  throw new Error(`Lexicon needs at least 36 items; has ${LEXICON.length}.`);
}

function displayLatin(latin: string): string {
  return latin
    .replace(/ā/g, "Ā")
    .replace(/ē/g, "Ē")
    .replace(/ī/g, "Ī")
    .replace(/ō/g, "Ō")
    .replace(/ū/g, "Ū")
    .replace(/ȳ/g, "Ȳ")
    .toUpperCase();
}

function chipButtons(): HTMLButtonElement[] {
  return [...chipsEl.querySelectorAll<HTMLButtonElement>(".chip")];
}

function setChipSelection(index: number): void {
  const buttons = chipButtons();
  if (buttons.length === 0) return;
  selectedChip = (index + buttons.length) % buttons.length;
  buttons.forEach((button, i) => {
    button.setAttribute("aria-selected", i === selectedChip ? "true" : "false");
    button.tabIndex = i === selectedChip ? 0 : -1;
  });
}

function renderChips(): void {
  chipsEl.replaceChildren();
  EXAMPLE_CHIPS.forEach((latin, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.dataset.latin = latin;
    button.role = "option";
    button.textContent = latin;
    button.addEventListener("click", () => {
      setChipSelection(index);
      searchEl.value = latin;
      showLexeme(latin);
    });
    chipsEl.append(button);
  });
  setChipSelection(0);
}

function stageButton(stage: Stage, lang: Lang): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "stage";
  button.dataset.label = stage.label;
  button.dataset.note = stage.note;
  button.dataset.lang = lang;

  const ipa = document.createElement("span");
  ipa.className = "ipa";
  ipa.textContent = stage.ipa;
  button.append(ipa);

  button.addEventListener("mouseenter", () => showNote(lang, stage));
  button.addEventListener("focus", () => showNote(lang, stage));
  return button;
}

function showNote(lang: Lang, stage: Stage): void {
  const note = pathsEl.querySelector<HTMLElement>(`.path-${lang} .note`);
  if (!note) return;
  note.replaceChildren();
  const label = document.createElement("strong");
  label.textContent = stage.label;
  const body = document.createElement("span");
  body.textContent = stage.note;
  note.append(label, body);
}

function clearNotes(): void {
  pathsEl.querySelectorAll(".note").forEach((note) => {
    note.replaceChildren();
  });
}

function renderPaths(lexeme: Lexeme): void {
  pathsEl.replaceChildren();
  LANGS.forEach(({ id, title }, col) => {
    const path = lexeme[id];
    const article = document.createElement("article");
    article.className = `path path-${id}`;
    article.dataset.col = String(col);
    if (id === mobileLang) article.classList.add("is-mobile-on");

    const heading = document.createElement("h2");
    heading.className = "path-title";
    heading.textContent = title;

    const list = document.createElement("ol");
    list.className = "stages";
    path.stages.forEach((stage) => list.append(stageButton(stage, id)));

    const note = document.createElement("div");
    note.className = "note";
    note.setAttribute("aria-live", "polite");

    const modern = document.createElement("p");
    modern.className = "modern";
    modern.textContent = path.modern;

    article.append(heading, list, modern, note);
    pathsEl.append(article);
  });
}

function animatePaths(): void {
  playToken += 1;
  const token = playToken;
  const reduced = prefersReduced.matches;

  pathsEl.querySelectorAll<HTMLElement>(".stage, .modern").forEach((el) => {
    el.classList.remove("is-on");
    el.style.removeProperty("--d");
  });

  if (reduced) {
    pathsEl.querySelectorAll<HTMLElement>(".stage, .modern").forEach((el) => {
      el.style.opacity = "1";
    });
    return;
  }

  LANGS.forEach(({ id }, col) => {
    const column = pathsEl.querySelector(`.path-${id}`);
    if (!column) return;
    const items = [
      ...column.querySelectorAll<HTMLElement>(".stage"),
      column.querySelector<HTMLElement>(".modern"),
    ].filter((el): el is HTMLElement => el !== null);

    items.forEach((el, index) => {
      const delay = col * 90 + index * 140;
      window.setTimeout(() => {
        if (token !== playToken) return;
        el.style.setProperty("--d", "0ms");
        el.classList.add("is-on");
      }, delay);
    });
  });
}

function highlightChipFor(latin: string): void {
  const buttons = chipButtons();
  const index = buttons.findIndex(
    (button) => normalizeLatin(button.dataset.latin ?? "") === normalizeLatin(latin),
  );
  if (index >= 0) setChipSelection(index);
}

function showLexeme(query: string): void {
  const found = findLexeme(query);
  emptyEl.hidden = true;
  emptyEl.replaceChildren();
  replayEl.disabled = false;
  pathsEl.hidden = false;

  if (!found) {
    current = null;
    latinEl.textContent = query.trim() ? displayLatin(query.trim()) : "—";
    glossEl.textContent = "not in this gallery";
    pathsEl.replaceChildren();
    pathsEl.hidden = true;
    replayEl.disabled = true;

    const nearby = nearestLexemes(query, 3);
    const lead = document.createElement("span");
    const typed = query.trim();
    if (typed) {
      lead.append("No inherited path for ");
      const strong = document.createElement("strong");
      strong.textContent = typed;
      lead.append(strong, ". This gallery does not invent derivations.");
    } else {
      lead.textContent = "No inherited path. This gallery does not invent derivations.";
    }
    const nearbyLabel = document.createElement("div");
    nearbyLabel.className = "keys";
    nearbyLabel.textContent = "Nearby exhibits";
    const hint = document.createElement("div");
    hint.className = "suggestions";
    nearby.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "suggestion";
      button.textContent = item.latin;
      button.addEventListener("click", () => {
        searchEl.value = item.latin;
        showLexeme(item.latin);
      });
      hint.append(button);
    });
    emptyEl.replaceChildren(lead, nearbyLabel, hint);
    emptyEl.hidden = false;
    return;
  }

  current = found;
  latinEl.textContent = displayLatin(found.latin);
  glossEl.textContent = found.gloss_en;
  searchEl.value = found.latin;
  highlightChipFor(found.latin);
  renderPaths(found);
  animatePaths();
}

function playCurrent(): void {
  if (current) {
    renderPaths(current);
    animatePaths();
    return;
  }
  showLexeme(searchEl.value);
}

function onSearchSubmit(): void {
  showLexeme(searchEl.value);
}

renderChips();

searchEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    onSearchSubmit();
  }
});

replayEl.addEventListener("click", () => playCurrent());
randomEl.addEventListener("click", () => {
  const next = randomLexeme(current?.latin);
  searchEl.value = next.latin;
  showLexeme(next.latin);
});

segmentedEl.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-lang]");
  if (!button) return;
  mobileLang = button.dataset.lang as Lang;
  segmentedEl.querySelectorAll("button").forEach((tab) => {
    tab.setAttribute("aria-selected", tab === button ? "true" : "false");
  });
  pathsEl.querySelectorAll(".path").forEach((path) => {
    path.classList.toggle("is-mobile-on", path.classList.contains(`path-${mobileLang}`));
  });
});

chipsEl.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    event.preventDefault();
    setChipSelection(selectedChip + 1);
    chipButtons()[selectedChip]?.focus();
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    event.preventDefault();
    setChipSelection(selectedChip - 1);
    chipButtons()[selectedChip]?.focus();
  } else if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    const latin = chipButtons()[selectedChip]?.dataset.latin;
    if (latin) {
      searchEl.value = latin;
      showLexeme(latin);
    }
  }
});

window.addEventListener("keydown", (event) => {
  const target = event.target as HTMLElement | null;
  const typing =
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target?.isContentEditable;

  if (event.key === "/" && !typing) {
    event.preventDefault();
    searchEl.focus();
    searchEl.select();
    return;
  }

  if (typing) return;

  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    const onStage = target?.classList.contains("stage");
    if (onStage) return;
    event.preventDefault();
    setChipSelection(selectedChip + (event.key === "ArrowRight" ? 1 : -1));
    chipButtons()[selectedChip]?.focus();
  } else if (event.key === "Enter" && target === document.body) {
    event.preventDefault();
    const latin = chipButtons()[selectedChip]?.dataset.latin;
    if (latin) showLexeme(latin);
  }
});

pathsEl.addEventListener("mouseleave", () => {
  if (!document.activeElement?.classList.contains("stage")) clearNotes();
});

showLexeme("octō");
