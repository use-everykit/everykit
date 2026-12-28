import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { LeftToRight, radioKeys, Text } from '../base';
import { useLabels, useTheme } from '../theme';
import { TableDrawing, type FloorTable } from './TableDrawing';

/** Something on a wall, from 0 at the left of the room to 1. */
interface FloorOpening {
  readonly kind: 'window' | 'door';
  readonly label: string;
  readonly wall: 'top' | 'bottom';
  readonly from: number;
  readonly to: number;
}

/** A corner that guests do not sit in, with its size as a share of the room. */
interface FloorCorner {
  readonly label: string;
  readonly corner: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
  readonly width: number;
  readonly height: number;
}

interface FloorPlanProps {
  readonly label: string;
  readonly tables: readonly FloorTable[];
  /** Tables with fewer chairs cannot be chosen. */
  readonly party: number;
  /** The id of the chosen table. */
  readonly value: string | undefined;
  readonly onChange: (value: string) => void;
  readonly openings?: readonly FloorOpening[];
  readonly corners?: readonly FloorCorner[];
  /** The width of the room divided by its depth. */
  readonly aspectRatio?: number;
}

/** The tables are drawn for a room as wide as this, and grow and shrink with it. */
const DRAWN_WIDTH: number = 353;
/** A wide window gets a wider room, with its tables further apart. */
const LARGEST_HEIGHT: number = 480;
const WALL: number = 3;
const LARGEST_TEXT: number = 1.2;

const percent = (share: number): `${number}%` => `${share * 100}%`;

const FloorPlan: FC<FloorPlanProps> = ({
  label,
  tables,
  party,
  value,
  onChange,
  openings = [],
  corners = [],
  aspectRatio = 1.1,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const [width, setWidth] = useState<number>(0);
  const chosen = tables.find((table) => table.id === value);
  const isFree = ({ chairs, isTaken = false }: FloorTable): boolean => chairs >= party && !isTaken;
  const free = tables.filter(isFree);
  const stop = free.find((table) => table.id === value) ?? free[0];

  return (
    <View style={styles.plan}>
      <LeftToRight
        {...radioKeys}
        role="radiogroup"
        aria-label={label}
        onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
        style={[
          styles.room,
          {
            aspectRatio: Math.max(aspectRatio, width / LARGEST_HEIGHT),
            borderColor: colors.line,
          },
        ]}
      >
        {corners.map(({ label: name, corner, width: wide, height: deep }) => (
          <View
            key={name}
            style={[
              styles.corner,
              styles[corner],
              { width: percent(wide), height: percent(deep), backgroundColor: colors.surface },
            ]}
          >
            <Text variant="small" maxFontSizeMultiplier={LARGEST_TEXT}>
              {name}
            </Text>
          </View>
        ))}
        {openings.map(({ kind, label: name, wall, from, to }) => (
          <View
            key={name}
            style={[
              styles.opening,
              styles[wall],
              {
                start: percent(from),
                width: percent(to - from),
                backgroundColor: kind === 'window' ? colors.noteTint : colors.canvas,
              },
            ]}
          >
            <Text
              variant="small"
              color={kind === 'window' ? 'note' : 'ink'}
              maxFontSizeMultiplier={LARGEST_TEXT}
              style={styles.openingText}
            >
              {name}
            </Text>
          </View>
        ))}
        {width > 0 &&
          tables.map((table) => (
            <TableDrawing
              key={table.id}
              table={table}
              checked={table.id === value}
              isTabStop={table.id === stop?.id}
              disabled={!isFree(table)}
              scale={Math.min(width, LARGEST_HEIGHT * aspectRatio) / DRAWN_WIDTH}
              onPick={onChange}
            />
          ))}
      </LeftToRight>
      <Text role="status">
        {chosen === undefined
          ? ''
          : labels.joined([labels.table(chosen.name), labels.chairs(chosen.chairs), chosen.detail])}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  plan: { gap: 14, paddingTop: 10 },
  room: { width: '100%', borderWidth: WALL, borderRadius: 20 },
  opening: { position: 'absolute', borderRadius: 6 },
  openingText: { fontSize: 13, lineHeight: 18, textAlign: 'center' },
  top: { top: -11 },
  bottom: { bottom: -11 },
  corner: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  topLeft: { top: 0, start: 0, borderTopStartRadius: 16, borderBottomEndRadius: 14 },
  topRight: { top: 0, end: 0, borderTopEndRadius: 16, borderBottomStartRadius: 14 },
  bottomLeft: { bottom: 0, start: 0, borderBottomStartRadius: 16, borderTopEndRadius: 14 },
  bottomRight: { bottom: 0, end: 0, borderBottomEndRadius: 16, borderTopStartRadius: 14 },
});

export { FloorPlan, type FloorCorner, type FloorOpening, type FloorPlanProps };
