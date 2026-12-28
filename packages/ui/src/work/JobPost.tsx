import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Choice, Group, Text, useRoom } from '../base';
import { Card, type Fact } from '../content';
import { Icon } from '../icons';
import { useLabels } from '../theme';

interface JobPostProps {
  readonly title: string;
  /** Who offers it and where. */
  readonly company: string;
  /** Two or three short ones, such as the pay and the hours. */
  readonly facts: readonly Fact[];
  readonly text: string;
  /** Such as until when people can apply. */
  readonly note?: string;
  readonly saved: boolean;
  readonly onSavedChange: (saved: boolean) => void;
  readonly applied?: boolean;
  readonly onApply: () => void;
}

const FACT_WIDTH: number = 110;

const JobPost: FC<JobPostProps> = ({
  title,
  company,
  facts,
  text,
  note,
  saved,
  onSavedChange,
  applied = false,
  onApply,
}) => {
  const labels = useLabels();
  const { room, onLayout } = useRoom();

  return (
    <View onLayout={onLayout}>
      <Group>
        <Card style={styles.header}>
          <View style={styles.names}>
            <Text variant="title">{title}</Text>
            <Text>{company}</Text>
          </View>
          <Choice
            role="switch"
            label={labels.saveItem(title)}
            checked={saved}
            onPress={() => onSavedChange(!saved)}
            style={styles.save}
          >
            <Icon name="bookmark" variant={saved ? 'solid' : 'line'} />
          </Choice>
        </Card>
        <Group direction={room < facts.length * FACT_WIDTH ? 'column' : 'row'} equal>
          {facts.map(({ term, detail }) => (
            <Card key={term} style={styles.cell}>
              <Text variant="small" color="muted">
                {term}
              </Text>
              <Text weight="semibold">{detail}</Text>
            </Card>
          ))}
        </Group>
        <Card style={styles.cell}>
          <Text>{text}</Text>
          {note !== undefined && (
            <Text variant="small" color="muted">
              {note}
            </Text>
          )}
        </Card>
        {applied ? (
          <Button disabled icon="check">
            {labels.applied}
          </Button>
        ) : (
          <Button onPress={onApply}>{labels.applyForJob}</Button>
        )}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', gap: 12, paddingStart: 16, paddingEnd: 8, paddingVertical: 14 },
  names: { flex: 1, gap: 4 },
  save: { width: 44, height: 44, marginTop: -5, alignItems: 'center', justifyContent: 'center' },
  cell: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
});

export { JobPost, type JobPostProps };
