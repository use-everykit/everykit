const MARKED: RegExp = /^[\u2066-\u2068][^\u2069]*\u2069$/;

/** Such as ٦° or +٢, which would run from left to right for want of a letter. */
const ARABIC_NUMBER: RegExp = /^[^\p{L}]*[٠-٩][^\p{L}]*$/u;

/** Keeps a sign between two isolated texts in place, as Apple's text engine sometimes swaps the texts. */
const RTL_MARK: string = '\u200f';

/** Keeps the order of a name, an amount or a time inside a sentence that runs the other way. */
const isolate = (text: string): string => {
  if (MARKED.test(text)) return text;
  return `${ARABIC_NUMBER.test(text) ? '\u2067' : '\u2068'}${text}\u2069`;
};

/**
 * For text that machines read or people copy, such as a phone number, a web address or a code.
 * It runs from left to right and keeps its digits in every language.
 */
const verbatim = (text: string): string => `\u2066${text}\u2069`;

export { isolate, RTL_MARK, verbatim };
