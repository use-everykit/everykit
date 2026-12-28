import { Platform } from 'react-native';

/** Arabic letters that have a shape for a letter after them. */
const JOINS_NEXT: RegExp = /[ئبتثجحخسشصضطظعغفقكلمنهيپچکگی]\p{M}*$/u;
const JOINS_PREVIOUS: RegExp = /^[آأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهويىپچژکگی]/u;

const JOINER: string = '\u200d';

/**
 * Splits a word for a change of weight. Android shapes each weight on its own, which would take
 * joined letters apart. Apple shapes them together, but takes the joiner from another font when
 * Cairo has none, and that breaks the word.
 */
const splitJoined = (
  text: string,
  start: number,
  end: number,
): readonly [string, string, string] => {
  const pieces = [text.slice(0, start), text.slice(start, end), text.slice(end)] as const;
  const isJoined = (left: string, right: string): boolean =>
    Platform.OS === 'android' && JOINS_NEXT.test(left) && JOINS_PREVIOUS.test(right);
  const before = isJoined(pieces[0], pieces[1]) ? JOINER : '';
  const after = isJoined(pieces[1], pieces[2]) ? JOINER : '';
  return [pieces[0] + before, before + pieces[1] + after, after + pieces[2]];
};

export { splitJoined };
