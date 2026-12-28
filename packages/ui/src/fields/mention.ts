/** What is typed after the @ in front of the caret, or undefined when there is none. */
const mentionBefore = (text: string, caret: number): string | undefined =>
  /(?:^|\s)@([\p{L}\p{M}]*)$/u.exec(text.slice(0, caret))?.[1];

interface Mentioned {
  readonly text: string;
  readonly caret: number;
}

const insertMention = (text: string, caret: number, name: string): Mentioned => {
  const typed = mentionBefore(text, caret) ?? '';
  const before = text.slice(0, caret - typed.length);
  const after = text.slice(caret).trimStart();
  return { text: `${before}${name} ${after}`, caret: before.length + name.length + 1 };
};

export { insertMention, mentionBefore, type Mentioned };
