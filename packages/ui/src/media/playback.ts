import { localizeDigits } from '../base';

/** The app plays the sound or the film. These say where it is, and ask for changes. */
interface Playback {
  /** In seconds, as all the other times here. */
  readonly position: number;
  readonly duration: number;
  readonly isPlaying: boolean;
  readonly onPlayingChange: (isPlaying: boolean) => void;
  readonly onSeek: (position: number) => void;
}

const MINUTE: number = 60;
const HOUR: number = 3600;

const twoDigits = (value: number): string => String(value).padStart(2, '0');

/** Such as 2:05, or 1:02:05 from an hour on. */
const formatSeconds = (seconds: number, locale: string): string => {
  const whole = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor((whole % HOUR) / MINUTE);
  const rest = twoDigits(whole % MINUTE);
  const text =
    whole < HOUR
      ? `${minutes}:${rest}`
      : `${Math.floor(whole / HOUR)}:${twoDigits(minutes)}:${rest}`;
  return localizeDigits(text, locale);
};

/** The last one that has started, or -1 before the first. */
const indexAt = (starts: readonly number[], position: number): number =>
  starts.reduce((last, start, index) => (start <= position ? index : last), -1);

export { formatSeconds, indexAt, type Playback };
