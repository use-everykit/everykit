import { memo, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Group, plainText, Pressable, Text, usePlaceStyle, useStableHandler } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';
import { FieldBox, type InputProps } from './FieldBox';
import { ResultRow } from './ResultRow';

interface SearchToken {
  /** What it looks at, such as "from". */
  readonly name: string;
  /** Such as "Amara". */
  readonly value: string;
  readonly icon?: IconName;
}

interface TokenSearchProps extends InputProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly tokens: readonly SearchToken[];
  readonly onTokensChange: (tokens: readonly SearchToken[]) => void;
  /** Tokens to choose from. They show below the field while they fit what is typed. */
  readonly offers: readonly SearchToken[];
}

interface TokenPartProps {
  readonly token: SearchToken;
  readonly onRemove: () => void;
}

interface OfferRowProps {
  readonly offer: SearchToken;
  readonly onPick: (offer: SearchToken) => void;
}

const textOf = ({ name, value }: SearchToken): string => `${name} ${value}`;

const NamePart: FC<Pick<SearchToken, 'name'>> = ({ name }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle(12);

  return (
    <Text
      variant="label"
      weight="regular"
      color="onTint"
      aria-hidden
      style={[styles.name, place, { backgroundColor: colors.tint }]}
    >
      {name}
    </Text>
  );
};

const ValuePart: FC<TokenPartProps> = ({ token, onRemove }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle(12);

  return (
    <Pressable
      role="button"
      aria-label={labels.removeItem(textOf(token))}
      hitSlop={{ top: 4, bottom: 4 }}
      onPress={onRemove}
      style={({ pressed }) => [
        styles.value,
        place,
        { backgroundColor: colors.primary },
        pressed && styles.pressed,
      ]}
    >
      <Text variant="label" color="onPrimary" style={styles.valueText}>
        {token.value}
      </Text>
      <Icon name="x" size={16} color="onPrimary" />
    </Pressable>
  );
};

const OfferRow: FC<OfferRowProps> = ({ offer, onPick }) => (
  <ResultRow label={textOf(offer)} onPress={() => onPick(offer)}>
    {offer.icon !== undefined && <Icon name={offer.icon} size={19} color="muted" />}
    <Text style={styles.offer}>
      <Text weight="semibold">{offer.name}</Text> {offer.value}
    </Text>
  </ResultRow>
);

const MemoOfferRow = memo(OfferRow);

/** A search field that also takes filters, such as "from Amara". */
const TokenSearch: FC<TokenSearchProps> = ({
  label,
  value,
  onChange,
  tokens,
  onTokensChange,
  offers,
  ...inputProps
}) => {
  const query = plainText(value.trim());
  const chosen = new Set(tokens.map(textOf));
  const fitting = offers.filter(
    (offer) => !chosen.has(textOf(offer)) && plainText(textOf(offer)).includes(query),
  );

  const pick = useStableHandler((offer: SearchToken): void => {
    onTokensChange([...tokens, offer]);
    onChange('');
  });

  return (
    <Group>
      <FieldBox
        {...(tokens.length === 0 && { placeholder: label })}
        returnKeyType="search"
        autoCorrect={false}
        {...inputProps}
        label={label}
        value={value}
        onChange={onChange}
        icon="search"
        onKeyPress={({ nativeEvent }) => {
          if (nativeEvent.key === 'Backspace' && value === '') onTokensChange(tokens.slice(0, -1));
        }}
        tokens={tokens.map((token) => (
          <Group key={textOf(token)} direction="row" style={styles.token}>
            <NamePart name={token.name} />
            <ValuePart
              token={token}
              onRemove={() => onTokensChange(tokens.filter((other) => other !== token))}
            />
          </Group>
        ))}
      />
      {fitting.map((offer) => (
        <MemoOfferRow key={textOf(offer)} offer={offer} onPick={pick} />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  token: { maxWidth: '100%' },
  name: { minHeight: 38, paddingHorizontal: 10, paddingVertical: 8.5 },
  value: {
    flexShrink: 1,
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  valueText: { flexShrink: 1 },
  pressed: { opacity: 0.75 },
  offer: { flex: 1 },
});

export { TokenSearch, type SearchToken, type TokenSearchProps };
