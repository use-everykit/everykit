import { type FC } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ScrollHeader, ScrollTitle, Text, useHeaderScroll } from '@everykit/ui';

const ScrollTitleExample: FC = () => {
  const scroll = useHeaderScroll();

  return (
    <View style={styles.screen}>
      <ScrollHeader title="House rules" scroll={scroll} />
      <ScrollView {...scroll.listProps} nestedScrollEnabled contentContainerStyle={styles.rules}>
        <ScrollTitle scroll={scroll}>House rules</ScrollTitle>
        <Text variant="heading">Arriving</Text>
        <Text>
          The key is in the box by the gate from 15:00. The code is in the message you got on the
          day before.
        </Text>
        <Text variant="heading">The stove</Text>
        <Text>
          Dry wood is in the shed. Leave the air vent open until the fire has gone out, and put the
          ash into the metal bucket.
        </Text>
        <Text variant="heading">Leaving</Text>
        <Text>
          Close the shutters, turn off the water in the cellar and put the key back by 11:00. The
          bins go out on Thursday evening.
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { height: 340 },
  rules: { gap: 10, paddingVertical: 8 },
});

export { ScrollTitleExample };
