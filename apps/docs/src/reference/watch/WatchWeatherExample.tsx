import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchScreen, WatchWeather, type WeatherHour } from '@everykit/ui';

const HOURS: readonly WeatherHour[] = [
  { time: '15:00', degrees: 17, icon: 'cloud-sun', text: 'Some sun' },
  { time: '16:00', degrees: 16, icon: 'cloud', text: 'Overcast' },
  { time: '17:00', degrees: 14, icon: 'rain', text: 'Showers' },
  { time: '18:00', degrees: 12, icon: 'storm', text: 'Thunder' },
];

const WatchWeatherExample: FC = () => (
  <View style={styles.center}>
    <WatchFrame>
      <WatchScreen title="Bergen">
        <WatchWeather hours={HOURS} />
      </WatchScreen>
    </WatchFrame>
  </View>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchWeatherExample };
