import { editText, kindIn, marksIn, plainTextOf, setKind, setMark } from '../styledText';

const REPORT = [{ spans: [{ text: 'We were ' }, { text: 'two down', marks: ['bold'] as const }] }];

describe('editText', () => {
  it('keeps the marks of the words around a change', () => {
    const { blocks, caret } = editText(REPORT, 'We were soon two down', 8);
    expect(blocks).toEqual([
      { spans: [{ text: 'We were soon ' }, { text: 'two down', marks: ['bold'] }] },
    ]);
    expect(caret).toBe(13);
  });

  it('goes on in the style of the letter before the caret', () => {
    const { blocks } = editText(REPORT, 'We were two down!', 16);
    expect(blocks[0]?.spans[1]).toEqual({ text: 'two down!', marks: ['bold'] });
  });

  it('takes the marks that were picked for the next letter', () => {
    const { blocks } = editText(REPORT, 'We were two down!', 16, []);
    expect(blocks[0]?.spans[2]).toEqual({ text: '!' });
  });

  it('puts a repeated letter where the caret was', () => {
    const word = [{ spans: [{ text: 'al' }, { text: 'l', marks: ['italic'] as const }] }];
    expect(editText(word, 'alll', 2).blocks).toEqual([
      { spans: [{ text: 'all' }, { text: 'l', marks: ['italic'] }] },
    ]);
  });

  it('keeps the marks when the caret is out of date', () => {
    const { blocks } = editText(REPORT, 'We were two down.', 0);
    expect(blocks[0]?.spans[0]).toEqual({ text: 'We were ' });
  });

  it('keeps emoji whole', () => {
    const { blocks } = editText(REPORT, 'We were two down \u{1F327}', 16);
    expect(plainTextOf(blocks)).toBe('We were two down \u{1F327}');
    expect(blocks[0]?.spans).toHaveLength(2);
  });
});

describe('lists', () => {
  const list = [{ kind: 'bullet' as const, spans: [{ text: 'Boots' }] }];

  it('goes on after a new line and ends on an empty one', () => {
    const second = editText(list, 'Boots\n', 5).blocks;
    expect(second.map(({ kind }) => kind)).toEqual(['bullet', 'bullet']);
    const third = editText(second, 'Boots\n\n', 6).blocks;
    expect(third.map(({ kind }) => kind)).toEqual(['bullet', undefined, undefined]);
  });

  it('joins two lines into one of the first kind', () => {
    const lines = [...list, { kind: 'heading' as const, spans: [{ text: 'Shin pads' }] }];
    expect(editText(lines, 'BootsShin pads', 6).blocks).toEqual([
      { kind: 'bullet', spans: [{ text: 'BootsShin pads' }] },
    ]);
  });

  it('changes only the selected lines', () => {
    const lines = ['Boots', 'Socks', 'Water'].map((text) => ({ spans: [{ text }] }));
    const next = setKind(lines, { start: 7, end: 13 }, 'number');
    expect(next.map(({ kind }) => kind)).toEqual([undefined, 'number', 'number']);
    expect(kindIn(next, { start: 0, end: 13 })).toBeUndefined();
    expect(kindIn(next, { start: 7, end: 7 })).toBe('number');
  });
});

describe('marks', () => {
  it('counts a mark only when all of the selection has it', () => {
    expect(marksIn(REPORT, { start: 9, end: 12 })).toEqual(['bold']);
    expect(marksIn(REPORT, { start: 4, end: 12 })).toEqual([]);
  });

  it('merges neighbors that look the same again', () => {
    const plain = setMark(REPORT, { start: 0, end: 16 }, 'bold', false);
    expect(plain).toEqual([{ spans: [{ text: 'We were two down' }] }]);
  });
});
