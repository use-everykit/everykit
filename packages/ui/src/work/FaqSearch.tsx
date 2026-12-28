import { useState, type ReactElement } from 'react';
import { StyleSheet } from 'react-native';

import { Group, Text } from '../base';
import { Card, FoldOut, type FoldOutItem } from '../content';
import { SearchField } from '../fields';
import { findQuestions } from './findQuestions';

interface FaqSearchProps<Value extends string> {
  readonly label: string;
  readonly questions: readonly FoldOutItem<Value>[];
  /** What people search for. */
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  /** Shown when no question matches. */
  readonly empty: string;
}

const FaqSearch = <Value extends string>({
  label,
  questions,
  value,
  onChange,
  placeholder = label,
  empty,
}: FaqSearchProps<Value>): ReactElement => {
  /** The answers that differ from the default, which is closed, or open during a search. */
  const [turned, setTurned] = useState<readonly Value[]>([]);
  const isSearching = value.trim() !== '';
  const found = findQuestions(questions, value);
  const isOpen = (question: Value, others: readonly Value[]): boolean =>
    others.includes(question) !== isSearching;
  const valuesWhere = (matches: (question: Value) => boolean): readonly Value[] =>
    found.map((question) => question.value).filter(matches);

  return (
    <Group>
      <SearchField
        label={label}
        placeholder={placeholder}
        value={value}
        onChange={(query) => {
          setTurned([]);
          onChange(query);
        }}
      />
      {found.length === 0 ? (
        <Card role="status" style={styles.empty}>
          <Text>{empty}</Text>
        </Card>
      ) : (
        <FoldOut
          items={found}
          value={valuesWhere((question) => isOpen(question, turned))}
          onChange={(open) => setTurned(valuesWhere((question) => isOpen(question, open)))}
        />
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  empty: { paddingHorizontal: 16, paddingVertical: 14 },
});

export { FaqSearch, type FaqSearchProps };
