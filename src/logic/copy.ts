/**
 * Fills the approved copy's placeholders, e.g. "Day [day X] free".
 * Placeholders keep their exact bracket text so the copy stays word for word.
 */
export type Vars = Record<string, string | number | undefined | null>;

export function fill(template: string, vars: Vars): string {
  return template.replace(/\[([^\]]+)\]/g, (whole, name: string) => {
    const v = vars[name];
    return v === undefined || v === null ? whole : String(v);
  });
}

/** Source tags in the copy, e.g. "[NHS]" or "[WHO 2023]". They become source links, never spoken or shown inline. */
/**
 * A source tag starts with a capital letter, e.g. "[NHS]", "[NICE NG209]", "[Parrott 1999]".
 * Placeholders start lower case, except the few listed in the lookahead.
 */
export const SOURCE_TAG = /\s?\[((?!(?:Day \d[^\]]*|Clinic or Helpline|N)\])[A-Z][^\][]*)\]/g;

export function stripSources(text: string): string {
  return text.replace(SOURCE_TAG, '');
}

export function sourcesOf(text: string): string[] {
  return Array.from(text.matchAll(SOURCE_TAG), (m) => m[1]);
}

/** A sentence-sized piece of copy: a bracketed placeholder is never split, even when it holds a full stop. */
const SENTENCE = /(?:\[[^\]]*\]|[^.!?\[])+(?:[.!?]+["'\u201d\u2019)]*)?\s*|[.!?]+\s*/g;

/**
 * Drops every sentence that still holds an unfilled [placeholder], so a bracket never
 * reaches the screen ("hide the line" in the copy's placeholder tables). Source tags
 * such as [NHS] are not placeholders and stay. Returns '' when nothing is left.
 */
export function dropUnfilled(text: string): string {
  const kept = (text.match(SENTENCE) ?? []).filter((part) => !/\[[^\]]*\]/.test(part.replace(SOURCE_TAG, '')));
  return kept.join('').trim();
}

/**
 * fill() for text shown as whole sentences: a value that opens a sentence starts with a
 * capital letter, and any sentence left with an unfilled placeholder is dropped.
 */
export function fillOrDrop(template: string, vars: Vars): string {
  const filled = template.replace(/\[([^\]]+)\]/g, (whole, name: string, at: number) => {
    const v = vars[name];
    if (v === undefined || v === null || String(v).trim() === '') return whole;
    const value = String(v);
    const opensSentence = /(?:^|[.!?]["'\u201d\u2019)]*\s+)["'\u201c\u2018(]*$/.test(template.slice(0, at));
    return opensSentence ? value.charAt(0).toUpperCase() + value.slice(1) : value;
  });
  return dropUnfilled(filled);
}

/** Removes "(pause)" and "(pause 3s)" markers for on-screen reading. */
export function stripPauses(text: string): string {
  return text.replace(/\s?\(pause(?: \d+s)?\)/g, '').trim();
}

/**
 * The Home reasons strip: two reasons, one reason, or hidden when there are none.
 * Returns null when the strip should be hidden.
 */
export function reasonsStrip(reasons: readonly string[], two: string, one: string): string | null {
  const r = reasons.map((x) => x.trim()).filter(Boolean);
  if (r.length >= 2) return fill(two, { 'reason 1': r[0], 'reason 2': r[1] });
  if (r.length === 1) return fill(one, { 'reason 1': r[0] });
  return null;
}
