import { render, screen } from '@testing-library/react-native';
import { type FC } from 'react';
import { Text } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';

import { type Direction } from '../../theme';
import { PageDirection } from '../PageDirection';
import { useInsets } from '../useInsets';

const CAMERA_LEFT = { top: 0, right: 0, bottom: 21, left: 47 };

const Sides: FC = () => {
  const { start, end, bottom } = useInsets();
  return <Text>{`${start} ${end} ${bottom}`}</Text>;
};

const renderSides = async (direction: Direction): Promise<void> => {
  await render(
    <SafeAreaInsetsContext value={CAMERA_LEFT}>
      <PageDirection direction={direction}>
        <Sides />
      </PageDirection>
    </SafeAreaInsetsContext>,
  );
};

describe('useInsets', () => {
  it('is zero without a provider', async () => {
    await render(<Sides />);
    expect(screen.getByText('0 0 0')).toBeOnTheScreen();
  });

  it('puts the camera at the start from left to right', async () => {
    await renderSides('ltr');
    expect(screen.getByText('47 0 21')).toBeOnTheScreen();
  });

  it('puts the camera at the end from right to left', async () => {
    await renderSides('rtl');
    expect(screen.getByText('0 47 21')).toBeOnTheScreen();
  });
});
