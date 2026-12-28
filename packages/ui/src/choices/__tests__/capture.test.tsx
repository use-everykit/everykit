import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { contrast, toOklch } from '../../theme';
import { ColorMixer } from '../ColorMixer';
import { closestTextSize } from '../TextSizePicker';

const WHITE = '#ffffff';

interface MixerProps {
  readonly start: string;
  readonly onChange: (color: string) => void;
}

const Mixer: FC<MixerProps> = ({ start, onChange }) => {
  const [color, setColor] = useState<string>(start);
  return (
    <ColorMixer
      value={color}
      onChange={(next) => {
        setColor(next);
        onChange(next);
      }}
      against={WHITE}
      sample="Saturday bread"
    />
  );
};

const step = async (name: string, actionName: 'increment' | 'decrement'): Promise<void> => {
  await fireEvent(screen.getByRole('slider', { name }), 'accessibilityAction', {
    nativeEvent: { actionName },
  });
};

describe('ColorMixer', () => {
  it('darkens a color until white text can be read', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(<Mixer start="#d9955b" onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Fix it' }));
    expect(contrast(onChange.mock.lastCall?.[0] ?? WHITE, WHITE)).toBeGreaterThanOrEqual(4.5);
    expect(screen.queryByRole('button', { name: 'Fix it' })).toBeNull();
  });

  it('keeps the hue while the color is gray', async () => {
    await render(<Mixer start="#777777" onChange={jest.fn<void, [string]>()} />);
    const start = Math.round((toOklch('#777777').hue + 360) % 360);
    await step('Hue', 'increment');
    await step('Hue', 'increment');
    expect(screen.getByRole('slider', { name: 'Hue' })).toHaveAccessibilityValue({
      now: start + 2,
    });
  });
});

describe('closestTextSize', () => {
  it.each([
    [0.85, 1],
    [1.3, 1.35],
    [2, 1.7],
  ])('starts a phone at %s with %s', (system, size) => {
    expect(closestTextSize(system)).toBe(size);
  });
});
