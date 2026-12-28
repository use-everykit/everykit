type TextMark = 'bold' | 'italic' | 'underline' | 'strike';
type BlockKind = 'text' | 'heading' | 'bullet' | 'number';

interface TextSpan {
  readonly text: string;
  readonly marks?: readonly TextMark[];
}

/** One line of the text, without a line break in it. */
interface TextBlock {
  readonly kind?: BlockKind;
  readonly spans: readonly TextSpan[];
}

interface TextRange {
  readonly start: number;
  readonly end: number;
}

type Marks = readonly TextMark[];

/** The same text as one string, the way an input holds it, with the marks of every character. */
interface Draft {
  readonly text: string;
  readonly marks: readonly Marks[];
  readonly kinds: readonly BlockKind[];
}

interface Edit {
  readonly blocks: readonly TextBlock[];
  /** Where the caret is afterwards. */
  readonly caret: number;
  readonly inserted: string;
  readonly removed: number;
}

const MARKS: Marks = ['bold', 'italic', 'underline', 'strike'];
const PLAIN: Marks = [];

const toDraft = (blocks: readonly TextBlock[]): Draft => {
  const marks: Marks[] = [];
  const lines: string[] = [];
  blocks.forEach(({ spans }, line) => {
    if (line > 0) marks.push(PLAIN);
    for (const span of spans) {
      for (let index = 0; index < span.text.length; index += 1) marks.push(span.marks ?? PLAIN);
    }
    lines.push(spans.map(({ text }) => text).join(''));
  });
  const kinds = blocks.length === 0 ? ['text' as const] : blocks.map(({ kind = 'text' }) => kind);
  return { text: lines.join('\n'), marks, kinds };
};

const isSame = (one: Marks, two: Marks): boolean => one.join() === two.join();

const toSpans = (text: string, marks: readonly Marks[]): readonly TextSpan[] => {
  const spans: TextSpan[] = [];
  let from = 0;
  for (let index = 1; index <= text.length; index += 1) {
    const current = marks[from] ?? PLAIN;
    if (index < text.length && isSame(current, marks[index] ?? PLAIN)) continue;
    const piece = text.slice(from, index);
    spans.push(current.length === 0 ? { text: piece } : { text: piece, marks: current });
    from = index;
  }
  return spans;
};

const toBlocks = ({ text, marks, kinds }: Draft): readonly TextBlock[] => {
  let from = 0;
  return text.split('\n').map((line, index) => {
    const spans = toSpans(line, marks.slice(from, from + line.length));
    from += line.length + 1;
    const kind = kinds[index] ?? 'text';
    return kind === 'text' ? { spans } : { kind, spans };
  });
};

const plainTextOf = (blocks: readonly TextBlock[]): string =>
  blocks.map(({ spans }) => spans.map(({ text }) => text).join('')).join('\n');

const isStyled = (blocks: readonly TextBlock[]): boolean =>
  blocks.some(
    ({ kind = 'text', spans }) =>
      kind !== 'text' || spans.some(({ marks = PLAIN }) => marks.length > 0),
  );

const countLines = (text: string): number => text.split('\n').length - 1;

const sharedStart = (one: string, two: string, limit: number): number => {
  const most = Math.min(one.length, two.length, limit);
  let count = 0;
  while (count < most && one[count] === two[count]) count += 1;
  return count;
};

const sharedEnd = (one: string, two: string, limit: number): number => {
  let count = 0;
  while (count < limit && one[one.length - 1 - count] === two[two.length - 1 - count]) count += 1;
  return count;
};

interface Change {
  readonly start: number;
  readonly removed: number;
  readonly inserted: string;
}

const changeWithin = (before: string, after: string, limit: number): Change => {
  const start = sharedStart(before, after, limit);
  const end = sharedEnd(before, after, Math.min(before.length, after.length) - start);
  return {
    start,
    removed: before.length - start - end,
    inserted: after.slice(start, after.length - end),
  };
};

/** The caret tells which of two equal letters is the new one, unless it is out of date. */
const findChange = (before: string, after: string, caret: number): Change => {
  const smallest = changeWithin(before, after, Infinity);
  const atCaret = changeWithin(before, after, caret);
  return atCaret.inserted.length > smallest.inserted.length ? smallest : atCaret;
};

/** What a letter typed at `caret` looks like: the one before it, or the first one of the line. */
const marksAtCaret = ({ text, marks }: Draft, caret: number): Marks => {
  const isLineStart = caret === 0 || text[caret - 1] === '\n';
  return marks[isLineStart ? caret : caret - 1] ?? PLAIN;
};

const kindsAfter = (draft: Draft, { start, removed, inserted }: Change): readonly BlockKind[] => {
  const line = countLines(draft.text.slice(0, start));
  const kind = draft.kinds[line] ?? 'text';
  const removedLines = countLines(draft.text.slice(start, start + removed));
  const newLines = countLines(inserted);
  const isLineEmpty = draft.text.split('\n')[line] === '';
  // Enter on an empty line of a list ends the list.
  const ends = inserted === '\n' && isLineEmpty;
  const next = kind === 'heading' || ends ? 'text' : kind;
  return [
    ...draft.kinds.slice(0, line),
    ends ? 'text' : kind,
    ...Array.from({ length: newLines }, () => next),
    ...draft.kinds.slice(line + 1 + removedLines),
  ];
};

/** Carries the marks over to what the input holds now. */
const editText = (
  blocks: readonly TextBlock[],
  text: string,
  caret: number,
  typedMarks?: Marks,
): Edit => {
  const draft = toDraft(blocks);
  const change = findChange(draft.text, text, caret);
  const { start, removed, inserted } = change;
  const marks = typedMarks ?? marksAtCaret(draft, start);
  return {
    blocks: toBlocks({
      text,
      marks: [
        ...draft.marks.slice(0, start),
        ...Array.from({ length: inserted.length }, () => marks),
        ...draft.marks.slice(start + removed),
      ],
      kinds: kindsAfter(draft, change),
    }),
    caret: start + inserted.length,
    inserted,
    removed,
  };
};

const withMark = (marks: Marks, mark: TextMark, isOn: boolean): Marks =>
  MARKS.filter((name) => (name === mark ? isOn : marks.includes(name)));

/** The marks that all of the selected text has. */
const marksIn = (blocks: readonly TextBlock[], { start, end }: TextRange): Marks => {
  const draft = toDraft(blocks);
  if (start === end) return marksAtCaret(draft, start);
  const selected = draft.marks.slice(start, end).filter((_, at) => draft.text[start + at] !== '\n');
  return selected.length === 0
    ? PLAIN
    : MARKS.filter((mark) => selected.every((marks) => marks.includes(mark)));
};

const setMark = (
  blocks: readonly TextBlock[],
  { start, end }: TextRange,
  mark: TextMark,
  isOn: boolean,
): readonly TextBlock[] => {
  const draft = toDraft(blocks);
  const marks = draft.marks.map((marked, index) =>
    index >= start && index < end ? withMark(marked, mark, isOn) : marked,
  );
  return toBlocks({ ...draft, marks });
};

const linesIn = (text: string, { start, end }: TextRange): TextRange => ({
  start: countLines(text.slice(0, start)),
  end: countLines(text.slice(0, end)),
});

/** Undefined when the selected lines differ. */
const kindIn = (blocks: readonly TextBlock[], range: TextRange): BlockKind | undefined => {
  const lines = linesIn(plainTextOf(blocks), range);
  const kinds = new Set(
    blocks.slice(lines.start, lines.end + 1).map(({ kind = 'text' }): BlockKind => kind),
  );
  const [first = 'text'] = kinds;
  return kinds.size > 1 ? undefined : first;
};

const setKind = (
  blocks: readonly TextBlock[],
  range: TextRange,
  kind: BlockKind,
): readonly TextBlock[] => {
  const draft = toDraft(blocks);
  const lines = linesIn(draft.text, range);
  const kinds = draft.kinds.map((current, line) =>
    line >= lines.start && line <= lines.end ? kind : current,
  );
  return toBlocks({ ...draft, kinds });
};

export {
  editText,
  isStyled,
  kindIn,
  marksIn,
  plainTextOf,
  setKind,
  setMark,
  withMark,
  type BlockKind,
  type Edit,
  type Marks,
  type TextBlock,
  type TextMark,
  type TextRange,
  type TextSpan,
};
