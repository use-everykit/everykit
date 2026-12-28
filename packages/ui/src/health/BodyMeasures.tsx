import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { fontStyle, Group, Text, useRoom } from '../base';
import { Segments } from '../choices';
import { FieldBox } from '../fields';
import { useLabels, useTheme, type Labels } from '../theme';
import { fromFeet, fromPounds, toFeet, toPounds, type BodySize, type UnitSystem } from './bodySize';
import { useAmount, type AmountOptions } from './useAmount';

interface BodyMeasuresProps {
  readonly units: UnitSystem;
  readonly onUnitsChange: (units: UnitSystem) => void;
  /** In kilos and centimetres, whichever units show. */
  readonly value: BodySize;
  readonly onChange: (value: BodySize) => void;
}

interface MeasureProps extends AmountOptions {
  readonly caption: string;
  /** Read aloud with the name of the unit. */
  readonly name: string;
  readonly unit: keyof Labels['unitNames'];
  readonly isStacked: boolean;
}

/** For each box. With less, they go below each other. */
const BOX_WIDTH: number = 115;

const Measure: FC<MeasureProps> = ({ caption, name, unit, isStacked, ...options }) => {
  const { fonts } = useTheme();
  const labels = useLabels();
  const { value, onChange } = useAmount(options);

  return (
    <FieldBox
      label={caption}
      aria-label={`${name}, ${labels.unitNames[unit]}`}
      hasCaption
      isLeftToRight
      value={value}
      onChange={onChange}
      keyboardType={options.places === 0 ? 'number-pad' : 'decimal-pad'}
      maxFontSizeMultiplier={1.55}
      trailing={
        <Text color="muted" style={styles.unit}>
          {labels.unitSigns[unit]}
        </Text>
      }
      style={!isStacked && styles.box}
      inputStyle={[styles.amount, fontStyle(fonts, 'semibold')]}
    />
  );
};

const BodyMeasures: FC<BodyMeasuresProps> = ({ units, onUnitsChange, value, onChange }) => {
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const isMetric = units === 'metric';
  const isStacked = room < BOX_WIDTH * 2;
  const hasRoomForAll = room >= BOX_WIDTH * 3;
  const pair = isStacked ? 'column' : 'row';
  const height = toFeet(value.cm);
  const setWeight = (kg: number | undefined): void => onChange({ ...value, kg });
  const setHeight = (cm: number | undefined): void => onChange({ ...value, cm });

  return (
    <View onLayout={onLayout}>
      <Group>
        <Segments
          label={labels.units}
          value={units}
          onChange={onUnitsChange}
          options={[
            { value: 'metric', label: labels.metricUnits },
            { value: 'imperial', label: labels.imperialUnits },
          ]}
        />
        {isMetric ? (
          <Group key="metric" direction={pair}>
            <Measure
              caption={labels.weight}
              name={labels.weight}
              unit="kg"
              places={1}
              value={value.kg}
              onChange={setWeight}
              isStacked={isStacked}
            />
            <Measure
              caption={labels.height}
              name={labels.height}
              unit="cm"
              places={0}
              value={value.cm}
              onChange={setHeight}
              isStacked={isStacked}
            />
          </Group>
        ) : (
          <Group key="imperial" direction={hasRoomForAll ? 'row' : 'column'}>
            <Measure
              caption={labels.weight}
              name={labels.weight}
              unit="lb"
              places={0}
              value={toPounds(value.kg)}
              onChange={(pounds) => setWeight(fromPounds(pounds))}
              isStacked={!hasRoomForAll}
            />
            <Group direction={pair} style={hasRoomForAll && styles.two}>
              <Measure
                caption={labels.height}
                name={labels.height}
                unit="ft"
                places={0}
                value={height.feet}
                onChange={(feet) => setHeight(fromFeet({ ...height, feet }))}
                isStacked={isStacked}
              />
              <Measure
                caption={labels.inches}
                name={labels.height}
                unit="in"
                places={0}
                value={height.inches}
                onChange={(inches) => setHeight(fromFeet({ ...height, inches }))}
                isStacked={isStacked}
              />
            </Group>
          </Group>
        )}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  box: { flex: 1 },
  two: { flex: 2 },
  amount: { fontSize: 24 },
  unit: { alignSelf: 'flex-end', paddingBottom: 9 },
});

export { BodyMeasures, type BodyMeasuresProps };
