import { type FC, type ReactElement } from 'react';
import { StyleSheet } from 'react-native';

import { toggled, useNumber, useStableHandler } from '../base';
import { useLabels } from '../theme';
import { WatchButton } from './WatchButton';
import { WatchList } from './WatchList';
import { WatchRow } from './WatchRow';
import { WatchText } from './WatchText';

interface WatchTask<Value extends string> {
  readonly value: Value;
  readonly label: string;
  /** Such as "Before 17:00", or how many to buy. */
  readonly detail?: string;
}

interface WatchTasksProps<Value extends string> {
  readonly tasks: readonly WatchTask<Value>[];
  /** The ones that are ticked off. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
  /** Puts a button below the list to add something. */
  readonly onAdd?: () => void;
}

interface TaskProps {
  readonly label: string;
  readonly detail: string | undefined;
  readonly index: number;
  readonly checked: boolean;
  readonly onToggle: (index: number) => void;
}

const Task: FC<TaskProps> = ({ label, detail, index, checked, onToggle }) => (
  <WatchRow
    title={label}
    {...(detail !== undefined && { detail })}
    checked={checked}
    onPress={() => onToggle(index)}
  />
);

/** Things to do or to buy, with how many are done. Goes in a `WatchScreen`. */
const WatchTasks = <Value extends string>({
  tasks,
  value,
  onChange,
  onAdd,
}: WatchTasksProps<Value>): ReactElement => {
  const labels = useLabels();
  const number = useNumber();
  const done = tasks.filter((task) => value.includes(task.value)).length;

  const toggle = useStableHandler((index: number): void => {
    const task = tasks[index];
    if (task !== undefined) onChange(toggled(value, task.value));
  });

  return (
    <>
      <WatchText variant="small" color="muted" aria-live="polite" style={styles.count}>
        {labels.outOf(number(done), number(tasks.length))}
      </WatchText>
      <WatchList>
        {tasks.map((task, index) => (
          <Task
            key={task.value}
            label={task.label}
            detail={task.detail}
            index={index}
            checked={value.includes(task.value)}
            onToggle={toggle}
          />
        ))}
      </WatchList>
      {onAdd !== undefined && (
        <WatchButton variant="secondary" icon="plus" onPress={onAdd}>
          {labels.add}
        </WatchButton>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  count: { marginTop: -8, textAlign: 'center' },
});

export { WatchTasks, type WatchTask, type WatchTasksProps };
