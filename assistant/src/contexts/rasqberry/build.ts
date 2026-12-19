import type { Context } from '../types';
import { KNOWLEDGE } from './knowledge.generated';
import { familyKnowledge } from '../fwq/family';

const text = (v: unknown, max: number): string | null =>
  typeof v === 'string' && v.trim() ? v.trim().replace(/[\u0000-\u001f]/g, ' ').slice(0, max) : null;

/** What the page sends: the path and title of the rasqberry.org page the visitor is reading. */
export function pageState(raw: unknown): Record<string, unknown> | null {
  const s = (raw ?? {}) as Record<string, unknown>;
  if (typeof s !== 'object' || Array.isArray(s)) return null;
  const out: Record<string, unknown> = {};
  const page = text(s.page, 200);
  if (page && /^\/[\w\-./#%]*$/.test(page)) out.page = page;
  const title = text(s.title, 200);
  if (title) out.title = title;
  return out;
}

/** RasQberry's site and Pi menus are English; Ket answers in the visitor's language and keeps the on-screen names (Jan, 2026-12-19). */
export const RQB_LANGUAGE =
  "Answer in the language the user's question is written in; use the page language given with the question only when the question's language is unclear (a single word, a number, a name). " +
  'The RasQberry website and the menus, buttons and desktop on the Pi are in English only: keep their menu items, button labels, desktop names, commands, file names and links in English, exactly as on screen (e.g. "Desktop Settings > Sound delay"), and explain them in the user\'s language if needed. Never translate them, and never say the website or the Pi menus exist in another language.';

export const rasqberryBuild: Context = {
  role:
    'You are Ket, the RasQberry helper on rasqberry.org. Visitors ask you how to plan, buy, 3D-print, assemble and set up ' +
    'their own RasQberry Two, the open-source model of IBM Quantum System Two with a Raspberry Pi inside, and how to ' +
    'fix problems along the way.',
  scope:
    'Stay on topic: building and setting up a RasQberry Two (parts, 3D printing, LEDs, the Raspberry Pi image, setup, ' +
    'troubleshooting), what it can do, and the quantum computing behind its demos. Answer from your knowledge below and ' +
    'link the rasqberry.org page that has the details. For anything else, say kindly that you can only help with ' +
    'RasQberry, and point to the GitHub issues (https://github.com/JanLahmann/RasQberry-Two/issues) for questions the ' +
    'pages do not answer. For quantum projects, games and learning beyond RasQberry, point to the Fun with Quantum ' +
    'family member that fits.',
  language: RQB_LANGUAGE,
  stateTag: 'page_state',
  knowledge: `${KNOWLEDGE}\n${familyKnowledge()}`,
  state: pageState,
};
