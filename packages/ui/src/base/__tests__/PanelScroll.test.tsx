import { fireEvent, render, screen } from '@testing-library/react-native';
import { Platform } from 'react-native';

import { PanelScroll } from '../PanelScroll';

const measure = async (room: number, needed: number): Promise<void> => {
  const panel = screen.getByTestId('panel');
  await fireEvent(panel, 'layout', { nativeEvent: { layout: { height: room } } });
  await fireEvent(panel, 'contentSizeChange', 300, needed);
};

describe('PanelScroll', () => {
  afterEach(() => jest.restoreAllMocks());

  it('scrolls on a phone', async () => {
    await render(<PanelScroll testID="panel" />);
    await measure(200, 120);
    expect(screen.getByTestId('panel')).toHaveProp('scrollEnabled', true);
  });

  it('scrolls on a TV only while there is more than fits', async () => {
    jest.spyOn(Platform, 'isTV', 'get').mockReturnValue(true);
    await render(<PanelScroll testID="panel" />);
    await measure(200.4, 200.6);
    expect(screen.getByTestId('panel')).toHaveProp('scrollEnabled', false);

    await measure(200, 340);
    expect(screen.getByTestId('panel')).toHaveProp('scrollEnabled', true);
  });
});
