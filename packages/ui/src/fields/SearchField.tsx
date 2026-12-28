import { memo, type FC, type ReactElement, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { IconButton } from '../actions';
import { Group, PanelRow, Text, useStableHandler, type Option } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels } from '../theme';
import { FieldBox, type InputProps } from './FieldBox';
import { Highlight } from './Highlight';
import { ResultRow } from './ResultRow';

interface SearchResult<Value extends string> extends Option<Value> {
  /** At the end of the row, such as a price. */
  readonly detail?: string;
}

interface SearchFieldProps<Value extends string> extends InputProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** What the query found. They show below the field once people type. */
  readonly results?: readonly SearchResult<Value>[];
  readonly onPick?: (value: Value) => void;
  /** At the end of the empty field, such as a button to speak. */
  readonly trailing?: ReactNode;
}

interface ResultProps {
  readonly label: string;
  readonly icon: IconName | undefined;
  readonly detail: string | undefined;
  readonly query: string;
  readonly index: number;
  readonly onPick: (index: number) => void;
}

const Result: FC<ResultProps> = ({ label, icon, detail, query, index, onPick }) => (
  <ResultRow
    label={detail === undefined ? label : `${label}, ${detail}`}
    onPress={() => onPick(index)}
  >
    {icon !== undefined && <Icon name={icon} size={19} color="muted" />}
    <Highlight match={query} style={styles.name}>
      {label}
    </Highlight>
    {detail !== undefined && (
      <Text variant="small" color="muted">
        {detail}
      </Text>
    )}
  </ResultRow>
);

const MemoResult = memo(Result);

const SearchField = <Value extends string = string>({
  label,
  value,
  onChange,
  results,
  onPick,
  trailing,
  ...inputProps
}: SearchFieldProps<Value>): ReactElement => {
  const labels = useLabels();
  const query = value.trim();
  const pick = useStableHandler((index: number): void => {
    const result = results?.[index];
    if (result !== undefined) onPick?.(result.value);
  });
  const isSearching = results !== undefined && query !== '';

  return (
    <Group>
      <FieldBox
        placeholder={label}
        returnKeyType="search"
        autoCorrect={false}
        {...inputProps}
        label={label}
        value={value}
        onChange={onChange}
        icon="search"
        endPadding={8}
        trailing={
          value === '' ? (
            trailing
          ) : (
            <IconButton
              icon="x"
              label={labels.clear}
              size="small"
              variant="plain"
              onPress={() => onChange('')}
            />
          )
        }
      />
      {isSearching &&
        results.map((result, index) => (
          <MemoResult
            key={result.value}
            label={result.label}
            icon={result.icon}
            detail={result.detail}
            query={query}
            index={index}
            onPick={pick}
          />
        ))}
      {isSearching && results.length === 0 && (
        <PanelRow role="status">
          <Text style={styles.name}>{labels.nothingFound}</Text>
        </PanelRow>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  name: { flex: 1 },
});

export { SearchField, type SearchFieldProps, type SearchResult };
