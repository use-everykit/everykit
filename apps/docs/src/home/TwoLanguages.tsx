import { Cairo_400Regular } from '@expo-google-fonts/cairo/400Regular';
import { Cairo_600SemiBold } from '@expo-google-fonts/cairo/600SemiBold';
import { useFonts } from 'expo-font';
import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AddStepper,
  arabicLabels,
  BuyButton,
  Calendar,
  EverykitProvider,
  Group,
  ListItem,
  useToast,
  type Theme,
} from '@everykit/ui';

import { useScheme } from '@/theme';

interface CafeTexts {
  readonly tea: string;
  readonly teaDetail: string;
  readonly cake: string;
  readonly cakeDetail: string;
  readonly order: string;
  readonly ordered: string;
}

interface TwoLanguagesProps {
  /** The one around it, to which the font for Arabic is added. */
  readonly theme: Theme;
}

const ENGLISH: CafeTexts = {
  tea: 'Mint tea',
  teaDetail: 'With fresh mint',
  cake: 'Date cake',
  cakeDetail: 'Baked today',
  order: 'Order',
  ordered: 'Order sent',
};

const ARABIC: CafeTexts = {
  tea: 'شاي بالنعناع',
  teaDetail: 'مع نعناع طازج',
  cake: 'كعكة التمر',
  cakeDetail: 'خُبزت اليوم',
  order: 'اطلب',
  ordered: 'أُرسل الطلب',
};

const ARABIC_FONTS: Theme['fonts'] = {
  regular: 'Cairo_400Regular',
  semibold: 'Cairo_600SemiBold',
  minLineHeight: 1.6,
};

const Cafe: FC<CafeTexts> = ({ tea, teaDetail, cake, cakeDetail, order, ordered }) => {
  const showToast = useToast();
  const [day, setDay] = useState<string>('2027-03-18');
  const [teas, setTeas] = useState<number>(2);
  const [cakes, setCakes] = useState<number>(1);

  return (
    <View style={styles.cafe}>
      <Group>
        <ListItem
          title={tea}
          detail={teaDetail}
          trailing={<AddStepper label={tea} value={teas} max={6} onChange={setTeas} />}
        />
        <ListItem
          title={cake}
          detail={cakeDetail}
          trailing={<AddStepper label={cake} value={cakes} max={6} onChange={setCakes} />}
        />
        <BuyButton
          price={teas * 2.5 + cakes * 4}
          currency="EUR"
          disabled={teas + cakes === 0}
          onPress={() => showToast(ordered)}
        >
          {order}
        </BuyButton>
      </Group>
      <Calendar value={day} today="2027-03-12" onChange={setDay} />
    </View>
  );
};

const TwoLanguages: FC<TwoLanguagesProps> = ({ theme }) => {
  const scheme = useScheme();
  useFonts({ Cairo_400Regular, Cairo_600SemiBold });
  const arabicTheme: Theme = { ...theme, fonts: ARABIC_FONTS };

  return (
    <div className="columns">
      <Cafe {...ENGLISH} />
      <div lang="ar">
        <EverykitProvider
          theme={arabicTheme}
          scheme={scheme}
          locale="ar"
          direction="rtl"
          labels={arabicLabels}
          numerals="arab"
          monthNames="levant"
        >
          <Cafe {...ARABIC} />
        </EverykitProvider>
      </div>
    </div>
  );
};

const styles = StyleSheet.create({
  cafe: { gap: 20 },
});

export { TwoLanguages };
