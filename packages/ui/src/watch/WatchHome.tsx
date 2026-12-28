import { useState, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { toggled, type Option } from '../base';
import { shareOf } from '../choices';
import { formatDegrees } from '../places';
import { useLabels, useLocale } from '../theme';
import { AmountDial } from './AmountDial';
import { type WholeScreenProps } from './BarePage';
import { EdgeGauge } from './EdgeGauge';
import { WatchButton } from './WatchButton';
import { WatchList } from './WatchList';
import { WatchOverlay } from './WatchOverlay';
import { WatchRow } from './WatchRow';
import { WatchScreen } from './WatchScreen';
import { useWatchShape } from './watchShape';
import { WatchToggle } from './WatchToggle';

interface WatchHeating {
  /** How warm it has to get, in degrees. */
  readonly target: number;
  /** How warm it is. */
  readonly measured: number;
  readonly onChange: (target: number) => void;
}

interface WatchHomeProps<Value extends string> extends WholeScreenProps {
  readonly title: string;
  readonly lights: readonly Option<Value>[];
  /** The lights that are on. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
  readonly heating?: WatchHeating;
}

interface HeatingDialProps extends Pick<WholeScreenProps, 'round'> {
  readonly heating: WatchHeating;
  readonly open: boolean;
  readonly onClose: () => void;
}

const DEGREES = { min: 5, max: 30, step: 0.5 } as const;

const HeatingDial: FC<HeatingDialProps> = ({ heating, open, onClose, round }) => {
  const labels = useLabels();
  const locale = useLocale();
  const { height } = useWatchShape(round);
  const { target, measured, onChange } = heating;
  const degrees = (value: number): string => formatDegrees(value, locale, 1);

  return (
    <WatchOverlay
      open={open}
      onClose={onClose}
      label={labels.heating}
      round={round}
      top={0}
      edge={<EdgeGauge share={shareOf(target, DEGREES)} round={round} />}
    >
      <View style={[styles.dial, { minHeight: height }]}>
        <AmountDial
          label={labels.heating}
          value={target}
          onChange={onChange}
          scale={DEGREES}
          detail={labels.nowAt(degrees(measured))}
          format={degrees}
        />
      </View>
      <View style={styles.done}>
        <WatchButton onPress={onClose}>{labels.done}</WatchButton>
      </View>
    </WatchOverlay>
  );
};

/** The lights and the heating at home. A press on the heating opens a dial for the crown. */
const WatchHome = <Value extends string>({
  title,
  lights,
  value,
  onChange,
  heating,
  onBack,
  round,
}: WatchHomeProps<Value>): ReactElement => {
  const labels = useLabels();
  const locale = useLocale();
  const [isDialOpen, setIsDialOpen] = useState<boolean>(false);

  return (
    <>
      <WatchScreen showsTime title={title} onBack={onBack} {...(round !== undefined && { round })}>
        {heating !== undefined && (
          <WatchRow
            icon="thermometer"
            title={labels.heating}
            detail={labels.nowAt(formatDegrees(heating.measured, locale, 1))}
            value={formatDegrees(heating.target, locale, 1)}
            onPress={() => setIsDialOpen(true)}
          />
        )}
        <WatchList title={labels.lights}>
          {lights.map((light) => (
            <WatchToggle
              key={light.value}
              title={light.label}
              value={value.includes(light.value)}
              onChange={() => onChange(toggled(value, light.value))}
            />
          ))}
          <WatchButton
            variant="secondary"
            icon="moon"
            disabled={value.length === 0}
            onPress={() => onChange([])}
          >
            {labels.allOff}
          </WatchButton>
        </WatchList>
      </WatchScreen>
      {heating !== undefined && (
        <HeatingDial
          heating={heating}
          open={isDialOpen}
          onClose={() => setIsDialOpen(false)}
          round={round}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  dial: { justifyContent: 'center' },
  // Below the dial, for those who cannot swipe back.
  done: { alignSelf: 'stretch', marginBottom: 24 },
});

export { WatchHome, type WatchHeating, type WatchHomeProps };
