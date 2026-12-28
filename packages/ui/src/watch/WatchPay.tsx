import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useMoney } from '../base';
import { Icon } from '../icons';
import { useLabels } from '../theme';
import { BarePage, type WholeScreenProps } from './BarePage';
import { DialNumber } from './DialNumber';
import { WatchButton } from './WatchButton';
import { useWatchShape, watchRoom } from './watchShape';
import { WatchText } from './WatchText';

interface WatchPayProps extends WholeScreenProps {
  /** Who gets the money. */
  readonly payee: string;
  readonly amount: number;
  /** A currency code such as EUR. */
  readonly currency: string;
  /** What it is paid with, such as "Visa 4417". */
  readonly method: string;
  readonly busy?: boolean;
  readonly onPay: () => void;
}

/** How many characters fit across the screen in the largest size. */
const FITS_LARGE: number = 8;

/** Asks before money leaves. Say how it went with a `WatchMessage`. */
const WatchPay: FC<WatchPayProps> = ({
  payee,
  amount,
  currency,
  method,
  busy = false,
  onPay,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const money = useMoney(currency);
  const shown = money(amount);
  const { end } = watchRoom(useWatchShape(round));

  return (
    <BarePage onBack={onBack} round={round} style={{ paddingTop: 17, paddingBottom: end }}>
      <WatchText role="heading" weight="semibold" style={styles.payee}>
        {payee}
      </WatchText>
      <DialNumber role="none" style={shown.length > FITS_LARGE && styles.long}>
        {shown}
      </DialNumber>
      <View style={styles.method}>
        <Icon name="card" size={16} color="muted" />
        <WatchText variant="small" color="muted" style={styles.methodName}>
          {method}
        </WatchText>
      </View>
      <View style={styles.button}>
        <WatchButton busy={busy} onPress={onPay}>
          {labels.payNow}
        </WatchButton>
      </View>
    </BarePage>
  );
};

const styles = StyleSheet.create({
  payee: { marginHorizontal: 24, textAlign: 'center' },
  long: { fontSize: 28, lineHeight: 36, letterSpacing: -0.6 },
  method: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  methodName: { flexShrink: 1 },
  button: { alignSelf: 'stretch' },
});

export { WatchPay, type WatchPayProps };
