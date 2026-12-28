import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section } from '@/components';

const LIST = `
import { FlatList } from 'react-native';

import { ListItem, useScrollDirection } from '@everykit/ui';

const renderOrder: ListRenderItem<Order> = ({ item }) => (
  <ListItem title={item.customer} detail={item.address} />
);

const Orders: FC<OrdersProps> = ({ orders }) => {
  const direction = useScrollDirection();

  return (
    <FlatList
      {...direction}
      data={orders}
      renderItem={renderOrder}
      keyExtractor={(order) => order.id}
    />
  );
};
`;

const STATE = `
const themes = { light: createTheme({ brand: '#1f3fbf' }) };
const CITIES = [
  { value: 'gent', label: 'Ghent' },
  { value: 'luik', label: 'Liège' },
] as const;
`;

const PerformanceScreen: FC = () => (
  <Guide path="/guides/performance">
    <Section title="What the library does">
      <Bullets
        items={[
          'It is built with React Compiler. Components keep what they worked out until a prop changes.',
          'Rows, buttons and icons, which a page has many of, skip a render when their props are the same.',
          'Formatters for dates and numbers are made once for each locale, as making one takes longer than using it.',
          'The package has no side effects, so a bundler can leave out what you do not import.',
        ]}
      />
    </Section>
    <Section title="Keep props the same">
      <Prose>
        If your app uses React Compiler too, it keeps lists and functions for you. Without it,
        create fixed options and themes outside of the component.
      </Prose>
      <Code title="options.ts">{STATE}</Code>
    </Section>
    <Section title="Long lists">
      <Prose>
        [Group](/base/group) draws all of its rows at once, which is fine for a few dozen. Use a
        `FlatList` for hundreds. [useScrollDirection](/hooks/use-scroll-direction) gives it the
        styles that right-to-left pages need on the Mac, and nothing elsewhere.
      </Prose>
      <Code title="Orders.tsx">{LIST}</Code>
      <Prose>
        [IndexedList](/navigation/indexed-list) is such a list with letters at the side.
      </Prose>
    </Section>
    <Section title="Measure a release build">
      <Prose>
        React Native is several times slower in development. Judge scrolling and typing in a release
        build, on the slowest device you support.
      </Prose>
      <Code title="Terminal">
        {`
npx expo run:android --variant release
npx expo run:ios --configuration Release
`}
      </Code>
    </Section>
  </Guide>
);

export { PerformanceScreen as default };
