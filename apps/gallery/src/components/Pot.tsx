import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { useTheme, type ColorName } from '@everykit/ui';

type PotName = 'vase' | 'cup' | 'bowl' | 'jug';
type PotBackground = 'tint' | 'accent' | 'primary';

interface PotProps {
  readonly name: PotName;
  readonly background?: PotBackground;
}

interface Paint {
  readonly clay: string;
  readonly glaze: string;
  readonly spot: string;
  readonly stem: string;
}

interface PaintNames {
  readonly clay: ColorName;
  readonly glaze: ColorName;
  readonly spot: ColorName;
  readonly stem: ColorName;
}

const PAINTS: Readonly<Record<PotBackground, PaintNames>> = {
  tint: { clay: 'primary', glaze: 'canvas', spot: 'accent', stem: 'ink' },
  accent: { clay: 'primary', glaze: 'tint', spot: 'canvas', stem: 'onAccent' },
  primary: { clay: 'accent', glaze: 'canvas', spot: 'accent', stem: 'onPrimary' },
};

const drawings: Readonly<Record<PotName, (paint: Paint) => ReactNode>> = {
  vase: ({ clay, glaze, spot, stem }) => (
    <>
      <Path
        d="M50 40c0-15-14-20-20-28M60 40c0-18 2-24 4-34M68 40c2-14 14-14 22-20"
        stroke={stem}
        strokeWidth={3}
      />
      <Circle cx={29} cy={13} r={9} fill={spot} />
      <Circle cx={64} cy={10} r={8} fill={spot} />
      <Circle cx={91} cy={20} r={8} fill={spot} />
      <Path
        d="M46 38h28c0 14 20 20 20 44 0 18-10 28-20 28H46c-10 0-20-10-20-28 0-24 20-30 20-44Z"
        fill={clay}
      />
      <Path d="M27 74c20 9 46 9 66 0 2 6 1 11 0 16-20 9-46 9-66 0-1-5-2-10 0-16Z" fill={glaze} />
    </>
  ),
  cup: ({ clay, glaze }) => (
    <>
      <Path d="M82 52h10a14 14 0 0 1 0 30H80" stroke={clay} strokeWidth={9} />
      <Path d="M26 42h58v34c0 16-10 24-22 24H48c-12 0-22-8-22-24Z" fill={clay} />
      <Path d="M26 56h58v13H26Z" fill={glaze} />
    </>
  ),
  bowl: ({ clay, glaze, spot }) => (
    <>
      <Circle cx={48} cy={46} r={15} fill={spot} />
      <Circle cx={72} cy={43} r={17} fill={glaze} />
      <Path d="M16 52h88c0 28-18 44-34 44H50C34 96 16 80 16 52Z" fill={clay} />
      <Path d="m24 72 9-8 9 8 9-8 9 8 9-8 9 8 9-8 9 8" stroke={glaze} strokeWidth={4.5} />
    </>
  ),
  jug: ({ clay, glaze }) => (
    <>
      <Path d="M76 42c24-6 26 34 2 36" stroke={clay} strokeWidth={9} />
      <Path
        d="M38 18 78 24c-2 10 6 24 6 46 0 20-8 32-18 32H50c-12 0-20-12-20-32 0-24 12-34 8-52Z"
        fill={clay}
      />
      <Circle cx={46} cy={58} r={6} fill={glaze} />
      <Circle cx={66} cy={62} r={6} fill={glaze} />
      <Circle cx={54} cy={80} r={6} fill={glaze} />
    </>
  ),
};

/** Pottery in the colors of the theme, where an app would show a photo. */
const Pot: FC<PotProps> = ({ name, background = 'tint' }) => {
  const { colors } = useTheme();
  const { clay, glaze, spot, stem } = PAINTS[background];

  return (
    <View style={[styles.picture, { backgroundColor: colors[background] }]}>
      <Svg width="100%" height="100%" viewBox="0 0 120 120" fill="none">
        {drawings[name]({
          clay: colors[clay],
          glaze: colors[glaze],
          spot: colors[spot],
          stem: colors[stem],
        })}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  picture: { flex: 1 },
});

export { Pot };
