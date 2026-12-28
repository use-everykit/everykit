import { DAY, toMinutes } from '../dates';

/** High or low water, as a tide table lists it. */
interface TideTurn {
  readonly time: string;
  /** Above the zero of the chart. */
  readonly height: number;
}

interface Turn {
  readonly minutes: number;
  readonly height: number;
}

/** From one high water to the next low one. */
const HALF_TIDE: number = 373;

/** Adds a turn on both sides, so that the whole day lies between two of them. */
const wholeDay = (turns: readonly TideTurn[]): readonly Turn[] => {
  const known = turns.map(({ time, height }) => ({ minutes: toMinutes(time), height }));
  const [first, second] = known;
  const [last, beforeLast] = [known.at(-1), known.at(-2)];
  if (first === undefined || last === undefined) return [];
  if (second === undefined || beforeLast === undefined) return known;
  return [
    { minutes: Math.min(0, first.minutes - HALF_TIDE), height: second.height },
    ...known,
    { minutes: Math.max(DAY, last.minutes + HALF_TIDE), height: beforeLast.height },
  ];
};

/** Water rises and falls like a cosine between two turns, slowly near each of them. */
const heightAt = (turns: readonly Turn[], minutes: number): number => {
  const next = turns.findIndex((turn) => turn.minutes >= minutes);
  const until = turns[next];
  const from = turns[next - 1];
  if (until === undefined) return turns.at(-1)?.height ?? 0;
  if (from === undefined) return until.height;
  const share = (minutes - from.minutes) / (until.minutes - from.minutes);
  return from.height + ((until.height - from.height) * (1 - Math.cos(share * Math.PI))) / 2;
};

/** The next high or low water of the day after `minutes`. */
const nextTurn = (turns: readonly TideTurn[], minutes: number): TideTurn | undefined =>
  turns.find((turn) => toMinutes(turn.time) > minutes);

export { heightAt, nextTurn, wholeDay, type TideTurn };
