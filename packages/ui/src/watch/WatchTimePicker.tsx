import { useRef, useState, type FC } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import { FirstFocus, giveFocus, LeftToRight } from '../base';
import { formatShortTime, HOUR, toMinutes, toTime } from '../dates';
import { useLabels, useLocale } from '../theme';
import { type WholeScreenProps } from './BarePage';
import { dayHalf, hourText, minuteText } from './clockText';
import { WatchBackdrop } from './WatchBackdrop';
import { WatchIconButton } from './WatchIconButton';
import { useWatchShape } from './watchShape';
import { WatchText } from './WatchText';
import { Wheel } from './Wheel';

interface WatchTimePickerProps extends WholeScreenProps {
  /** Read aloud by screen readers, such as "Alarm". */
  readonly label: string;
  /** On the 24 hour clock, such as `14:20`. */
  readonly value: string;
  readonly onChange: (time: string) => void;
  readonly onDone: () => void;
}

type Part = 'hours' | 'minutes';

const HOURS_IN_DAY: number = 24;

const textsOf = (
  count: number,
  write: (value: number, locale: string) => string,
  locale: string,
): readonly string[] => Array.from({ length: count }, (_, value) => write(value, locale));

/** Sets a time. The crown turns the hours first, and the minutes after a press on them. */
const WatchTimePicker: FC<WatchTimePickerProps> = ({
  label,
  value,
  onChange,
  onDone,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const shape = useWatchShape(round);
  const [active, setActive] = useState<Part>('hours');
  const hoursNode = useRef<HostInstance>(null);
  const minutesNode = useRef<HostInstance>(null);
  const doneNode = useRef<HostInstance>(null);
  const time = toMinutes(value);
  const hour = Math.floor(time / HOUR);
  const minute = time % HOUR;
  const hours = textsOf(HOURS_IN_DAY, hourText, locale);
  const minutes = textsOf(HOUR, minuteText, locale);

  return (
    <FirstFocus>
      <WatchBackdrop shape={shape} onBack={onBack}>
        <View role="group" aria-label={label} style={styles.page}>
          <LeftToRight style={styles.wheels}>
            <View style={styles.beside} />
            <Wheel
              label={labels.hours}
              spoken={formatShortTime(toTime(hour * HOUR), locale)}
              texts={hours}
              value={hour}
              onChange={(next) => onChange(toTime(next * HOUR + minute))}
              isActive={active === 'hours'}
              onActivate={() => setActive('hours')}
              node={hoursNode}
              onNext={() => giveFocus(minutesNode.current)}
            />
            <WatchText variant="title" color="muted" maxFontSizeMultiplier={1}>
              :
            </WatchText>
            <Wheel
              label={labels.minutes}
              spoken={minuteText(minute, locale)}
              texts={minutes}
              value={minute}
              onChange={(next) => onChange(toTime(hour * HOUR + next))}
              isActive={active === 'minutes'}
              onActivate={() => setActive('minutes')}
              node={minutesNode}
              onNext={() => giveFocus(doneNode.current)}
            />
            <View style={styles.beside}>
              <WatchText variant="small" color="primary" weight="semibold">
                {dayHalf(value, locale)}
              </WatchText>
            </View>
          </LeftToRight>
          <WatchIconButton
            ref={doneNode}
            icon="check"
            label={labels.done}
            variant="primary"
            onPress={onDone}
          />
        </View>
      </WatchBackdrop>
    </FirstFocus>
  );
};

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  wheels: { alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: 4 },
  // Equally wide on both sides, which keeps the wheels in the middle.
  beside: { flex: 1 },
});

export { WatchTimePicker, type WatchTimePickerProps };
