import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { type RadioOption } from '../../choices';
import { Departures } from '../Departures';
import { DishList } from '../DishList';
import { EventPass } from '../EventPass';
import { FloorPlan } from '../FloorPlan';
import { ForecastRange } from '../ForecastRange';
import { GiftCard } from '../GiftCard';
import { Itinerary } from '../Itinerary';
import { Panes } from '../Panes';
import { RouteField } from '../RouteField';
import { StayCard } from '../StayCard';
import { type FloorTable } from '../TableDrawing';
import { TideChart } from '../TideChart';
import { WalletStack } from '../WalletStack';
import { WeatherNow } from '../WeatherNow';
import { ZoneOverlap } from '../ZoneOverlap';

const layOut = async (testID: string, width: number): Promise<void> => {
  await fireEvent(screen.getByTestId(testID), 'layout', {
    nativeEvent: { layout: { x: 0, y: 0, width, height: 300 } },
  });
};

describe('EventPass', () => {
  const tickets = ['Seat 11', 'Seat 12'].map((place) => ({
    id: place,
    place,
    code: { bars: [1, 1, 1] },
  }));

  it('turns to the next ticket and stops at the last one', async () => {
    const onChange = jest.fn<void, [number]>();
    const pass = { title: 'Choir', detail: 'Friday', tickets, onChange };
    await render(<EventPass {...pass} value={0} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Previous ticket' }));
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'Next ticket' }));
    expect(onChange).toHaveBeenCalledWith(1);
    await screen.rerender(<EventPass {...pass} value={1} />);
    expect(screen.getByLabelText('Code to scan, Seat 12')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Next ticket' })).toBeDisabled();
  });

  it('has nothing to turn with one ticket', async () => {
    await render(
      <EventPass
        title="Choir"
        detail="Friday"
        tickets={tickets.slice(0, 1)}
        value={0}
        onChange={jest.fn<void, [number]>()}
      />,
    );
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('WalletStack', () => {
  it('shows the number of the front card only', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <WalletStack
        label="Cards"
        value="bank"
        onChange={onChange}
        cards={[
          { id: 'bank', name: 'Bank', icon: 'card', detail: 'Debit', number: '4471' },
          { id: 'gym', name: 'Gym', icon: 'mountain', detail: '7 visits', number: 'June' },
        ]}
      />,
    );
    expect(screen.getByText('4471')).toBeOnTheScreen();
    expect(screen.queryByText('June')).toBeNull();
    expect(screen.getAllByRole('radio').at(-1)).toBeChecked();
    await fireEvent.press(screen.getByRole('radio', { name: 'Gym' }));
    expect(onChange).toHaveBeenCalledWith('gym');
  });
});

describe('Departures', () => {
  it('says what changed in place of the usual words', async () => {
    const onPressRow = jest.fn<void, [string]>();
    const usual = { detail: 'Stops at Zwolle', track: '5' };
    await render(
      <Departures
        label="Utrecht"
        onPressRow={onPressRow}
        rows={[
          { id: 'a', time: '23:55', expected: '00:07', to: 'Rotterdam', ...usual },
          { id: 'b', time: '16:15', to: 'Den Haag', isCancelled: true, ...usual },
        ]}
      />,
    );
    expect(screen.getByText('12 minutes late')).toBeOnTheScreen();
    expect(screen.queryByText('Stops at Zwolle')).toBeNull();
    const cancelled = screen.getByRole('button', { name: /Den Haag, Not running$/ });
    await fireEvent.press(cancelled);
    expect(onPressRow).toHaveBeenCalledWith('b');
  });
});

describe('Itinerary', () => {
  it('opens the stops of a ride, and leaves a walk alone', async () => {
    await render(
      <Itinerary
        stops={[
          {
            id: 'a',
            time: '12:04',
            name: 'Home',
            legs: [
              { icon: 'walk', text: 'Walk 4 minutes' },
              { icon: 'tram', line: 'Tram 22', text: '2 stops', via: ['Carmo', 'Batalha'] },
            ],
          },
          { id: 'b', time: '12:26', name: 'Pier' },
        ]}
      />,
    );
    expect(screen.queryByText('Carmo, Batalha')).toBeNull();
    await fireEvent.press(screen.getByRole('button'));
    expect(screen.getByText('Carmo, Batalha')).toBeOnTheScreen();
  });
});

describe('StayCard', () => {
  it('counts the nights and hides the door code until it is asked for', async () => {
    await render(
      <StayCard
        name="Casa do Farol"
        detail="Room 12"
        picture={null}
        from="2027-01-30"
        until="2027-02-02"
        arriveFrom="15:00"
        leaveBy="11:00"
        doorCode="5082"
        onDirections={jest.fn<void, []>()}
      />,
    );
    expect(screen.getByText('3 nights')).toBeOnTheScreen();
    expect(screen.queryByText('Code 5082')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Door code' }));
    expect(screen.getByText('Code 5082')).toBeOnTheScreen();
  });
});

describe('GiftCard', () => {
  it('says until when it can be spent', async () => {
    const gift = {
      amount: 25,
      currency: 'EUR',
      shop: 'Books',
      from: 'Callum',
      code: 'FERN',
      onCopy: jest.fn<void, []>(),
    };
    await render(<GiftCard {...gift} />);
    expect(screen.getByText('No end date')).toBeOnTheScreen();
    await screen.rerender(<GiftCard {...gift} until="2028-03-31" />);
    expect(screen.getByText(/^Valid until .*2028/)).toBeOnTheScreen();
  });
});

describe('WeatherNow', () => {
  it('shows the chosen hour, and the first one when the choice is gone', async () => {
    const onChange = jest.fn<void, [string]>();
    const weather = {
      place: 'Bergen',
      onChange,
      hours: [
        { time: '13:00', degrees: 6, icon: 'rain', text: 'Rain' },
        { time: '14:00', degrees: -1, icon: 'snow', text: 'Wet snow' },
      ],
    } as const;
    await render(<WeatherNow {...weather} value="09:00" />);
    expect(screen.getByText('Bergen now')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('radio', { name: /Wet snow/ }));
    expect(onChange).toHaveBeenCalledWith('14:00');
    await screen.rerender(<WeatherNow {...weather} value="14:00" />);
    expect(screen.getByText('Wet snow')).toBeOnTheScreen();
    expect(screen.getAllByText(/−1°/)).toHaveLength(2);
  });
});

describe('ForecastRange', () => {
  it('reads a day with its lowest and highest temperature', async () => {
    await render(
      <ForecastRange
        today="2027-01-08"
        days={[
          { day: '2027-01-08', low: 0, high: 7, icon: 'rain', text: 'Rain' },
          { day: '2027-01-09', low: -3, high: 2, icon: 'snow', text: 'Snow' },
        ]}
      />,
    );
    expect(screen.getByLabelText(/^Today, Rain, .*0°.* to .*7°/)).toBeOnTheScreen();
    expect(screen.getByLabelText(/^Saturday, Snow, .*−3°.* to .*2°/)).toBeOnTheScreen();
  });
});

describe('TideChart', () => {
  it('says which way the water goes, and moves by ten minutes', async () => {
    const onChange = jest.fn<void, [string]>();
    const tide = {
      turns: [
        { time: '03:12', height: 3.3 },
        { time: '09:24', height: 0.7 },
      ],
      onChange,
    };
    await render(<TideChart {...tide} value="06:00" />);
    expect(screen.getByText(/going out, low water at 9:24/)).toBeOnTheScreen();
    await fireEvent(screen.getByRole('slider'), 'accessibilityAction', {
      nativeEvent: { actionName: 'increment' },
    });
    expect(onChange).toHaveBeenCalledWith('06:10');
    await screen.rerender(<TideChart {...tide} value="12:00" />);
    expect(screen.getByText(/coming in$/)).toBeOnTheScreen();
  });
});

describe('ZoneOverlap', () => {
  it('names the people who are not at work', async () => {
    const zones = {
      label: 'Hour in Porto',
      home: 'Europe/Lisbon',
      day: '2027-01-12',
      onChange: jest.fn<void, [number]>(),
      people: [
        { id: 'i', name: 'Ines', place: 'Porto', timeZone: 'Europe/Lisbon' },
        { id: 'k', name: 'Kenji', place: 'Osaka', timeZone: 'Asia/Tokyo' },
      ],
    };
    await render(<ZoneOverlap {...zones} value={9} />);
    expect(screen.getByText('Everyone is at work')).toBeOnTheScreen();
    await screen.rerender(<ZoneOverlap {...zones} value={12} />);
    expect(screen.getByText('Outside working hours for Kenji')).toBeOnTheScreen();
  });
});

describe('RouteField', () => {
  const options: readonly RadioOption<'lviv' | 'krakow' | 'berlin' | 'opole'>[] = [
    { value: 'lviv', label: 'Lviv' },
    { value: 'krakow', label: 'Kraków' },
    { value: 'berlin', label: 'Berlin' },
    { value: 'opole', label: 'Opole' },
  ];
  const route = ['lviv', 'krakow', 'berlin'] as const;

  it('swaps the ends and takes a stop out', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    await render(<RouteField options={options} value={route} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Swap' }));
    expect(onChange).toHaveBeenLastCalledWith(['berlin', 'krakow', 'lviv']);
    await fireEvent.press(screen.getByRole('button', { name: 'Remove Kraków' }));
    expect(onChange).toHaveBeenLastCalledWith(['lviv', 'berlin']);
  });

  it('puts a new stop before the end and offers only places that are free', async () => {
    const onChange = jest.fn<void, [readonly string[]]>();
    await render(<RouteField options={options} value={route} onChange={onChange} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Add a stop' }));
    expect(screen.getAllByRole('radio')).toHaveLength(1);
    await fireEvent.press(screen.getByRole('radio', { name: 'Opole' }));
    expect(onChange).toHaveBeenCalledWith(['lviv', 'krakow', 'opole', 'berlin']);
  });

  it('is full at the largest number of stops', async () => {
    await render(
      <RouteField
        options={options}
        value={route}
        max={3}
        onChange={jest.fn<void, [readonly string[]]>()}
      />,
    );
    expect(screen.getByRole('button', { name: 'Add a stop' })).toBeDisabled();
  });
});

describe('FloorPlan', () => {
  const table: FloorTable = {
    id: 'a',
    name: '1',
    chairs: 2,
    x: 0.2,
    y: 0.2,
    detail: 'by the window',
  };

  it('offers only free tables with enough chairs', async () => {
    const onChange = jest.fn<void, [string]>();
    await render(
      <FloorPlan
        label="Table"
        party={3}
        value={undefined}
        onChange={onChange}
        tables={[
          table,
          { ...table, id: 'b', name: '2', chairs: 4 },
          { ...table, id: 'c', name: '3', chairs: 4, isTaken: true },
        ]}
      />,
    );
    await fireEvent(screen.getByLabelText('Table'), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, width: 353, height: 320 } },
    });
    expect(screen.getByRole('radio', { name: 'Table 1, 2 chairs, by the window' })).toBeDisabled();
    expect(
      screen.getByRole('radio', { name: 'Table 3, 4 chairs, by the window, Taken' }),
    ).toBeDisabled();
    await fireEvent.press(screen.getByRole('radio', { name: 'Table 2, 4 chairs, by the window' }));
    expect(onChange).toHaveBeenCalledWith('b');
  });
});

describe('DishList', () => {
  it('counts a dish up from nothing and keeps the others', async () => {
    const onChange = jest.fn<void, [Readonly<Record<string, number>>]>();
    await render(
      <DishList
        currency="EUR"
        value={{ eel: 2 }}
        onChange={onChange}
        sections={[
          {
            title: 'To start',
            dishes: [
              { id: 'leek', name: 'Burnt leek', price: 9 },
              { id: 'eel', name: 'Smoked eel', price: 12 },
              { id: 'soup', name: 'Soup', price: 7, isSoldOut: true },
            ],
          },
        ]}
      />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Add Burnt leek' }));
    expect(onChange).toHaveBeenLastCalledWith({ eel: 2, leek: 1 });
    await fireEvent.press(screen.getByRole('button', { name: 'Smoked eel: Less' }));
    expect(onChange).toHaveBeenLastCalledWith({ eel: 1 });
    expect(screen.queryByRole('button', { name: 'Add Soup' })).toBeNull();
  });
});

describe('Panes', () => {
  const panes = {
    title: 'Repairs',
    list: <Text>Dripping tap</Text>,
    empty: <Text>Pick one</Text>,
    testID: 'panes',
  };

  it('shows one side on a phone, with a way back', async () => {
    const onBack = jest.fn<void, []>();
    await render(<Panes {...panes} onBack={onBack} />);
    await layOut('panes', 353);
    expect(screen.getByText('Dripping tap')).toBeOnTheScreen();
    expect(screen.queryByText('Pick one')).toBeNull();
    await screen.rerender(<Panes {...panes} onBack={onBack} detail={<Text>Since May</Text>} />);
    expect(screen.queryByText('Dripping tap')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Repairs' }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('shows both on a tablet', async () => {
    const onBack = jest.fn<void, []>();
    await render(<Panes {...panes} onBack={onBack} />);
    await layOut('panes', 1400);
    expect(screen.getByText('Pick one')).toBeOnTheScreen();
    await screen.rerender(<Panes {...panes} onBack={onBack} detail={<Text>Since May</Text>} />);
    expect(screen.getByText('Dripping tap')).toBeOnTheScreen();
    expect(screen.getByText('Since May')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
