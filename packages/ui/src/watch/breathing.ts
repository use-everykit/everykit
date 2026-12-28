type BreathStep = 'in' | 'hold' | 'out';

/** How many seconds each part of a breath takes. */
interface BreathPace {
  readonly in: number;
  readonly hold?: number;
  readonly out: number;
}

interface Breath {
  readonly step: BreathStep;
  /** Seconds left of the step, never below 1. */
  readonly left: number;
  /** How full the lungs are at the end of this second, from 0 to 1. */
  readonly filled: number;
  /** From 1. */
  readonly round: number;
}

const breathLength = ({ in: inward, hold = 0, out }: BreathPace): number => inward + hold + out;

/** `second` counts whole seconds from the start. */
const breathAt = (pace: BreathPace, second: number): Breath => {
  const { in: inward, hold = 0, out } = pace;
  const length = breathLength(pace);
  const round = Math.floor(second / length) + 1;
  const within = second % length;
  if (within < inward) {
    return { step: 'in', left: inward - within, filled: (within + 1) / inward, round };
  }
  if (within < inward + hold) {
    return { step: 'hold', left: inward + hold - within, filled: 1, round };
  }
  const left = length - within;
  return { step: 'out', left, filled: (left - 1) / out, round };
};

export { breathAt, breathLength, type Breath, type BreathPace, type BreathStep };
