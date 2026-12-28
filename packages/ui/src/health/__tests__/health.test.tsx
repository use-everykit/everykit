import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState, type FC } from 'react';

import { BodyMeasures } from '../BodyMeasures';
import { type BodySize, type UnitSystem } from '../bodySize';
import { DoseField, type DoseAmount } from '../DoseField';
import { LabResult } from '../LabResult';
import { NutritionLabel } from '../NutritionLabel';
import { SetTable } from '../SetTable';
import { type WorkoutSet } from '../workout';

const Squats: FC = () => {
  const [sets, setSets] = useState<readonly WorkoutSet[]>([
    { weight: 60, reps: 8, done: true },
    { weight: 80, reps: 5, done: false },
  ]);
  return <SetTable title="Squat" unit="kg" sets={sets} onChange={setSets} />;
};

const Body: FC = () => {
  const [units, setUnits] = useState<UnitSystem>('metric');
  const [size, setSize] = useState<BodySize>({ kg: 68, cm: 171 });
  return <BodyMeasures units={units} onUnitsChange={setUnits} value={size} onChange={setSize} />;
};

describe('SetTable', () => {
  it('counts only the sets that are done', async () => {
    await render(<Squats />);
    expect(screen.getByText('1 of 2 sets done, 480 kg lifted')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Set 2 done' }));
    expect(screen.getByText('2 of 2 sets done, 880 kg lifted')).toBeOnTheScreen();
  });

  it('keeps a decimal point while it is typed', async () => {
    await render(<Squats />);
    const weight = screen.getByLabelText('Weight, kg, set 1');
    await fireEvent.changeText(weight, '62.');
    expect(weight).toHaveDisplayValue('62.');
    await fireEvent.changeText(weight, '62.5');
    expect(screen.getByText('1 of 2 sets done, 500 kg lifted')).toBeOnTheScreen();
    await fireEvent.changeText(weight, '');
    expect(weight).toHaveDisplayValue('');
  });
});

describe('BodyMeasures', () => {
  it('keeps the size when the units change', async () => {
    await render(<Body />);
    await fireEvent.press(screen.getByRole('radio', { name: 'Pounds, feet' }));
    expect(screen.getByLabelText('Weight, pounds')).toHaveDisplayValue('150');
    expect(screen.getByLabelText('Height, feet')).toHaveDisplayValue('5');
    expect(screen.getByLabelText('Height, inches')).toHaveDisplayValue('7');
    await fireEvent.changeText(screen.getByLabelText('Height, inches'), '10');
    await fireEvent.press(screen.getByRole('radio', { name: 'Kilos, centimeters' }));
    expect(screen.getByLabelText('Height, centimeters')).toHaveDisplayValue('178');
    expect(screen.getByLabelText('Weight, kilos')).toHaveDisplayValue('68');
  });
});

describe('DoseField', () => {
  const onChange = jest.fn<void, [DoseAmount<'morning' | 'night'>]>();
  const times = [
    { value: 'morning', label: 'Morning' },
    { value: 'night', label: 'Night' },
  ] as const;

  it('warns above the most for a day', async () => {
    const value: DoseAmount<'morning' | 'night'> = { tablets: 2.5, times: ['morning', 'night'] };
    await render(<DoseField times={times} value={value} onChange={onChange} maxPerDay={4} />);
    expect(screen.getByRole('alert')).toHaveTextContent(
      '5 a day is over the limit of 4. Ask your pharmacist.',
    );
    await fireEvent.press(screen.getByRole('radio', { name: '1½ tablets' }));
    expect(onChange).toHaveBeenCalledWith({ ...value, tablets: 1.5 });
  });

  it('keeps at least one time of the day', async () => {
    onChange.mockClear();
    await render(
      <DoseField
        times={times}
        value={{ tablets: 1, times: ['night'] }}
        onChange={onChange}
        maxPerDay={4}
      />,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'Night' }));
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('LabResult', () => {
  it.each([
    [29, 'Below range'],
    [30, 'In range'],
    [200, 'In range'],
    [201, 'Above range'],
  ])('puts %i where it belongs', async (value, words) => {
    await render(
      <LabResult name="Ferritin" value={value} unit="µg/L" range={[30, 200]} scale={[0, 260]} />,
    );
    expect(screen.getByText(words)).toBeOnTheScreen();
  });
});

describe('NutritionLabel', () => {
  it('works out the portion and its part of the day', async () => {
    await render(
      <NutritionLabel
        title="Oat granola"
        value="bowl"
        onChange={jest.fn<void, [string]>()}
        portions={[{ value: 'bowl', label: 'One bowl, 45 g', size: 45 }]}
        facts={[
          { label: 'Energy', amount: 412, unit: 'kcal', daily: 2000 },
          { label: 'Fat', amount: 14.2, unit: 'g', daily: 70 },
        ]}
      />,
    );
    expect(screen.getByText('185 kcal')).toBeOnTheScreen();
    expect(screen.getByText('6.4 g')).toBeOnTheScreen();
    expect(screen.getAllByText('9%')).toHaveLength(2);
  });
});
