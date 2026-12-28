import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { centeredOnTv, useNumber } from '../base';
import { snap, type Scale } from '../choices';
import { useLabels } from '../theme';
import { CrownDial } from './CrownDial';
import { DialNumber } from './DialNumber';
import { WatchIconButton } from './WatchIconButton';
import { WatchText } from './WatchText';

interface AmountDialProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly scale: Scale;
  /** Below the amount, such as how warm it is now. */
  readonly detail?: string | undefined;
  /** Adds the unit, as in "21.5°". */
  readonly format?: ((value: number) => string) | undefined;
}

/** A large amount that the crown and two buttons change. */
const AmountDial: FC<AmountDialProps> = ({
  label,
  value,
  onChange,
  scale,
  detail,
  format: ownFormat,
}) => {
  const labels = useLabels();
  const number = useNumber();
  const { min, max, step } = scale;
  const text = (ownFormat ?? number)(value);
  const change = (next: number): void => onChange(snap(next, scale));

  return (
    <View {...centeredOnTv} role="group" aria-label={label} style={styles.dial}>
      <CrownDial
        position={Math.round((value - min) / step)}
        last={Math.ceil((max - min) / step)}
        onTurn={(position) => change(min + position * step)}
      />
      <WatchText variant="small" weight="semibold" color="muted" style={styles.text}>
        {label}
      </WatchText>
      <DialNumber role="none" aria-live="polite">
        {text}
      </DialNumber>
      {detail !== undefined && (
        <WatchText variant="small" color="muted" style={styles.text}>
          {detail}
        </WatchText>
      )}
      <View style={styles.buttons}>
        <WatchIconButton
          icon="minus"
          label={labels.joined([label, labels.decrease])}
          disabled={value <= min}
          onPress={() => change(value - step)}
        />
        <WatchIconButton
          icon="plus"
          label={labels.joined([label, labels.increase])}
          disabled={value >= max}
          onPress={() => change(value + step)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dial: { alignItems: 'center' },
  text: { textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 6 },
});

export { AmountDial, type AmountDialProps };
