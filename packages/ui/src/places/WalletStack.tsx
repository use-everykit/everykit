import { memo, type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Choice, gapForRing, radioKeys, Text } from '../base';
import { eventColors, type EventLook } from '../dates';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface WalletCard {
  readonly id: string;
  readonly name: string;
  readonly icon: IconName;
  /** Both show only on the card in front. */
  readonly detail: string;
  readonly number: string;
  readonly look?: EventLook;
}

interface WalletStackProps {
  readonly label: string;
  /** From back to front. */
  readonly cards: readonly WalletCard[];
  /** The id of the card in front. */
  readonly value: string;
  readonly onChange: (value: string) => void;
}

interface StackedCardProps {
  readonly card: WalletCard;
  readonly isFirst: boolean;
  readonly isFront: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (id: string) => void;
}

const CORNER_SCALE: number = 1.3;

const StackedCard: FC<StackedCardProps> = ({ card, isFirst, isFront, isTabStop, onPick }) => {
  const { colors, corners } = useTheme();
  const { background, foreground } = eventColors[card.look ?? 'plain'];

  return (
    <Choice
      role="radio"
      label={isFront ? `${card.name}, ${card.detail}, ${card.number}` : card.name}
      checked={isFront}
      isTabStop={isTabStop}
      onPress={() => onPick(card.id)}
      style={[
        styles.card,
        !isFirst && styles.overlapping,
        Platform.isTV && styles.apart,
        isFront && styles.front,
        {
          backgroundColor: colors[background],
          borderColor: colors.canvas,
          borderRadius: corners.outer * CORNER_SCALE,
        },
      ]}
    >
      <View style={styles.name}>
        <Icon name={card.icon} color={foreground} />
        <Text weight="semibold" color={foreground} style={styles.nameText}>
          {card.name}
        </Text>
      </View>
      {isFront && (
        <View style={styles.foot}>
          <Text color={foreground}>{card.detail}</Text>
          <Text weight="semibold" color={foreground}>
            {card.number}
          </Text>
        </View>
      )}
    </Choice>
  );
};

const MemoStackedCard = memo(StackedCard);

const WalletStack: FC<WalletStackProps> = ({ label, cards, value, onChange }) => {
  const front = cards.filter((card) => card.id === value);
  const behind = cards.filter((card) => card.id !== value);
  // A TV loses the focus of a view that changes its place, so there a card opens where it is.
  const shown = Platform.isTV ? cards : [...behind, ...front];

  return (
    <View {...radioKeys} role="radiogroup" aria-label={label} style={styles.stack}>
      {shown.map((card, index) => (
        <MemoStackedCard
          key={card.id}
          card={card}
          isFirst={index === 0}
          isFront={card.id === value}
          isTabStop={index === cards.length - 1}
          onPick={onChange}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  stack: { gap: gapForRing(0) },
  card: {
    minHeight: 78,
    // The border keeps the cards apart.
    borderWidth: 2,
    marginHorizontal: -2,
    paddingTop: 14,
    paddingHorizontal: 18,
    paddingBottom: 34,
  },
  overlapping: { marginTop: -22 },
  // The one with the focus lies on top, and would cover the name of the next.
  apart: { minHeight: 56, marginTop: 0, paddingBottom: 14 },
  front: { minHeight: 200, justifyContent: 'space-between', gap: 24, paddingBottom: 18 },
  name: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nameText: { flexShrink: 1 },
  foot: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 4,
    columnGap: 14,
  },
});

export { WalletStack, type WalletCard, type WalletStackProps };
