import { splitJoined } from '../joinLetters';

describe('splitJoined', () => {
  it('only cuts the word, as Apple joins the letters by itself', () => {
    expect(splitJoined('مازن', 0, 1)).toEqual(['', 'م', 'ازن']);
    expect(splitJoined('للحساء', 1, 3)).toEqual(['ل', 'لح', 'ساء']);
  });
});
