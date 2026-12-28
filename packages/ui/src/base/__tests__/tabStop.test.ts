import { tabStop } from '../radioKeys';

const SIZES = [{ value: 'small' }, { value: 'large' }];

describe('tabStop', () => {
  it('is what is chosen, or else the first one', () => {
    expect(tabStop(SIZES, 'large')).toBe('large');
    expect(tabStop(SIZES, undefined)).toBe('small');
    expect(tabStop(SIZES, 'gone')).toBe('small');
    expect(tabStop([], undefined)).toBeUndefined();
  });
});
