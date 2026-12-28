import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  ALONE,
  formatDay,
  Group,
  Notice,
  PlaceContext,
  Text,
  Tile,
  TileGrid,
  usePlaceStyle,
  useStableHandler,
} from '../base';
import { Segments, Stepper } from '../choices';
import { useLabels, useLocale, useTheme } from '../theme';
import { useToday } from './clock';
import { DAYS_IN_WEEK, weekdaysFrom, type Weekday } from './day';
import { weekdayName } from './format';
import { nextDays, type Repeat, type RepeatUnit } from './repeat';

interface RepeatRuleProps {
  readonly value: Repeat;
  readonly onChange: (value: Repeat) => void;
  readonly weekStart?: Weekday;
  /** The next days are counted from it. */
  readonly today?: string;
}

interface EveryProps {
  readonly every: number;
  readonly onChange: (every: number) => void;
}

interface WeekdayTileProps {
  readonly weekday: Weekday;
  readonly checked: boolean;
  readonly onToggle: (weekday: Weekday) => void;
}

const MOST: number = 99;
const NEXT_SHOWN: number = 3;

const Every: FC<EveryProps> = ({ every, onChange }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View style={[styles.every, place, { backgroundColor: colors.surface }]}>
      <PlaceContext value={ALONE}>
        <Stepper label={labels.every} value={every} min={1} max={MOST} onChange={onChange} />
      </PlaceContext>
    </View>
  );
};

const WeekdayTile: FC<WeekdayTileProps> = ({ weekday, checked, onToggle }) => {
  const locale = useLocale();

  return (
    <Tile
      role="checkbox"
      label={weekdayName(weekday, locale)}
      checked={checked}
      onPress={() => onToggle(weekday)}
    >
      <Text weight="semibold" color={checked ? 'onPrimary' : 'ink'} maxFontSizeMultiplier={1.6}>
        {weekdayName(weekday, locale, 'narrow')}
      </Text>
    </Tile>
  );
};

const MemoWeekdayTile = memo(WeekdayTile);

const RepeatRule: FC<RepeatRuleProps> = ({
  value,
  onChange,
  weekStart = 'mon',
  today: givenToday,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const today = useToday(givenToday);
  const { every, unit, on } = value;
  const isWeekly = unit === 'week';
  const week = weekdaysFrom(weekStart);

  const toggle = useStableHandler((weekday: Weekday): void => {
    if (!on.includes(weekday)) onChange({ ...value, on: [...on, weekday] });
    else if (on.length > 1) onChange({ ...value, on: on.filter((other) => other !== weekday) });
  });

  const names = isWeekly
    ? week.filter((weekday) => on.includes(weekday)).map((weekday) => weekdayName(weekday, locale))
    : [];
  const next =
    today === undefined
      ? []
      : nextDays(value, today, weekStart, NEXT_SHOWN).map((day) =>
          formatDay(day, locale, { day: 'numeric', month: 'short' }),
        );

  return (
    <Group>
      <Every every={every} onChange={(count) => onChange({ ...value, every: count })} />
      <Segments<RepeatUnit>
        label={labels.every}
        value={unit}
        onChange={(next) => onChange({ ...value, unit: next })}
        options={[
          { value: 'day', label: labels.days },
          { value: 'week', label: labels.weeks },
          { value: 'month', label: labels.months },
        ]}
      />
      {isWeekly && (
        <TileGrid columns={DAYS_IN_WEEK} role="group" aria-label={labels.days}>
          {week.map((weekday) => (
            <MemoWeekdayTile
              key={weekday}
              weekday={weekday}
              checked={on.includes(weekday)}
              onToggle={toggle}
            />
          ))}
        </TileGrid>
      )}
      <Notice icon="repeat">
        {[labels.repeats(every, unit, labels.listOf(names)), labels.nextDays(labels.listOf(next))]
          .map((sentence) => `${sentence}.`)
          .join(' ')}
      </Notice>
    </Group>
  );
};

const styles = StyleSheet.create({
  every: { paddingHorizontal: 16, paddingVertical: 8 },
});

export { RepeatRule, type RepeatRuleProps };
