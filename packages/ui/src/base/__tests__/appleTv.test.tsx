import './asAppleTv';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { FocusArea } from '../FocusArea';
import { Pressable } from '../Pressable';

describe('On an Apple TV', () => {
  it('rings what the remote is on, and nothing else', async () => {
    await render(<Pressable aria-label="Play" style={{ borderRadius: 4 }} />);
    expect(screen.getByLabelText('Play')).not.toHaveStyle({ outlineWidth: 3 });

    await fireEvent(screen.getByLabelText('Play'), 'focus', { nativeEvent: { target: 7 } });
    expect(screen.getByLabelText('Play')).toHaveStyle({ outlineWidth: 3, borderRadius: 4 });

    await fireEvent(screen.getByLabelText('Play'), 'blur');
    expect(screen.getByLabelText('Play')).not.toHaveStyle({ outlineWidth: 3 });
  });

  it('raises the ring without a zIndex, which would take the view out and lose the focus', async () => {
    await render(<Pressable aria-label="Play" />);
    await fireEvent(screen.getByLabelText('Play'), 'focus', { nativeEvent: { target: 7 } });
    expect(screen.getByLabelText('Play')).toHaveStyle({ outlineWidth: 3 });
    expect(screen.getByLabelText('Play')).not.toHaveStyle({ zIndex: 1 });
  });

  it('passes the focus of an area on to what is inside', async () => {
    await render(<FocusArea testID="area" />);
    expect(screen.getByTestId('area')).toHaveProp('autoFocus', true);
    expect(screen.getByTestId('area')).toHaveProp('isTVSelectable', true);
  });
});
