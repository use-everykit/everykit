import { createElement } from 'react';

import { directionOf, wordClusters } from '../wordClusters';

describe('wordClusters', () => {
  it('keeps a comma on the line of the control before it', () => {
    const control = createElement('input');
    const clusters = wordClusters(['Wake me at ', control, ', then go']);
    expect(clusters.map(({ parts }) => parts.length)).toEqual([1, 1, 1, 2, 1, 1]);
    expect(clusters[3]).toEqual({
      parts: [{ control }, { text: ',', phrase: ', then go' }],
      hasSpace: true,
    });
    expect(clusters.at(-1)?.hasSpace).toBe(false);
  });
});

describe('directionOf', () => {
  it('goes by the first letter', () => {
    expect(directionOf('2 لتر حليب, milk')).toBe('rtl');
    expect(directionOf('« Réveille-moi')).toBe('ltr');
    expect(directionOf('07:00')).toBeUndefined();
  });
});
