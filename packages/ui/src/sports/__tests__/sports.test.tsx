import { fireEvent, render, screen } from '@testing-library/react-native';

import { Answer } from '../Answer';
import { Bracket, type CupRound } from '../Bracket';
import { MatchScore } from '../MatchScore';
import { Standings, type LeagueTeam } from '../Standings';

describe('MatchScore', () => {
  it('reads the goals of both teams in the order they fell', async () => {
    await render(
      <MatchScore
        minute={67}
        home={{
          name: 'Harbour End',
          score: 2,
          goals: [
            { minute: 12, player: 'Maja Kowal' },
            { minute: 61, player: 'Aya Sato' },
          ],
        }}
        away={{ name: 'Hillside', score: 1, goals: [{ minute: 40, player: 'Tess Bright' }] }}
      />,
    );
    expect(screen.getByLabelText('Minute 67 of 90, goals at 12, 40 and 61')).toBeOnTheScreen();
    expect(screen.getByLabelText('2 to 1')).toBeOnTheScreen();
  });
});

describe('Standings', () => {
  it('marks the teams at both ends', async () => {
    const team = (name: string, points: number): LeagueTeam => ({
      id: name,
      name,
      played: 14,
      goalDifference: points - 20,
      points,
    });
    await render(
      <Standings
        label="League"
        promote={1}
        relegate={1}
        teams={[team('Hillside', 33), team('Marsh End', 20), team('Quarry FC', 8)]}
      />,
    );
    for (const row of [
      '1. Hillside, Played: 14, Goals: +13, Points: 33, Goes up',
      '2. Marsh End, Played: 14, Goals: 0, Points: 20',
      '3. Quarry FC, Played: 14, Goals: −12, Points: 8, Goes down',
    ]) {
      expect(screen.getByLabelText(row)).toBeOnTheScreen();
    }
  });
});

describe('Bracket', () => {
  it('names the winner of the final, once there is one', async () => {
    const onPressMatch = jest.fn<void, [string]>();
    const final = (won: boolean): readonly CupRound[] => [
      {
        title: 'Final',
        matches: [
          {
            id: 'final',
            sides: [
              { name: 'Wen', score: 3, won },
              { name: 'Farid', score: 0 },
            ],
          },
        ],
      },
    ];
    await render(<Bracket label="Cup" rounds={final(false)} onPressMatch={onPressMatch} />);
    expect(screen.queryByText('Wen wins the cup')).toBeNull();
    await screen.rerender(<Bracket label="Cup" rounds={final(true)} onPressMatch={onPressMatch} />);
    expect(screen.getByText('Wen wins the cup')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Wen 3, Farid 0' }));
    expect(onPressMatch).toHaveBeenCalledWith('final');
  });
});

describe('Answer', () => {
  const options = [
    { value: 'no', label: 'No', reply: { icon: 'x', title: 'You are out' } },
    { value: 'yes', label: 'Yes', reply: { icon: 'check', title: 'You are going' } },
  ] as const;

  it('takes an answer back', async () => {
    const onChange = jest.fn<void, ['no' | 'yes' | undefined]>();
    await render(<Answer question="Coming?" options={options} value="yes" onChange={onChange} />);
    expect(screen.getByText('You are going')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));
    expect(onChange).toHaveBeenCalledWith(undefined);
  });

  it('keeps a final answer', async () => {
    const onChange = jest.fn<void, ['no' | 'yes' | undefined]>();
    await render(
      <Answer question="Coming?" options={options} value="no" onChange={onChange} final />,
    );
    expect(screen.queryByRole('button')).toBeNull();
  });
});
