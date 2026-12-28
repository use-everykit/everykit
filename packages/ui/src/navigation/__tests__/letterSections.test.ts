import { letterSections } from '../letterSections';

const lettersOf = (names: readonly string[], locale: string): readonly string[] =>
  letterSections(names, (name) => name, locale).map(({ letter }) => letter);

describe('letterSections', () => {
  it('sorts the names and groups them by first letter', () => {
    expect(letterSections(['Olu', 'aiko', 'Abebe'], (name) => name, 'en')).toEqual([
      { letter: 'A', data: ['Abebe', 'aiko'] },
      { letter: 'O', data: ['Olu'] },
    ]);
  });

  it('follows the language for letters with marks', () => {
    expect(lettersOf(['Olsen', 'Östberg', 'Zorn'], 'de')).toEqual(['O', 'Z']);
    expect(lettersOf(['Olsen', 'Östberg', 'Zorn'], 'sv')).toEqual(['O', 'Z', 'Ö']);
  });

  it('puts names without a letter in front under one sign', () => {
    expect(lettersOf(['7 Seas', 'Ann', '24h Garage'], 'en')).toEqual(['#', 'A']);
  });
});
