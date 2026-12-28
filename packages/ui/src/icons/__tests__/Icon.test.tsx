import { render, screen } from '@testing-library/react-native';

import { Icon } from '../Icon';

describe('Icon', () => {
  it('is hidden from screen readers without a label', async () => {
    await render(<Icon name="trash" />);
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('is read aloud with one', async () => {
    await render(<Icon name="trash" label="Deleted" />);
    expect(screen.getByRole('img', { name: 'Deleted' })).toBeOnTheScreen();
  });
});
