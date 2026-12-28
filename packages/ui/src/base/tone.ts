import { type ColorName } from '../theme';

type Tone = 'neutral' | 'good' | 'warn' | 'bad' | 'note';

interface ToneColors {
  readonly background: ColorName;
  readonly foreground: ColorName;
}

const toneColors: Readonly<Record<Tone, ToneColors>> = {
  neutral: { background: 'tint', foreground: 'onTint' },
  good: { background: 'goodTint', foreground: 'good' },
  warn: { background: 'warnTint', foreground: 'warn' },
  bad: { background: 'badTint', foreground: 'bad' },
  note: { background: 'noteTint', foreground: 'note' },
};

export { toneColors, type Tone };
