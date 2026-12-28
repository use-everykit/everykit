import { memo, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

import { Text, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';
import { drawCode, QUIET, wholePixels, type ScanCode } from './scanCode';

interface CodePanelProps {
  readonly code: ScanCode;
  /** Below the code, such as the name of the passenger. */
  readonly caption: string;
}

const BAR_HEIGHT: number = 58;
const MATRIX_HEIGHT: number = 226;

/** Stays dark on light in dark mode, as many scanners cannot read it the other way round. */
const CodePanel: FC<CodePanelProps> = ({ code, caption }) => {
  const { colors, scheme } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();
  const [width, setWidth] = useState<number>(0);

  const isMatrix = 'matrix' in code;
  const { path, columns, rows } = drawCode(code);
  const across = columns + 2 * (isMatrix ? QUIET.matrix : QUIET.bars);
  const down = isMatrix ? rows + 2 * QUIET.matrix : 1;
  const unit = wholePixels(
    isMatrix ? Math.min(width / across, MATRIX_HEIGHT / down) : width / across,
  );
  const left = isMatrix ? QUIET.matrix : QUIET.bars;
  const top = isMatrix ? QUIET.matrix : 0;
  const rowHeight = isMatrix ? unit : BAR_HEIGHT;

  const paper = scheme === 'dark' ? 'ink' : 'surface';
  const ink = scheme === 'dark' ? 'onPrimary' : 'ink';

  return (
    <View
      style={[
        styles.panel,
        place,
        isMatrix ? styles.matrix : styles.bars,
        { backgroundColor: colors[paper] },
      ]}
    >
      <View
        accessible
        role="img"
        aria-label={`${labels.codeToScan}, ${caption}`}
        onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
        style={[styles.code, width === 0 && { height: isMatrix ? MATRIX_HEIGHT : BAR_HEIGHT }]}
      >
        {width > 0 && (
          <Svg width={across * unit} height={down * rowHeight}>
            <G transform={`translate(${left * unit} ${top * unit}) scale(${unit} ${rowHeight})`}>
              <Path d={path} fill={colors[ink]} />
            </G>
          </Svg>
        )}
      </View>
      <Text weight="semibold" color={ink} aria-hidden style={styles.caption}>
        {caption}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: { paddingHorizontal: 8 },
  bars: { paddingVertical: 18, gap: 8 },
  // The light edge of the drawing is the rest of the padding.
  matrix: { paddingBottom: 16 },
  code: { alignItems: 'center' },
  caption: { textAlign: 'center' },
});

const MemoCodePanel = memo(CodePanel);

export { MemoCodePanel as CodePanel, type CodePanelProps };
