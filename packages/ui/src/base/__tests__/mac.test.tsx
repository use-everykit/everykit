import './asMac';

import { fireEvent, render, screen } from '@testing-library/react-native';
import { type FC } from 'react';
import { Text, View, type ViewStyle } from 'react-native';

import { claimKeys, ringInside } from '../macKeys';
import { Pressable } from '../Pressable';
import { useArrows } from '../useArrows';

const ring: ViewStyle = ringInside({ canvas: '#ffffff', primary: '#4a1942' });
const onArrow = jest.fn<boolean, [string]>(() => true);

const Slider: FC = () => {
  const { keyProps, ring } = useArrows(onArrow);
  return <View {...keyProps} accessible role="slider" aria-label="Volume" style={ring} />;
};

describe('On the Mac', () => {
  it('draws a ring inside a button that has the keyboard', async () => {
    await render(
      <Pressable role="button">
        <Text>Save</Text>
      </Pressable>,
    );
    const button = screen.getByRole('button');

    await fireEvent(button, 'focus');
    expect(button).toHaveStyle({ boxShadow: ring.boxShadow });

    await fireEvent(button, 'blur');
    expect(button).not.toHaveStyle({ boxShadow: ring.boxShadow });
  });

  it('gives the arrow keys to a slider, and keeps them from the page', async () => {
    await render(<Slider />);
    const slider = screen.getByRole('slider');

    await fireEvent(slider, 'keyDown', { nativeEvent: { key: 'ArrowRight' } });
    expect(onArrow).toHaveBeenCalledWith('ArrowRight');
    expect(slider).toHaveProp('keyDownEvents', expect.arrayContaining([{ key: 'ArrowRight' }]));

    await fireEvent(slider, 'focus');
    expect(slider).toHaveStyle({ outlineStyle: 'solid' });
  });

  it('claims the keys by name', () => {
    expect(claimKeys('Escape')).toEqual({ keyDownEvents: [{ key: 'Escape' }] });
  });
});
