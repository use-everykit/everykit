import { render, screen } from '@testing-library/react-native';
import { type FC } from 'react';
import { View, type ViewStyle } from 'react-native';

import { Card } from '../../content';
import { Group } from '../Group';
import { usePlaceStyle } from '../place';

const Part: FC<{ readonly name: string }> = ({ name }) => (
  <View testID={name} style={usePlaceStyle()} />
);

/** Clockwise from the first corner, like the CSS shorthand. */
const corners = (
  topStart: number,
  topEnd: number,
  bottomEnd: number,
  bottomStart: number,
): ViewStyle => ({
  borderTopStartRadius: topStart,
  borderTopEndRadius: topEnd,
  borderBottomEndRadius: bottomEnd,
  borderBottomStartRadius: bottomStart,
});

describe('Group', () => {
  it('rounds every corner of a part on its own', async () => {
    await render(<Part name="only" />);
    expect(screen.getByTestId('only')).toHaveStyle(corners(17, 17, 17, 17));
  });

  it('rounds the outside of a column', async () => {
    await render(
      <Group>
        <Part name="first" />
        <Part name="middle" />
        <Part name="last" />
      </Group>,
    );
    expect(screen.getByTestId('first')).toHaveStyle(corners(17, 17, 4, 4));
    expect(screen.getByTestId('middle')).toHaveStyle(corners(4, 4, 4, 4));
    expect(screen.getByTestId('last')).toHaveStyle(corners(4, 4, 17, 17));
  });

  it('counts only the parts that show', async () => {
    const isShown: boolean = false;
    await render(
      <Group direction="row">
        <Part name="first" />
        <Part name="last" />
        {isShown && <Part name="hidden" />}
      </Group>,
    );
    expect(screen.getByTestId('first')).toHaveStyle(corners(17, 4, 4, 17));
    expect(screen.getByTestId('last')).toHaveStyle(corners(4, 17, 17, 4));
  });

  it('treats a row inside a column as part of the same shape', async () => {
    await render(
      <Group>
        <Part name="top" />
        <Group direction="row">
          <Part name="left" />
          <Part name="right" />
        </Group>
      </Group>,
    );
    expect(screen.getByTestId('left')).toHaveStyle(corners(4, 4, 4, 17));
    expect(screen.getByTestId('right')).toHaveStyle(corners(4, 4, 17, 4));
  });

  it('does not reach into a card', async () => {
    await render(
      <Group>
        <Card>
          <Part name="inside" />
        </Card>
        <Part name="below" />
      </Group>,
    );
    expect(screen.getByTestId('inside')).toHaveStyle(corners(17, 17, 17, 17));
  });
});
