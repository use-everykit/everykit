import { fitToScript, scriptOf } from '../script';

const title = { fontSize: 28, lineHeight: 33, letterSpacing: -1 };

describe('fitToScript', () => {
  it('leaves Latin letters as they are', () => {
    expect(fitToScript(title, scriptOf('en-GB'))).toBeUndefined();
    expect(fitToScript(title, scriptOf('arn'))).toBeUndefined();
  });

  it('gives Arabic letters taller lines without space between them', () => {
    const fit = { lineHeight: 42, letterSpacing: 0 };

    expect(fitToScript(title, scriptOf('ar'))).toEqual(fit);
    expect(fitToScript(title, scriptOf('ar-LB-u-nu-arab'))).toEqual(fit);
    expect(fitToScript([title, { lineHeight: 50 }], scriptOf('fa'))).toEqual({
      ...fit,
      lineHeight: 50,
    });
  });

  it('follows the line height of the font', () => {
    expect(fitToScript(title, scriptOf('ur', 2.2))?.lineHeight).toBe(62);
    expect(fitToScript(title, scriptOf('th', 1.4))).toEqual({ lineHeight: 40, letterSpacing: -1 });
  });
});
