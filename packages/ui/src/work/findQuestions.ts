import { plainText } from '../base';
import { type FoldOutItem } from '../content';

/** Those that have every word of the query in the question or in its answer. */
const findQuestions = <Value extends string>(
  questions: readonly FoldOutItem<Value>[],
  query: string,
): readonly FoldOutItem<Value>[] => {
  const words = plainText(query)
    .split(/\s+/)
    .filter((word) => word !== '');
  if (words.length === 0) return questions;
  return questions.filter(({ title, text }) => {
    const plain = plainText(`${title} ${text}`);
    return words.every((word) => plain.includes(word));
  });
};

export { findQuestions };
