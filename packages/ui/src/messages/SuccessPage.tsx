import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IconButton } from '../actions';
import { Group, Text, usePlaceStyle } from '../base';
import { type Fact } from '../content';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';
import { type MessageAction } from './action';

interface SuccessExtra extends MessageAction {
  readonly icon: IconName;
}

interface SuccessPageProps {
  readonly title: string;
  /** What people need next, such as a time and a place. */
  readonly facts?: readonly Fact[];
  readonly action: MessageAction;
  /** Small buttons beside the action. */
  readonly extras?: readonly SuccessExtra[];
}

const Header: FC<Pick<SuccessPageProps, 'title'>> = ({ title }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle(26);

  return (
    <View role="status" style={[styles.header, place, { backgroundColor: colors.goodTint }]}>
      <Icon name="check" size={58} color="good" />
      <Text variant="display" color="good">
        {title}
      </Text>
    </View>
  );
};

const FactGrid: FC<Required<Pick<SuccessPageProps, 'facts'>>> = ({ facts }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View role="list" style={[styles.facts, place, { backgroundColor: colors.surface }]}>
      {facts.map(({ term, detail }) => (
        <View
          key={term}
          accessible
          role="listitem"
          aria-label={`${term}: ${detail}`}
          style={styles.fact}
        >
          <Text variant="small" color="muted">
            {term}
          </Text>
          <Text variant="heading" role="presentation">
            {detail}
          </Text>
        </View>
      ))}
    </View>
  );
};

const SuccessPage: FC<SuccessPageProps> = ({ title, facts = [], action, extras = [] }) => {
  return (
    <Group>
      <Header title={title} />
      {facts.length > 0 && <FactGrid facts={facts} />}
      <Group direction="row">
        <Button onPress={action.onPress} style={styles.action}>
          {action.label}
        </Button>
        {extras.map(({ label, icon, onPress }) => (
          <IconButton key={label} label={label} icon={icon} onPress={onPress} />
        ))}
      </Group>
    </Group>
  );
};

const styles = StyleSheet.create({
  header: { gap: 34, paddingHorizontal: 18, paddingVertical: 22 },
  facts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 14,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  // Not a flexBasis, which would stay at half of the old width when the window changes.
  fact: { flexGrow: 1, width: '50%', paddingEnd: 12 },
  action: { flex: 1 },
});

export { SuccessPage, type SuccessExtra, type SuccessPageProps };
