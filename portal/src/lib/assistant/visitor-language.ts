/**
 * The visitor's browser language for the embedded box's own messages (errors, limits, a refusal), on sites whose
 * pages are English (rasqberry.org, the Pi). It stays in the browser: requests keep the page's locale, so the
 * privacy notes stay true (Jan, 2026-12-20).
 */
import { ASSISTANT_TEXTS, type AssistantTexts } from './i18n';
import { isLocale, type Locale } from '../qcoin/i18n';

/** The first of the browser's languages the box speaks; undefined when that is English (or none is). */
export function visitorLanguage(languages: readonly string[]): Locale | undefined {
  const l = languages.map((x) => x.slice(0, 2).toLowerCase()).find(isLocale);
  return l === 'en' ? undefined : l;
}

const ERRORS = ['errRate', 'errBusy', 'errNetwork'] as const;

/** The error texts in that language, but only those a context left at the shared English wording (its own stay). */
export function localErrors(texts: Partial<AssistantTexts>, shared: Pick<AssistantTexts, (typeof ERRORS)[number]>, lang: Locale): Partial<AssistantTexts> {
  return Object.fromEntries(ERRORS.filter((k) => texts[k] === shared[k]).map((k) => [k, ASSISTANT_TEXTS[lang][k]]));
}
