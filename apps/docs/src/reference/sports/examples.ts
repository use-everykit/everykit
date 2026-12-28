import { type FC } from 'react';

import { AnswerExample } from './AnswerExample';
import { BracketExample } from './BracketExample';
import { MatchScoreExample } from './MatchScoreExample';
import { StandingsExample } from './StandingsExample';

const examples: Readonly<Record<string, FC>> = {
  MatchScore: MatchScoreExample,
  Standings: StandingsExample,
  Bracket: BracketExample,
  Answer: AnswerExample,
};

export { examples };
