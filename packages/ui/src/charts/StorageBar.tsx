import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, PanelRow, Text, useRoomForWords } from '../base';
import { useLabels } from '../theme';
import { PartsBar } from './PartsBar';
import { seriesColor } from './series';
import { Swatch } from './Swatch';

interface StoragePart {
  readonly label: string;
  readonly size: number;
  /** Such as removing it. */
  readonly action?: { readonly label: string; readonly onPress: () => void };
}

interface StorageBarProps {
  readonly parts: readonly StoragePart[];
  readonly total: number;
  /** Adds the unit, as in "23 GB". */
  readonly format: (size: number) => string;
}

const StorageBar: FC<StorageBarProps> = ({ parts, total, format }) => {
  const words = useRoomForWords(84);
  const labels = useLabels();
  const free = Math.max(0, total - parts.reduce((sum, { size }) => sum + size, 0));

  return (
    <View style={styles.storage}>
      <View style={styles.header}>
        <Text variant="heading">{labels.freeSpace(format(free))}</Text>
        <Text>{labels.ofTotal(format(total))}</Text>
      </View>
      <PartsBar
        height={44}
        parts={[
          ...parts.map(({ size }, index) => ({ amount: size, color: seriesColor(index) })),
          { amount: free, color: 'tint' },
        ]}
      />
      <Group>
        {parts.map(({ label, size, action }, index) => (
          <PanelRow key={label}>
            <Swatch color={seriesColor(index)} />
            <View style={words}>
              <Text>{label}</Text>
              <Text variant="small" color="muted">
                {format(size)}
              </Text>
            </View>
            {action !== undefined && (
              <Button
                variant="secondary"
                size="small"
                aria-label={`${label}: ${action.label}`}
                onPress={action.onPress}
              >
                {action.label}
              </Button>
            )}
          </PanelRow>
        ))}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  storage: { gap: 12 },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    columnGap: 12,
  },
});

const MemoStorageBar = memo(StorageBar);

export { MemoStorageBar as StorageBar, type StorageBarProps, type StoragePart };
