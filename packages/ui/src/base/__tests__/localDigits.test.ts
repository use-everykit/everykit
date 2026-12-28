import { englishLabels, isolate, verbatim } from '../../theme';
import { localizeDigits, localizeTexts } from '../localDigits';

const ARAB: string = 'ar-SY-u-nu-arab';

describe('localizeDigits', () => {
  it('writes numbers with the digits of the locale', () => {
    expect(localizeDigits('3 من 12', ARAB)).toBe('٣ من ١٢');
    expect(localizeDigits('50%', ARAB)).toBe('٥٠٪');
    expect(localizeDigits('14:30', 'fa')).toBe('۱۴:۳۰');
    expect(localizeDigits('3 of 12', 'en-GB')).toBe('3 of 12');
  });

  it('knows a decimal point from the one in a version', () => {
    expect(localizeDigits('€1,250.50', ARAB)).toBe('€١٬٢٥٠٫٥٠');
    expect(localizeDigits('2.4.1', ARAB)).toBe('٢.٤.١');
  });

  it('passes over what machines read', () => {
    const phone = verbatim('+31 6 1234 5678');
    expect(localizeDigits(`غرفة 4، ${phone}`, ARAB)).toBe(`غرفة ٤، ${phone}`);
  });
});

describe('localizeTexts', () => {
  it('reaches texts, lists and functions', () => {
    const texts = {
      page: (page: number): string => `Page ${page}`,
      steps: ['Step 1', { last: '2' }],
    };
    const { page, steps } = localizeTexts(texts, ARAB);

    expect(page(24)).toBe('Page ٢٤');
    expect(steps).toEqual(['Step ١', { last: '٢' }]);
  });

  it('keeps a list a list', () => {
    expect(localizeTexts(['Day 1', 'Day 2'], ARAB)).toEqual(['Day ١', 'Day ٢']);
  });

  it('leaves the digits of a name to the app', () => {
    const { signOutDevice, codeIs, addItem } = localizeTexts(englishLabels, ARAB);

    expect(signOutDevice('Pixel 9')).toBe(`Sign out ${isolate('Pixel 9')}`);
    expect(codeIs('4711')).toContain('4711');
    expect(addItem('salt')).toBe('Add salt');
  });

  it('gives back the same texts when there is nothing to change', () => {
    expect(localizeTexts(englishLabels, 'en')).toBe(englishLabels);
  });
});
