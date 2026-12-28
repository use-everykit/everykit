import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, PanelRow, Pressable, Text, useMoney, usePlaceStyle, useRoom } from '../base';
import { useLabels, useTheme, type ColorName } from '../theme';
import { buttonLook } from './buttonLook';
import { Counter } from './Counter';

interface BuyButtonProps {
  /** What the button does, such as "Add rye loaf". */
  readonly children: string;
  /** For one of them. */
  readonly price: number;
  /** A code such as EUR. */
  readonly currency: string;
  readonly quantity?: number;
  /** Shows a counter above the button. */
  readonly onQuantityChange?: (quantity: number) => void;
  readonly max?: number;
  readonly disabled?: boolean;
  readonly onPress: () => void;
}

interface PartProps {
  readonly children: string;
  readonly background: ColorName;
  readonly foreground: ColorName;
  readonly isPrice?: boolean;
}

const Part: FC<PartProps> = ({ children, background, foreground, isPrice = false }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View
      style={[
        styles.part,
        place,
        { backgroundColor: colors[background] },
        !isPrice && styles.action,
      ]}
    >
      <Text weight="semibold" color={foreground}>
        {children}
      </Text>
    </View>
  );
};

const STACK_BELOW: number = 200;

/** A button that says what it costs. */
const BuyButton: FC<BuyButtonProps> = ({
  children,
  price,
  currency,
  quantity = 1,
  onQuantityChange,
  max = Infinity,
  disabled = false,
  onPress,
}) => {
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const formatPrice = useMoney(currency);
  const total = formatPrice(price * quantity);
  const { background = 'surface', foreground } = buttonLook('primary', disabled);

  return (
    <Group>
      {onQuantityChange !== undefined && (
        <PanelRow>
          <Text style={styles.quantity}>{labels.quantity}</Text>
          <Counter
            label={labels.quantity}
            value={quantity}
            min={1}
            max={max}
            onChange={onQuantityChange}
          />
        </PanelRow>
      )}
      <Pressable
        role="button"
        aria-label={`${children}, ${total}`}
        aria-disabled={disabled}
        disabled={disabled}
        onPress={onPress}
        onLayout={onLayout}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Group direction={room < STACK_BELOW ? 'column' : 'row'}>
          <Part background={background} foreground={foreground}>
            {children}
          </Part>
          <Part
            background={disabled ? background : 'accent'}
            foreground={disabled ? foreground : 'onAccent'}
            isPrice
          >
            {total}
          </Part>
        </Group>
      </Pressable>
    </Group>
  );
};

const styles = StyleSheet.create({
  part: { minHeight: 58, justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 8 },
  action: { flexGrow: 1, flexShrink: 1 },
  quantity: { flexGrow: 1, flexShrink: 1, flexBasis: 64 },
  pressed: { opacity: 0.75 },
});

export { BuyButton, type BuyButtonProps };
