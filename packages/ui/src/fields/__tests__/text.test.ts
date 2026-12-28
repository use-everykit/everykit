import { arabicLabels, englishLabels } from '../../theme';
import { addressLayout } from '../addressLayout';
import { formatFileSize } from '../fileSize';
import { insertMention, mentionBefore } from '../mention';
import { passwordLevel } from '../password';
import { strokePath } from '../signature';

describe('mentionBefore', () => {
  it('finds the name in front of the caret', () => {
    expect(mentionBefore('Thanks @mi, see you', 10)).toBe('mi');
    expect(mentionBefore('@', 1)).toBe('');
  });

  it('ignores an email address and a name that is finished', () => {
    expect(mentionBefore('ana@mail', 8)).toBeUndefined();
    expect(mentionBefore('@Milan is', 9)).toBeUndefined();
  });
});

it('puts a name in the middle of a message', () => {
  expect(insertMention('Ask @mi about it', 7, 'Milan Horvat')).toEqual({
    text: 'Ask @Milan Horvat about it',
    caret: 18,
  });
});

describe('passwordLevel', () => {
  it('grows with the length', () => {
    expect(['', 'plum', 'plumtea', 'plumteapot', 'plumteapot-green'].map(passwordLevel)).toEqual([
      0, 0, 2, 3, 4,
    ]);
  });

  it('does not fall for a repeated letter or a common word', () => {
    expect(passwordLevel('aaaaaaaaaaaaaaaa')).toBe(0);
    expect(passwordLevel('password-of-mine')).toBe(1);
  });
});

it('shows a file size in the largest unit that fits', () => {
  expect(formatFileSize(640, 'en', englishLabels.fileSizes)).toBe('640 B');
  expect(formatFileSize(1_240_000, 'en', englishLabels.fileSizes)).toBe('1.2 MB');
  expect(formatFileSize(1_240_000, 'de', englishLabels.fileSizes)).toBe('1,2 MB');
  expect(formatFileSize(1_240_000, 'ar-SY-u-nu-arab', arabicLabels.fileSizes)).toBe('١٫٢ م.ب');
});

it('asks for the postcode before the town, except where it comes last', () => {
  expect(addressLayout('PT')).toEqual([['street'], ['postcode', 'town']]);
  expect(addressLayout('US').at(-1)).toEqual(['region', 'postcode']);
});

describe('strokePath', () => {
  it('draws a tap as a dot', () => {
    expect(strokePath([{ x: 5, y: 8 }])).toBe('M5 8h0.1');
  });

  it('ends at the last point', () => {
    const stroke = [
      { x: 0, y: 0 },
      { x: 10, y: 0 },
      { x: 20, y: 10 },
    ];
    expect(strokePath(stroke)).toBe('M0 0Q10 0 15 5Q20 10 20 10');
  });
});
