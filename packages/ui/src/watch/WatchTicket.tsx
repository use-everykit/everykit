import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

import { drawCode, wholePixels, type ScanCode } from '../places';
import { useLabels } from '../theme';
import { BarePage, type WholeScreenProps } from './BarePage';
import { BAR_HEIGHT, codeUnit } from './ticketCode';
import { useWatchShape, watchRoom } from './watchShape';
import { WatchText } from './WatchText';

interface WatchTicketProps extends WholeScreenProps {
  readonly code: ScanCode;
  /** Below the code, such as "Row F, seat 12". */
  readonly title: string;
  readonly detail?: string;
}

/**
 * A code as large as the screen allows, in black on white. A scanner reads it best with the screen
 * at its brightest, which the app has to see to.
 */
const WatchTicket: FC<WatchTicketProps> = ({ code, title, detail, onBack, round }) => {
  const labels = useLabels();
  const shape = useWatchShape(round);
  const { side, end } = watchRoom(shape);
  const drawing = drawCode(code);
  const unit = wholePixels(codeUnit(code, drawing, shape));
  const rowHeight = 'matrix' in code ? unit : Math.round(shape.height * BAR_HEIGHT);

  return (
    <BarePage
      onBack={onBack}
      round={round}
      edge={null}
      style={[styles.paper, { paddingHorizontal: 0, paddingBottom: end }]}
    >
      <View
        accessible
        role="img"
        aria-label={labels.joined([labels.codeToScan, title])}
        style={[styles.code, { minHeight: shape.height }]}
      >
        <Svg width={drawing.columns * unit} height={drawing.rows * rowHeight}>
          <G transform={`scale(${unit} ${rowHeight})`}>
            <Path d={drawing.path} fill="#000" />
          </G>
        </Svg>
      </View>
      <View style={{ paddingHorizontal: 2 * side }}>
        <WatchText variant="title" style={styles.text}>
          {title}
        </WatchText>
        {detail !== undefined && <WatchText style={styles.text}>{detail}</WatchText>}
      </View>
    </BarePage>
  );
};

const styles = StyleSheet.create({
  paper: { justifyContent: 'flex-start', paddingTop: 0, backgroundColor: '#fff' },
  code: { alignItems: 'center', justifyContent: 'center' },
  text: { color: '#000', textAlign: 'center' },
});

export { WatchTicket, type WatchTicketProps };
