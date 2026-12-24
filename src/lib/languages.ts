export const LANGS = ["en", "it"] as const;
export type Lang = (typeof LANGS)[number];

/** The language of a page of the site, which has these two only. */
export function asLang(lang: string): Lang {
  const found = LANGS.find((known) => known === lang);
  if (!found) throw new Error(`The blog has no language "${lang}"`);
  return found;
}
