import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Product, useTheme, useToast } from '@everykit/ui';

interface DrawingProps {
  readonly shape: string;
}

const Drawing: FC<DrawingProps> = ({ shape }) => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 120 120">
      <Path d={shape} fill={colors.primary} />
    </Svg>
  );
};

const ProductExample: FC = () => {
  const showToast = useToast();

  return (
    <View style={styles.shelf}>
      <Product
        name="Stoneware vase"
        price={18}
        was={24}
        currency="USD"
        picture={<Drawing shape="M40 24h40l-8 14c26 14 24 58-2 58H50c-26 0-28-44-2-58z" />}
        onPress={() => showToast('Opens the vase')}
      />
      <Product
        name="Soup bowl"
        price={21.5}
        currency="USD"
        picture={<Drawing shape="M22 52h76c0 22-14 38-38 38S22 74 22 52z" />}
        onPress={() => showToast('Opens the bowl')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  shelf: { flexDirection: 'row', gap: 16 },
});

export { ProductExample };
