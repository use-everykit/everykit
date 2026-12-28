import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Choice, Group, radioKeys, Text, usePlaceStyle } from '../base';
import { type Fact } from '../content';
import { useLabels, useTheme } from '../theme';

type ConflictSide = 'mine' | 'other';

interface ConflictVersion {
  /** Who changed it and when. */
  readonly title: string;
  /** The same terms in both versions. */
  readonly facts: readonly Fact[];
}

interface ConflictProps {
  /** Says what was changed, and by whom. */
  readonly children: string;
  readonly mine: ConflictVersion;
  readonly other: ConflictVersion;
  readonly onKeep: (side: ConflictSide) => void;
  /** Leave it out when there can be only one. */
  readonly onKeepBoth?: () => void;
}

interface VersionProps {
  readonly version: ConflictVersion;
  readonly against: ConflictVersion;
  readonly checked: boolean;
  readonly onPress: () => void;
}

const Version: FC<VersionProps> = ({ version, against, checked, onPress }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const color = checked ? 'onTint' : 'ink';
  const isSame = ({ term, detail }: Fact): boolean =>
    against.facts.some((fact) => fact.term === term && fact.detail === detail);

  return (
    <Choice
      role="radio"
      label={[version.title, ...version.facts.map(({ term, detail }) => `${term} ${detail}`)].join(
        ', ',
      )}
      checked={checked}
      isTabStop={checked}
      onPress={onPress}
      style={[
        styles.version,
        place,
        {
          backgroundColor: checked ? colors.tint : colors.surface,
          borderColor: checked ? colors.primary : colors.surface,
        },
      ]}
    >
      <Text weight="semibold" color={color}>
        {version.title}
      </Text>
      {version.facts.map((fact) => (
        <Text key={fact.term} color={color}>
          {`${fact.term} `}
          <Text
            weight={isSame(fact) ? 'regular' : 'semibold'}
            color={color}
            style={!isSame(fact) && styles.different}
          >
            {fact.detail}
          </Text>
        </Text>
      ))}
    </Choice>
  );
};

/** Two people changed the same thing, and one version has to be kept. */
const Conflict: FC<ConflictProps> = ({ children, mine, other, onKeep, onKeepBoth }) => {
  const labels = useLabels();
  const [side, setSide] = useState<ConflictSide>('mine');

  return (
    <View style={styles.conflict}>
      <Text>{children}</Text>
      <Group {...radioKeys} direction="row" equal role="radiogroup" aria-label={children}>
        <Version
          version={mine}
          against={other}
          checked={side === 'mine'}
          onPress={() => setSide('mine')}
        />
        <Version
          version={other}
          against={mine}
          checked={side === 'other'}
          onPress={() => setSide('other')}
        />
      </Group>
      <Button onPress={() => onKeep(side)}>
        {side === 'mine' ? labels.keepMine : labels.keepOther}
      </Button>
      {onKeepBoth !== undefined && (
        <Button variant="plain" onPress={onKeepBoth}>
          {labels.keepBoth}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  conflict: { gap: 12 },
  version: { gap: 6, borderWidth: 3, paddingHorizontal: 11, paddingVertical: 11 },
  different: { textDecorationLine: 'underline' },
});

export { Conflict, type ConflictProps, type ConflictSide, type ConflictVersion };
