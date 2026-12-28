import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatTime } from '../dates';
import { Icon } from '../icons';
import { formatDegrees, type WeatherHour } from '../places';
import { useLocale } from '../theme';
import { DialNumber } from './DialNumber';
import { WatchList } from './WatchList';
import { WatchRow } from './WatchRow';
import { WatchText } from './WatchText';

interface WatchWeatherProps {
  /** The first one is now. */
  readonly hours: readonly WeatherHour[];
}

/** The weather now and in the hours after. Goes in a `WatchScreen` with the place as its title. */
const WatchWeather: FC<WatchWeatherProps> = ({ hours: [now, ...later] }) => {
  const locale = useLocale();

  return (
    <>
      {now !== undefined && (
        <View accessible style={styles.now}>
          <View style={styles.large}>
            <Icon name={now.icon} variant="tint" size={52} color="primary" />
            <DialNumber role="none">{formatDegrees(now.degrees, locale)}</DialNumber>
          </View>
          <WatchText style={styles.text}>{now.text}</WatchText>
        </View>
      )}
      <WatchList>
        {later.map(({ time, icon, degrees, text }) => (
          <WatchRow
            key={time}
            icon={icon}
            title={formatTime(time, locale)}
            detail={text}
            value={formatDegrees(degrees, locale)}
          />
        ))}
      </WatchList>
    </>
  );
};

const styles = StyleSheet.create({
  now: { alignItems: 'center', paddingBottom: 6 },
  large: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { textAlign: 'center' },
});

export { WatchWeather, type WatchWeatherProps };
