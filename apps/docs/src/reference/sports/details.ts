import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  MatchScore: {
    notes: [
      '`minute` does not run on its own. Pass a new one as the match goes on.',
      '`score` is not counted from `goals`, so keep both up to date.',
      'Filled dots on the time bar are goals of the home team, empty ones those of the other.',
    ],
    related: ['Standings', 'Bracket', 'Countdown'],
    props: {
      home: 'The team that plays at home. It stands first.',
      away: 'The visiting team.',
    },
  },
  Standings: {
    notes: [
      'It does not sort. Leagues break ties in different ways, so pass the teams in the right order.',
      'The arrows for `promote` and `relegate` are explained below the table.',
      'With little room, games and goals go below the name of the team.',
    ],
    related: ['MatchScore', 'Leaderboard', 'Table'],
    props: { label: 'Names the table for screen readers. It is not visible.' },
  },
  Bracket: {
    notes: [
      'It scrolls sideways when the rounds do not fit.',
      'Once a side of the last match has `won`, the winner of the cup shows below.',
      'For matches that are not decided yet, write what you know, such as "Winner of match 2".',
    ],
    related: ['MatchScore', 'Standings'],
    props: {
      label: 'Names the tournament for screen readers. It is not visible.',
      onPressMatch: 'Makes the matches pressable. Gets the id of the match.',
    },
  },
  Answer: {
    notes: [
      'Up to three answers stand next to each other when there is room. More than that go below each other.',
      'The reply takes the place of the question, with a button to undo it.',
      'In a quiz, set `final` and give the wrong answers a reply with the `bad` tone.',
    ],
    related: ['ChatPoll', 'RadioGroup', 'ScoreScale'],
    props: {
      question: 'Shows above the answers.',
      options: 'The answers. Each has a `reply` that shows once it is chosen.',
      value: 'The answer that was given, or `undefined` before there is one.',
    },
  },
};

export { details };
