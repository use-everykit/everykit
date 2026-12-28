import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, gapForRing, radioKeys, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels } from '../theme';

interface RatingProps {
  readonly label: string;
  /** Zero for none yet. Fractions show as part of a star when it cannot be changed. */
  readonly value: number;
  /** Without it the stars only show the value. */
  readonly onChange?: (value: number) => void;
  readonly max?: number;
  readonly size?: 'small' | 'medium';
}

interface StarProps {
  /** How much of it is filled, from 0 to 1. */
  readonly share: number;
  readonly size: number;
}

interface StarButtonProps {
  readonly star: number;
  readonly checked: boolean;
  readonly isFilled: boolean;
  readonly isTabStop: boolean;
  readonly size: number;
  readonly onPick: (star: number) => void;
}

const SIDES = { small: 18, medium: 32 } as const;

const Star: FC<StarProps> = ({ share, size }) => {
  if (share >= 1) return <Icon name="star" variant="solid" size={size} color="primary" />;

  return (
    <View>
      <Icon name="star" size={size} color="line" />
      {share > 0 && (
        <View style={[styles.partOfStar, { width: `${share * 100}%` }]}>
          <Icon name="star" variant="solid" size={size} color="primary" />
        </View>
      )}
    </View>
  );
};

const StarButton: FC<StarButtonProps> = ({ star, checked, isFilled, isTabStop, size, onPick }) => {
  const labels = useLabels();

  return (
    <Choice
      role="radio"
      label={labels.starCount(star)}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(star)}
      style={styles.choice}
    >
      <Star share={isFilled ? 1 : 0} size={size} />
    </Choice>
  );
};

const MemoStarButton = memo(StarButton);

const Rating: FC<RatingProps> = ({ label, value, onChange, max = 5, size = 'medium' }) => {
  const labels = useLabels();
  const pick = useStableHandler((star: number): void => onChange?.(star));
  const stars = Array.from({ length: max }, (_, index) => index + 1);

  if (onChange === undefined) {
    return (
      <View
        accessible
        role="img"
        aria-label={`${label}: ${labels.starCount(value)}`}
        style={styles.stars}
      >
        {stars.map((star) => (
          <Star key={star} share={value - star + 1} size={SIDES[size]} />
        ))}
      </View>
    );
  }

  return (
    <View
      {...radioKeys}
      role="radiogroup"
      aria-label={label}
      style={[styles.stars, styles.choices]}
    >
      {stars.map((star) => (
        <MemoStarButton
          key={star}
          star={star}
          checked={star === value}
          isFilled={star <= value}
          isTabStop={star === (stars.includes(value) ? value : 1)}
          size={SIDES[size]}
          onPick={pick}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  stars: { flexDirection: 'row', alignSelf: 'flex-start', flexWrap: 'wrap' },
  choices: { gap: gapForRing(0) },
  choice: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  partOfStar: { position: 'absolute', start: 0, top: 0, overflow: 'hidden' },
});

export { Rating, type RatingProps };
