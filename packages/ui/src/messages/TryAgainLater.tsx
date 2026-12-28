import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, LeftToRight, Text, useNumber, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';
import { type MessageAction } from './action';
import { MessagePage } from './MessagePage';
import { useSecondsUntil } from './useSecondsUntil';

interface TryAgainLaterProps {
  readonly title: string;
  readonly text?: string;
  /** When the wait is over, as a timestamp. */
  readonly until: number;
  readonly onRetry: () => void;
  readonly secondAction?: MessageAction;
}

interface DigitProps {
  readonly children: string;
}

const Digit: FC<DigitProps> = ({ children }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.digit, place, { backgroundColor: colors.surface }]}>
      <Text variant="display" role="presentation" allowFontScaling={false} style={styles.number}>
        {children}
      </Text>
    </View>
  );
};

const TryAgainLater: FC<TryAgainLaterProps> = ({ title, text, until, onRetry, secondAction }) => {
  const labels = useLabels();
  const twoDigits = useNumber({ minimumIntegerDigits: 2 });
  const seconds = useSecondsUntil(until);
  const left = seconds ?? 0;
  const parts = [Math.floor(left / 60), left % 60] as const;

  return (
    <MessagePage
      top={
        <LeftToRight
          accessible
          role="timer"
          aria-label={labels.timeLeft(...parts)}
          style={styles.clock}
        >
          {parts.map((part, index) => (
            <View key={index} style={styles.part}>
              {index > 0 && (
                <Text
                  variant="display"
                  role="presentation"
                  allowFontScaling={false}
                  style={styles.colon}
                >
                  :
                </Text>
              )}
              <Group direction="row" style={styles.digits}>
                {[...twoDigits(part)].map((digit, position) => (
                  <Digit key={position}>{digit}</Digit>
                ))}
              </Group>
            </View>
          ))}
        </LeftToRight>
      }
      title={title}
      text={text}
      action={{ label: labels.tryAgain, onPress: onRetry }}
      isActionDisabled={seconds !== 0}
      secondAction={secondAction}
    />
  );
};

const styles = StyleSheet.create({
  clock: { flexDirection: 'row', alignSelf: 'flex-start', maxWidth: '100%' },
  part: { flexShrink: 1, flexDirection: 'row', alignItems: 'center' },
  digits: { flexShrink: 1 },
  digit: { flexShrink: 1, width: 60, height: 88, alignItems: 'center', justifyContent: 'center' },
  number: { fontSize: 56, lineHeight: 64, letterSpacing: 0 },
  colon: { width: 28, textAlign: 'center', letterSpacing: 0 },
});

export { TryAgainLater, type TryAgainLaterProps };
