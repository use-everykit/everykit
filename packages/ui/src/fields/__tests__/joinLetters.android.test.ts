import { Platform } from 'react-native';

import { splitJoined } from '../joinLetters';

describe('splitJoined on Android', () => {
  beforeEach(() => {
    jest.replaceProperty(Platform, 'OS', 'android');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('keeps the letters of a word joined on both sides', () => {
    expect(splitJoined('مازن', 0, 1)).toEqual(['', 'م\u200d', '\u200dازن']);
    expect(splitJoined('للحساء', 1, 3)).toEqual(['ل\u200d', '\u200dلح\u200d', '\u200dساء']);
  });

  it('adds nothing after a letter that never joins, or in other scripts', () => {
    expect(splitJoined('دار', 0, 1)).toEqual(['', 'د', 'ار']);
    expect(splitJoined('زبدة', 0, 2)).toEqual(['', 'زب\u200d', '\u200dدة']);
    expect(splitJoined('butter', 0, 3)).toEqual(['', 'but', 'ter']);
  });
});
