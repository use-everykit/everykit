import { initials } from '../Avatar';

describe('initials', () => {
  it.each([
    ['Ana Sofia Reis', 'AR'],
    ['  Omar ', 'O'],
    ['ليلى حداد', 'ل\u200cح'],
    ['ليلى', 'ل'],
    ['سارة Vos', 'سV'],
    ['', ''],
  ])('of "%s" are "%s"', (name, expected) => {
    expect(initials(name)).toBe(expected);
  });
});
