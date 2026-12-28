import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { formatDay, Group, Text, useMoney, useRoom } from '../base';
import { Card } from '../content';
import { Icon } from '../icons';
import { useLabels, useLocale, useScript, useTheme } from '../theme';

interface GiftCardProps {
  readonly amount: number;
  /** A code such as EUR. */
  readonly currency: string;
  readonly shop: string;
  /** Who gives it. */
  readonly from: string;
  readonly note?: string;
  /** The last day it can be spent. */
  readonly until?: string;
  readonly code: string;
  readonly onCopy: () => void;
}

interface WrappingProps {
  readonly isWide?: boolean;
  readonly children: ReactNode;
}

const CORNER_SCALE: number = 1.4;
const RIBBON: number = 7;
const BOW: number = 56;
/** With less room than this, there is only a ribbon across. */
const TWO_COLUMNS: number = 270;
/** The same for Arabic, where the signs of currencies are words. */
const JOINED_TWO_COLUMNS: number = 330;

const Wrapping: FC<WrappingProps> = ({ isWide = false, children }) => {
  const { colors, corners } = useTheme();

  return (
    <View
      style={[
        styles.wrapping,
        isWide && styles.wide,
        { backgroundColor: colors.primary, borderRadius: corners.joined },
      ]}
    >
      {children}
    </View>
  );
};

const GiftCard: FC<GiftCardProps> = ({
  amount,
  currency,
  shop,
  from,
  note,
  until,
  code,
  onCopy,
}) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const money = useMoney(currency);
  const { room, onLayout } = useRoom();
  const isNarrow = room < (useScript().isJoined ? JOINED_TWO_COLUMNS : TWO_COLUMNS);

  const end =
    until === undefined
      ? labels.noEndDate
      : labels.validUntil(formatDay(until, locale, { dateStyle: 'medium' }));
  const sum = (
    <Text variant="display" color="onPrimary" role="none">
      {money(amount, { short: true })}
    </Text>
  );
  const giver = (
    <View>
      <Text color="onPrimary">{labels.fromName(from)}</Text>
      {note !== undefined && (
        <Text variant="small" color="onPrimary">
          {note}
        </Text>
      )}
    </View>
  );

  return (
    <View onLayout={onLayout} style={styles.gift}>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.accent, borderRadius: corners.outer * CORNER_SCALE },
        ]}
      >
        <View style={styles.row}>
          <Wrapping isWide>
            {sum}
            {isNarrow && <Text color="onPrimary">{shop}</Text>}
          </Wrapping>
          {!isNarrow && (
            <Wrapping>
              <Text color="onPrimary" style={styles.end}>
                {shop}
              </Text>
            </Wrapping>
          )}
        </View>
        <View style={styles.crossing}>
          <View style={styles.beforeBow} />
          <View style={styles.bowPlace}>
            <View style={[styles.bow, { backgroundColor: colors.accent }]}>
              <Icon name="gift" variant="solid" color="onAccent" />
            </View>
          </View>
          <View style={styles.afterBow} />
        </View>
        <View style={styles.row}>
          <Wrapping isWide>
            <View style={styles.belowBow}>
              {giver}
              {isNarrow && <Text color="onPrimary">{end}</Text>}
            </View>
          </Wrapping>
          {!isNarrow && (
            <Wrapping>
              <Text color="onPrimary" style={[styles.belowBow, styles.end]}>
                {end}
              </Text>
            </Wrapping>
          )}
        </View>
      </View>
      <Group direction={isNarrow ? 'column' : 'row'}>
        <Card style={[styles.code, !isNarrow && styles.wideCode]}>
          <Text>{labels.yourCode}</Text>
          <Text variant="small" color="muted" selectable style={styles.letters}>
            {code}
          </Text>
        </Card>
        <Button variant="secondary" icon="copy" onPress={onCopy}>
          {labels.copy}
        </Button>
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  gift: { gap: 12 },
  card: { gap: RIBBON / 2, overflow: 'hidden' },
  row: { flexDirection: 'row', gap: RIBBON },
  wrapping: { flex: 1, minHeight: 96, padding: 18 },
  wide: { flex: 2 },
  end: { textAlign: 'end' },
  // Has no height of its own, so the bow lies in the middle of the ribbon.
  crossing: { height: 0, flexDirection: 'row', gap: RIBBON / 2, zIndex: 1 },
  beforeBow: { flex: 2 },
  afterBow: { flex: 1 },
  bowPlace: { width: 0, alignItems: 'center', justifyContent: 'center' },
  bow: {
    width: BOW,
    height: BOW,
    borderRadius: BOW / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  belowBow: { paddingTop: 16 },
  code: { gap: 0, justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 11 },
  wideCode: { flex: 1 },
  letters: { letterSpacing: 0.9 },
});

export { GiftCard, type GiftCardProps };
