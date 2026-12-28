import { type ReactElement } from 'react';

interface Word {
  readonly text: string;
  /** All of the words around it, on the first one of them. */
  readonly phrase?: string;
}

interface Control {
  readonly control: ReactElement;
}

interface Cluster {
  /** Parts without a space between them, which stay on one line. */
  readonly parts: readonly (Word | Control)[];
  readonly hasSpace: boolean;
}

/** Splits text with controls in it at the places where a line may break. */
const wordClusters = (pieces: readonly (string | ReactElement)[]): readonly Cluster[] => {
  const clusters: { parts: (Word | Control)[]; hasSpace: boolean }[] = [];
  const add = (part: Word | Control): void => {
    const last = clusters.at(-1);
    if (last === undefined || last.hasSpace) clusters.push({ parts: [part], hasSpace: false });
    else last.parts.push(part);
  };

  for (const piece of pieces) {
    if (typeof piece !== 'string') {
      add({ control: piece });
      continue;
    }
    let isFirst = true;
    for (const token of piece.split(/(\s+)/)) {
      const last = clusters.at(-1);
      if (token === '') continue;
      if (token.trim() === '') {
        if (last !== undefined) last.hasSpace = true;
        continue;
      }
      add(isFirst ? { text: token, phrase: piece.trim() } : { text: token });
      isFirst = false;
    }
  }
  return clusters;
};

const LETTER: RegExp = /\p{L}/u;
const RTL_LETTER: RegExp = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/;

/** The way the words run, which is not always the way of the page. The first letter decides. */
const directionOf = (text: string): 'ltr' | 'rtl' | undefined => {
  const first = LETTER.exec(text)?.[0];
  if (first === undefined) return undefined;
  return RTL_LETTER.test(first) ? 'rtl' : 'ltr';
};

export { directionOf, wordClusters, type Cluster, type Word };
