import { type FC } from 'react';

import { SentenceGap } from '../fields';
import { useLocale } from '../theme';
import { formatTime } from './format';
import { TimeButton } from './TimeButton';

interface SentenceTimeProps {
  readonly label: string;
  /** On the 24 hour clock, such as `07:00`. */
  readonly value: string;
  readonly onChange: (time: string) => void;
}

/** A time inside a `Sentence`. */
const SentenceTime: FC<SentenceTimeProps> = (props) => {
  const locale = useLocale();

  return (
    <TimeButton {...props}>
      <SentenceGap>{formatTime(props.value, locale)}</SentenceGap>
    </TimeButton>
  );
};

export { SentenceTime, type SentenceTimeProps };
