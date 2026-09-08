/**
 * Zimbabwean school calendar helpers. The academic year runs in three terms and
 * every school configures its own dates, so week numbering is always derived
 * from the teacher's own term configuration rather than a hard-coded date.
 */

export interface TermDates {
  start: string; // yyyy-mm-dd
  end: string; // yyyy-mm-dd
}

export interface TermConfig {
  term1: TermDates;
  term2: TermDates;
  term3: TermDates;
}

export const DEFAULT_TERM_CONFIG: TermConfig = {
  term1: { start: "2026-01-13", end: "2026-04-09" },
  term2: { start: "2026-05-05", end: "2026-08-06" },
  term3: { start: "2026-09-08", end: "2026-12-03" },
};

export const TERM_KEYS = ["term1", "term2", "term3"] as const;
export type TermKey = (typeof TERM_KEYS)[number];

function parse(date: string): Date {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y ?? 2026, (m ?? 1) - 1, d ?? 1);
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function normaliseTermConfig(value: unknown): TermConfig {
  const cfg = (value ?? {}) as Partial<TermConfig>;
  const pick = (key: TermKey): TermDates => ({
    start: cfg[key]?.start || DEFAULT_TERM_CONFIG[key].start,
    end: cfg[key]?.end || DEFAULT_TERM_CONFIG[key].end,
  });
  return { term1: pick("term1"), term2: pick("term2"), term3: pick("term3") };
}

/** How many teaching weeks the configured term spans (1-20). */
export function weeksInTerm(config: TermConfig, term: 1 | 2 | 3): number {
  const key = TERM_KEYS[term - 1];
  const days =
    (parse(config[key].end).getTime() - parse(config[key].start).getTime()) / 86_400_000;
  return Math.min(20, Math.max(1, Math.floor(days / 7) + 1));
}

/**
 * Resolve the term and week number for a date against the school's configured
 * terms. Dates in the school holidays fall back to the nearest term that has
 * already started, so evidence is never left without a term label.
 */
export function termAndWeekFor(
  date: Date,
  config: TermConfig = DEFAULT_TERM_CONFIG,
): { term: 1 | 2 | 3; week: number } {
  const day = startOfDay(date);

  for (let i = 3; i >= 1; i -= 1) {
    const term = i as 1 | 2 | 3;
    const key = TERM_KEYS[term - 1];
    const start = parse(config[key].start);
    const end = parse(config[key].end);
    if (day >= start) {
      const capped = day <= end ? day : end;
      const week = Math.floor((capped.getTime() - start.getTime()) / 604_800_000) + 1;
      return { term, week: Math.min(weeksInTerm(config, term), Math.max(1, week)) };
    }
  }

  return { term: 1, week: 1 };
}

export function termLabel(term: number, week?: number): string {
  return week ? `Term ${term}, Week ${week}` : `Term ${term}`;
}

export function newId(_prefix?: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
