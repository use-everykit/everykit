import { type CatalogGroup } from './types';

const sports: CatalogGroup = {
  slug: 'sports',
  title: 'Sports',
  icon: 'trophy',
  summary: 'Scores, league tables, cup rounds and quiz questions.',
  entries: {
    MatchScore: {
      summary: 'The live score of a match, with the minute it is in and who scored when.',
      keywords: 'scoreboard live score soccer football game goals',
    },
    Standings: {
      summary: 'A league table with games played, goals and points, and who goes up or down.',
      keywords: 'league table ranking points teams promotion relegation',
    },
    Bracket: {
      summary: 'A tournament bracket from the first round to the final, with the scores so far.',
      keywords: 'tournament bracket knockout playoffs cup rounds',
    },
    Answer: {
      summary: 'A question with a few answers and a reply to each, for invitations and quizzes.',
      keywords: 'quiz question rsvp poll invitation multiple choice',
    },
  },
};

export { sports };
