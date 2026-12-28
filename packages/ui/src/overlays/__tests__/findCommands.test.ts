import { findCommands, foldCommands } from '../findCommands';

const commands = [
  'New appointment',
  'Find a patient',
  'Print today',
  'Appointments',
  'Café list',
].map((label) => ({ label }));
const found = (query: string): readonly string[] =>
  findCommands(foldCommands(commands), query).map(({ label }) => label);

describe('findCommands', () => {
  it('keeps everything while nothing is typed', () => {
    expect(found('  ')).toHaveLength(commands.length);
  });

  it('puts a name that starts with the query first', () => {
    expect(found('app')).toEqual(['Appointments', 'New appointment']);
  });

  it('takes the words in any order and without accents', () => {
    expect(found('to pr')).toEqual(['Print today']);
    expect(found('cafe')).toEqual(['Café list']);
  });

  it('looks at the keywords, after the names', () => {
    const parts = [{ label: 'Dialog', keywords: 'modal popup' }, { label: 'Modal page' }];
    expect(findCommands(foldCommands(parts), 'modal').map(({ label }) => label)).toEqual([
      'Modal page',
      'Dialog',
    ]);
  });

  it('does not look inside words', () => {
    expect(found('rint')).toEqual([]);
  });
});
