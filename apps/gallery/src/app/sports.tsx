import { useState, type FC } from 'react';

import { Answer, Bracket, MatchScore, Standings, useToast } from '@everykit/ui';

import { Page, Section } from '@/components';
import { homeText, sportsText, useFormats, useText } from '@/i18n';

type Coming = 'no' | 'late' | 'yes';
type Capital = 'sydney' | 'canberra' | 'melbourne' | 'perth';

const TEAMS = [
  { id: 'hillside', played: 14, goalDifference: 19, points: 33 },
  { id: 'harbour', played: 14, goalDifference: 11, points: 30 },
  { id: 'marsh', played: 13, goalDifference: 2, points: 21 },
  { id: 'quarry', played: 14, goalDifference: -17, points: 8 },
] as const;

const Match: FC = () => {
  const { match, league } = useText(sportsText);

  return (
    <MatchScore
      minute={67}
      home={{
        name: league.harbour,
        score: 2,
        goals: [
          { minute: 12, player: match.maja },
          { minute: 61, player: match.aya },
        ],
      }}
      away={{ name: league.hillside, score: 1, goals: [{ minute: 40, player: match.tess }] }}
    />
  );
};

const ChessCup: FC = () => {
  const { players, ...text } = useText(sportsText);
  const { farid, greta, tomas, wen } = players;

  return (
    <Bracket
      label={text.chessCup}
      rounds={[
        {
          title: text.semiFinals,
          matches: [
            {
              id: 'first',
              sides: [
                { name: farid, score: 3, won: true },
                { name: greta, score: 1 },
              ],
            },
            {
              id: 'second',
              sides: [
                { name: tomas, score: 2 },
                { name: wen, score: 3, won: true },
              ],
            },
          ],
        },
        {
          title: text.final,
          matches: [
            {
              id: 'final',
              sides: [
                { name: wen, score: 3, won: true },
                { name: farid, score: 0 },
              ],
            },
          ],
        },
      ]}
    />
  );
};

const TennisCup: FC = () => {
  const { players, ...text } = useText(sportsText);
  const { ines, paul, yuki, omar, lotte, sam, dario, nkechi, open } = players;
  const { day } = useFormats();
  const showToast = useToast();

  return (
    <Bracket
      label={text.tennisCup}
      rounds={[
        {
          title: text.quarterFinals,
          matches: [
            {
              id: 'q1',
              sides: [
                { name: ines, score: 3, won: true },
                { name: paul, score: 0 },
              ],
            },
            {
              id: 'q2',
              sides: [
                { name: yuki, score: 1 },
                { name: omar, score: 3, won: true },
              ],
            },
            {
              id: 'q3',
              sides: [
                { name: lotte, score: 3, won: true },
                { name: sam, score: 2 },
              ],
            },
            { id: 'q4', sides: [{ name: dario }, { name: nkechi }] },
          ],
        },
        {
          title: text.semiFinals,
          matches: [
            {
              id: 's1',
              sides: [
                { name: ines, score: 2 },
                { name: omar, score: 3, won: true },
              ],
            },
            { id: 's2', sides: [{ name: lotte }, { name: open }] },
          ],
        },
        {
          title: text.finalOn(day('2027-05-09')),
          matches: [{ id: 'f', sides: [{ name: omar }, { name: open }] }],
        },
      ]}
      onPressMatch={() => showToast(text.opensMatch)}
    />
  );
};

const Training: FC = () => {
  const { training: text } = useText(sportsText);
  const [answer, setAnswer] = useState<Coming | undefined>(undefined);

  return (
    <Answer
      question={text.question}
      options={[
        { value: 'no', label: text.no.label, reply: { icon: 'x', ...text.no.reply } },
        { value: 'late', label: text.late.label, reply: { icon: 'clock', ...text.late.reply } },
        { value: 'yes', label: text.yes.label, reply: { icon: 'check', ...text.yes.reply } },
      ]}
      suggested="yes"
      value={answer}
      onChange={setAnswer}
    />
  );
};

const Quiz: FC = () => {
  const { quiz: text } = useText(sportsText);
  const [answer, setAnswer] = useState<Capital | undefined>(undefined);
  const right = { icon: 'check', tone: 'good', ...text.right } as const;
  const wrong = { icon: 'x', tone: 'bad', ...text.wrong } as const;

  return (
    <Answer
      question={text.question}
      options={[
        { value: 'sydney', label: text.sydney, reply: wrong },
        { value: 'canberra', label: text.canberra, reply: right },
        { value: 'melbourne', label: text.melbourne, reply: wrong },
        { value: 'perth', label: text.perth, reply: wrong },
      ]}
      value={answer}
      onChange={setAnswer}
      final
    />
  );
};

const SportsScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(sportsText);

  return (
    <Page title={pages.sports}>
      <Section title={text.match.title}>
        <Match />
      </Section>
      <Section title={text.league.title}>
        <Standings
          label={text.league.title}
          teams={TEAMS.map((team) => ({ ...team, name: text.league[team.id] }))}
          promote={1}
          relegate={1}
          highlight="harbour"
        />
      </Section>
      <Section title={text.bracket}>
        <ChessCup />
      </Section>
      <Section title={text.openBracket}>
        <TennisCup />
      </Section>
      <Section title={text.training.title}>
        <Training />
      </Section>
      <Section title={text.quiz.title}>
        <Quiz />
      </Section>
    </Page>
  );
};

export { SportsScreen as default };
