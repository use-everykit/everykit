import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { Choice, Text } from '../base';
import { useLabels, useTheme } from '../theme';

interface FloorTable {
  readonly id: string;
  /** What the staff call it, such as "3". */
  readonly name: string;
  /** Half of them go on each side. */
  readonly chairs: number;
  /** The middle of the table, from 0 at the left and the top of the room to 1. */
  readonly x: number;
  readonly y: number;
  /** Such as "by the window". */
  readonly detail: string;
  readonly isTaken?: boolean;
}

interface TableDrawingProps {
  readonly table: FloorTable;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly disabled: boolean;
  /** Points on the screen for one unit of the drawing. */
  readonly scale: number;
  readonly onPick: (id: string) => void;
}

const HEIGHT: number = 76;
const CHAIR_ROOM: number = 32;
const ENDS: number = 22;

const chairPath = (x: number, y: number, isAbove: boolean): string =>
  isAbove ? `M${x} ${y + 10}v-4q0 -6 6 -6h12q6 0 6 6v4z` : `M${x} ${y}v4q0 6 6 6h12q6 0 6 -6v-4z`;

/** Chairs are round on the outside, and square where they meet the table. */
const chairsPath = (chairs: number): string =>
  Array.from({ length: chairs }, (_, index) => {
    const isAbove = index % 2 === 0;
    return chairPath(15 + Math.floor(index / 2) * CHAIR_ROOM, isAbove ? 2 : 64, isAbove);
  }).join('');

const TableDrawing: FC<TableDrawingProps> = ({
  table,
  checked,
  isTabStop,
  disabled,
  scale,
  onPick,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const { id, name, chairs, x, y, detail, isTaken = false } = table;
  const width = ENDS + Math.ceil(chairs / 2) * CHAIR_ROOM;
  const label = [labels.table(name), labels.chairs(chairs), detail, isTaken && labels.taken];
  const paint = {
    fill: disabled ? 'none' : checked ? colors.primary : colors.tint,
    stroke: disabled ? colors.line : 'none',
    strokeWidth: 2,
  };

  return (
    <View
      style={[
        styles.place,
        {
          start: `${x * 100}%`,
          top: `${y * 100}%`,
          marginStart: (-width * scale) / 2,
          marginTop: (-HEIGHT * scale) / 2,
        },
      ]}
    >
      <Choice
        role="radio"
        label={label.filter(Boolean).join(', ')}
        checked={checked}
        isTabStop={isTabStop}
        disabled={disabled}
        fades={false}
        onPress={() => onPick(id)}
        style={styles.table}
      >
        <Svg width={width * scale} height={HEIGHT * scale} viewBox={`0 0 ${width} ${HEIGHT}`}>
          <Path d={chairsPath(chairs)} {...paint} />
          <Rect x={3} y={14} width={width - 6} height={48} rx={13} {...paint} />
        </Svg>
        <View style={styles.name}>
          <Text
            variant="label"
            color={disabled ? 'muted' : checked ? 'onPrimary' : 'onTint'}
            maxFontSizeMultiplier={1.4}
          >
            {name}
          </Text>
        </View>
      </Choice>
    </View>
  );
};

const styles = StyleSheet.create({
  place: { position: 'absolute' },
  table: { alignItems: 'center', justifyContent: 'center' },
  name: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
});

const MemoTableDrawing = memo(TableDrawing);

export { MemoTableDrawing as TableDrawing, type FloorTable, type TableDrawingProps };
