import { useState } from 'react';

import {
  editText,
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
} from './styledText';

/** What a `RichTextField` and its `FormatBar` share. */
interface RichTextEditor {
  readonly value: readonly TextBlock[];
  /** The marks of the selection, or those that the next letter gets. */
  readonly marks: readonly TextMark[];
  /** Undefined when the selected lines differ. */
  readonly kind: BlockKind | undefined;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
  readonly type: (text: string) => void;
  readonly select: (range: TextRange) => void;
  readonly toggleMark: (mark: TextMark) => void;
  /** Turns the selected lines into this kind, or back into plain text. */
  readonly toggleKind: (kind: BlockKind) => void;
  readonly undo: () => void;
  readonly redo: () => void;
}

interface History {
  readonly past: readonly (readonly TextBlock[])[];
  readonly future: readonly (readonly TextBlock[])[];
  /** While a word is being typed. It is undone as a whole. */
  readonly isInWord: boolean;
}

/** Marks that were picked without a selection, for what is typed next at that place. */
interface NextMarks {
  readonly at: number;
  readonly marks: Marks;
}

const NO_HISTORY: History = { past: [], future: [], isInWord: false };
const MAX_STEPS: number = 100;

const isLetter = ({ inserted, removed }: Edit): boolean => removed === 0 && /^\S$/.test(inserted);

const useRichText = (
  value: readonly TextBlock[],
  onChange: (value: readonly TextBlock[]) => void,
): RichTextEditor => {
  const [selected, setSelected] = useState<TextRange>({ start: 0, end: 0 });
  const [nextMarks, setNextMarks] = useState<NextMarks | undefined>(undefined);
  const [{ past, future, isInWord }, setHistory] = useState<History>(NO_HISTORY);

  const { length } = plainTextOf(value);
  const range: TextRange = {
    start: Math.min(selected.start, length),
    end: Math.min(selected.end, length),
  };
  const isCaret = range.start === range.end;
  const picked = isCaret && nextMarks?.at === range.start ? nextMarks.marks : undefined;
  const marks = picked ?? marksIn(value, range);
  const kind = kindIn(value, range);

  const change = (next: readonly TextBlock[], isTypingWord: boolean): void => {
    setHistory({
      past: isTypingWord && isInWord ? past : [...past.slice(1 - MAX_STEPS), value],
      future: [],
      isInWord: isTypingWord,
    });
    onChange(next);
  };

  const goTo = (next: readonly TextBlock[], history: History): void => {
    // Inputs put the caret behind text that did not come from the keyboard.
    const end = plainTextOf(next).length;
    setSelected({ start: end, end });
    setNextMarks(undefined);
    setHistory(history);
    onChange(next);
  };

  return {
    value,
    marks,
    kind,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    type: (text): void => {
      const edit = editText(value, text, range.start, picked);
      setSelected({ start: edit.caret, end: edit.caret });
      setNextMarks(undefined);
      change(edit.blocks, isLetter(edit));
    },
    select: setSelected,
    toggleMark: (mark): void => {
      const isOn = !marks.includes(mark);
      if (isCaret) setNextMarks({ at: range.start, marks: withMark(marks, mark, isOn) });
      else change(setMark(value, range, mark, isOn), false);
    },
    toggleKind: (next): void => change(setKind(value, range, next === kind ? 'text' : next), false),
    undo: (): void => {
      const before = past.at(-1);
      if (before === undefined) return;
      goTo(before, { past: past.slice(0, -1), future: [value, ...future], isInWord: false });
    },
    redo: (): void => {
      const [after, ...later] = future;
      if (after === undefined) return;
      goTo(after, { past: [...past, value], future: later, isInWord: false });
    },
  };
};

export { useRichText, type RichTextEditor };
