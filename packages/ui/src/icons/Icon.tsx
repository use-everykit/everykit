import { memo, useId, type FC } from 'react';
import { Platform, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, G, Mask, Path, Rect } from 'react-native-svg';

import { useFontScale, useIsRtl, useTheme, type ColorName } from '../theme';
import { drawings, type IconName } from './drawings';
import { marks, type IconMark } from './marks';
import { mirrored } from './mirrored';
import { type Drawing, type Shape } from './types';

type IconVariant = 'line' | 'tint' | 'solid';

interface IconProps {
  readonly name: IconName;
  readonly variant?: IconVariant;
  /** In points at the default text size. The icon grows half as fast as the text. */
  readonly size?: number;
  readonly color?: ColorName;
  /** A small sign in the bottom right corner. */
  readonly mark?: IconMark | undefined;
  readonly crossedOut?: boolean;
  /** Read aloud by screen readers. Without it they skip the icon. */
  readonly label?: string;
}

const LINE_WIDTH: number = 1.9;
/** Inside the drawing, as the Mac does not turn the drawing as a whole. */
const MIRROR: string = 'matrix(-1 0 0 1 24 0)';
const TINT_OPACITY: number = 0.2;

const isHidden = ({ part }: Shape, variant: IconVariant): boolean =>
  part === 'gap' ||
  (part === 'fill' && variant === 'line') ||
  (part === 'detail' && variant === 'solid');

const Icon: FC<IconProps> = ({
  name,
  variant = 'line',
  size = 24,
  color = 'ink',
  mark,
  crossedOut = false,
  label,
}) => {
  const { colors } = useTheme();
  const fontScale = useFontScale();
  const isMirrored = useIsRtl();
  const maskId = useId();

  const paint = colors[color];
  const side = (size * (1 + fontScale)) / 2;
  const drawing: Drawing = drawings[name];
  const cuts =
    variant === 'solid' ? drawing.filter(({ part }) => part === 'detail' || part === 'gap') : [];
  const isMasked = cuts.length > 0 || mark !== undefined || crossedOut;
  const isFlipped = isMirrored && mirrored.has(name);

  return (
    <Svg
      width={side}
      height={side}
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={LINE_WIDTH}
      strokeLinecap="round"
      // Browsers go by the role, and do not know this one.
      {...(Platform.OS !== 'web' && { accessible: label !== undefined })}
      role={label === undefined ? 'none' : 'img'}
      aria-hidden={label === undefined}
      aria-label={label}
      style={styles.icon}
    >
      <G transform={isFlipped ? MIRROR : undefined}>
        {isMasked && (
          <Defs>
            <Mask id={maskId} maskUnits="userSpaceOnUse" x={-2} y={-2} width={28} height={28}>
              <Rect x={-2} y={-2} width={28} height={28} fill="#fff" />
              {cuts.map(({ d, width = LINE_WIDTH, cap, transform }, index) => (
                <Path
                  key={index}
                  d={d}
                  stroke="#000"
                  strokeWidth={width}
                  strokeLinecap={cap ?? 'round'}
                  transform={transform}
                />
              ))}
              {mark !== undefined && <Circle cx={18.5} cy={18.5} r={6.3} fill="#000" />}
              {crossedOut && <Path d="m5.8 2.6 16 16" stroke="#000" strokeWidth={2.6} />}
            </Mask>
          </Defs>
        )}
        <G mask={isMasked ? `url(#${maskId})` : undefined}>
          {drawing
            .filter((shape) => !isHidden(shape, variant))
            .map(({ d, part, width = LINE_WIDTH, cap, transform, fillRule }, index) => {
              const isFilled = variant !== 'line' && (part === 'body' || part === 'fill');
              return (
                <Path
                  key={index}
                  d={d}
                  fill={isFilled ? paint : 'none'}
                  fillOpacity={variant === 'tint' ? TINT_OPACITY : 1}
                  fillRule={fillRule ?? 'nonzero'}
                  stroke={part === 'fill' ? 'none' : paint}
                  strokeWidth={width}
                  strokeLinecap={cap ?? 'round'}
                  transform={transform}
                />
              );
            })}
        </G>
        {mark !== undefined && (
          <Path d={marks[mark]} stroke={paint} fill={mark === 'dot' ? paint : 'none'} />
        )}
        {crossedOut && <Path d={mark === undefined ? 'm4 4 16 16' : 'm4 4 9 9'} stroke={paint} />}
      </G>
    </Svg>
  );
};

const styles = StyleSheet.create({
  // A browser would squeeze it beside long text.
  icon: { flexShrink: 0 },
});

const MemoIcon = memo(Icon);

export { MemoIcon as Icon, type IconProps, type IconVariant };
