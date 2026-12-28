import { fireEvent, render, screen } from '@testing-library/react-native';

import { Checkbox } from '../Checkbox';
import { Chips } from '../Chips';
import { RadioGroup } from '../RadioGroup';
import { Stepper } from '../Stepper';
import { Switch } from '../Switch';

describe('Checkbox', () => {
  it('becomes checked when it was mixed', async () => {
    const onChange = jest.fn<void, [boolean]>();
    await render(
      <Checkbox checked="mixed" onChange={onChange}>
        All orders
      </Checkbox>,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'All orders', checked: 'mixed' }));
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe('Switch', () => {
  it('does nothing while disabled', async () => {
    const onChange = jest.fn<void, [boolean]>();
    await render(
      <Switch value={false} onChange={onChange} disabled>
        Notify me
      </Switch>,
    );
    await fireEvent.press(screen.getByRole('switch', { name: 'Notify me' }));
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('RadioGroup', () => {
  it('reports the option that was pressed', async () => {
    const onChange = jest.fn<void, ['post' | 'pickup']>();
    await render(
      <RadioGroup
        label="Delivery"
        value="post"
        onChange={onChange}
        options={[
          { value: 'post', label: 'By post', detail: '3 days' },
          { value: 'pickup', label: 'Pick it up' },
        ]}
      />,
    );
    expect(screen.getByRole('radio', { name: 'By post, 3 days', checked: true })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('radio', { name: 'Pick it up' }));
    expect(onChange).toHaveBeenCalledWith('pickup');
  });
});

describe('Chips', () => {
  it('adds and removes without touching the others', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    await render(
      <Chips
        label="Filters"
        value={['new']}
        onChange={onChange}
        options={[
          { value: 'new', label: 'New' },
          { value: 'sale', label: 'On sale' },
        ]}
      />,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'On sale' }));
    expect(onChange).toHaveBeenLastCalledWith(['new', 'sale']);
    await fireEvent.press(screen.getByRole('checkbox', { name: 'New' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});

describe('Stepper', () => {
  it('stops at its limits', async () => {
    const onChange = jest.fn<void, [number]>();
    await render(<Stepper label="Cups" value={8} min={1} max={10} step={5} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Cups: More' }));
    expect(onChange).toHaveBeenLastCalledWith(10);
    await fireEvent.press(screen.getByRole('button', { name: 'Cups: Less' }));
    expect(onChange).toHaveBeenLastCalledWith(3);
  });
});
