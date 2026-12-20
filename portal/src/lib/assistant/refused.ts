/** The answer when the API refuses a question (it then sends no text), in the page language. Shared by
 * the Worker and the widget (which shows it in the visitor's browser language, see visitor-language.ts); no imports, so
 * the Worker bundle gets only these lines. */
const REFUSED: Record<string, string> = {
  en: 'I can’t help with that. Feel free to ask me something else.',
  de: 'Dabei kann ich nicht helfen. Frag mich gern etwas anderes.',
  ja: 'その質問にはお手伝いできません。ほかのことなら気軽に聞いてください。',
  es: 'No puedo ayudarte con eso. Pregúntame otra cosa si quieres.',
  uk: 'З цим я не можу допомогти. Запитай мене про щось інше.',
  it: 'Non posso aiutarti con questo. Chiedimi pure qualcos’altro.',
  fr: 'Je ne peux pas t’aider avec ça. N’hésite pas à me poser une autre question.',
  nl: 'Daar kan ik niet mee helpen. Vraag me gerust iets anders.',
};
export const refusedText = (locale: string) => REFUSED[locale.slice(0, 2)] ?? REFUSED.en;
