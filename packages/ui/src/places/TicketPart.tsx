import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useIsRtl, useTheme, type ColorName } from '../theme';
import { ticketPath, ticketTurn, type Seam } from './ticketShape';

interface Size {
  readonly width: number;
  readonly height: number;
}

interface TicketPartProps {
  /** Where the other part tears off. */
  readonly seam: 'start' | 'end' | 'top' | 'bottom';
  readonly color: ColorName;
  readonly style?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
}

const sideOf = (seam: TicketPartProps['seam'], isRtl: boolean): Seam => {
  if (seam === 'top' || seam === 'bottom') return seam;
  return (seam === 'start') === isRtl ? 'right' : 'left';
};

/** One of the two parts of a paper ticket. The cut-outs show whatever lies behind it. */
const TicketPart: FC<TicketPartProps> = ({ seam, color, style, children }) => {
  const { colors, corners } = useTheme();
  const isRtl = useIsRtl();
  const [size, setSize] = useState<Size>();
  const shape = size && { ...size, radius: corners.outer, seam: sideOf(seam, isRtl) };

  return (
    <View
      onLayout={({ nativeEvent: { layout } }) =>
        setSize({ width: layout.width, height: layout.height })
      }
      style={[
        style,
        shape === undefined && { backgroundColor: colors[color], borderRadius: corners.outer },
      ]}
    >
      {shape !== undefined && (
        <Svg width={shape.width} height={shape.height} style={StyleSheet.absoluteFill}>
          <Path d={ticketPath(shape)} transform={ticketTurn(shape)} fill={colors[color]} />
        </Svg>
      )}
      {children}
    </View>
  );
};

export { TicketPart, type TicketPartProps };
