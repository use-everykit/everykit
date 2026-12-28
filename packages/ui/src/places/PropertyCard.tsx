import { type FC, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { Group, Text, useMoney, useRoom } from '../base';
import { Card, Picture, Tappable } from '../content';
import { Icon, type IconName } from '../icons';

interface PropertyFact {
  readonly icon: IconName;
  /** Such as "2 rooms" or "64 m²". */
  readonly text: string;
}

interface PropertyCardProps {
  /** Fills the box it is in. */
  readonly picture: ReactNode;
  readonly price: number;
  /** A code such as EUR. */
  readonly currency: string;
  /** Such as "a month". Leave it out for a home on sale. */
  readonly period?: string;
  readonly detail: string;
  /** Two or three. */
  readonly facts: readonly PropertyFact[];
  readonly onPress?: () => void;
}

const STACK_BELOW: number = 230;

const PropertyCard: FC<PropertyCardProps> = ({
  picture,
  price,
  currency,
  period,
  detail,
  facts,
  onPress,
}) => {
  const money = useMoney(currency);
  const { room, onLayout } = useRoom();
  const amount = money(price, { short: true });
  const title = period === undefined ? amount : `${amount} ${period}`;
  const label = [title, detail, ...facts.map((fact) => fact.text)].join(', ');

  return (
    <Tappable label={label} onPress={onPress}>
      <Group onLayout={onLayout}>
        <Picture height={190}>{picture}</Picture>
        <Card style={styles.text}>
          <Text variant="title" role="none">
            {title}
          </Text>
          <Text>{detail}</Text>
        </Card>
        <Group direction={room < STACK_BELOW ? 'column' : 'row'} equal>
          {facts.map(({ icon, text }) => (
            <Card key={text} style={styles.fact}>
              <Icon name={icon} />
              <Text weight="semibold">{text}</Text>
            </Card>
          ))}
        </Group>
      </Group>
    </Tappable>
  );
};

const styles = StyleSheet.create({
  text: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  fact: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
});

export { PropertyCard, type PropertyCardProps, type PropertyFact };
