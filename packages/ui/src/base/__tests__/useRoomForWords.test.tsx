import { renderHook } from '@testing-library/react-native';
import { type FC, type PropsWithChildren } from 'react';

import { FontScaleContext } from '../../theme';
import { useRoomForWords } from '../useRoomForWords';

const LargeText: FC<PropsWithChildren> = ({ children }) => (
  <FontScaleContext value={2}>{children}</FontScaleContext>
);

describe('useRoomForWords', () => {
  it('grows with the text, but not for what is fixed', async () => {
    const { result } = await renderHook(() => useRoomForWords(100, 54), { wrapper: LargeText });

    expect(result.current).toEqual({ flexGrow: 1, flexBasis: 254, maxWidth: '100%' });
  });
});
