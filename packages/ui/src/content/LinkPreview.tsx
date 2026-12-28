import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, usePlaceStyle } from '../base';
import { Icon } from '../icons';
import { useTheme } from '../theme';
import { Card } from './Card';
import { Tappable } from './Tappable';

interface LinkPreviewProps {
  readonly url: string;
  readonly title: string;
  readonly detail?: string;
  /** Fills the box it is in. */
  readonly picture?: ReactNode;
  readonly onPress: () => void;
}

const siteOf = (url: string): string =>
  url.replace(/^[a-z]+:\/\/(www\.)?/i, '').replace(/[/?#].*$/, '');

const Picture: FC<{ readonly children: ReactNode }> = ({ children }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return <View style={[styles.picture, place, { backgroundColor: colors.tint }]}>{children}</View>;
};

const LinkPreview: FC<LinkPreviewProps> = ({ url, title, detail, picture, onPress }) => {
  const site = siteOf(url);

  return (
    <Tappable role="link" label={`${title}, ${site}`} onPress={onPress}>
      <Group>
        {picture !== undefined && <Picture>{picture}</Picture>}
        <Card style={styles.text}>
          <Text weight="semibold">{title}</Text>
          {detail !== undefined && (
            <Text variant="small" color="muted">
              {detail}
            </Text>
          )}
          <View style={styles.site}>
            <Icon name="link" size={19} color="muted" />
            <Text variant="small" color="muted" style={styles.siteName}>
              {site}
            </Text>
          </View>
        </Card>
      </Group>
    </Tappable>
  );
};

const styles = StyleSheet.create({
  picture: { height: 150, overflow: 'hidden' },
  text: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  site: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  siteName: { flex: 1 },
});

export { LinkPreview, siteOf, type LinkPreviewProps };
