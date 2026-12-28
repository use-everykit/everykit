import { Platform } from 'react-native';

import { androidLineHeight } from '../androidLineHeight';

const runOnAndroid = (version: number): void => {
  jest.replaceProperty(Platform, 'OS', 'android');
  jest.spyOn(Platform, 'Version', 'get').mockReturnValue(version);
};

describe('androidLineHeight', () => {
  afterEach(() => jest.restoreAllMocks());

  it('asks for more where Android would enlarge the line less than its letters', () => {
    runOnAndroid(35);

    // Android turns 17 into 20.9 and has to turn the result into 24 / 17 of that.
    expect(androidLineHeight(24, 17, 1.3)).toBeCloseTo(29.18, 1);
    expect(androidLineHeight(24, 17, 2)).toBeCloseTo(33.32, 1);
  });

  it('stops where the letters stop growing', () => {
    runOnAndroid(35);

    expect(androidLineHeight(45, 41, 2, 1)).toBeLessThan(45);
    expect(androidLineHeight(24, 17, 1.3, 1.1)).toBeCloseTo(24, 0);
  });

  it('changes nothing for text of the usual size', () => {
    runOnAndroid(35);
    expect(androidLineHeight(24, 17, 1)).toBe(24);
  });

  it('changes nothing where all sizes grow alike', () => {
    expect(androidLineHeight(24, 17, 1.3)).toBe(24);
    runOnAndroid(33);
    expect(androidLineHeight(24, 17, 1.3)).toBe(24);
  });
});
