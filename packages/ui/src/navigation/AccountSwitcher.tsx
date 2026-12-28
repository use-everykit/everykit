import { type FC, type ReactElement } from 'react';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { Choice, Group, radioKeys, tabStop, Text, usePlaceStyle } from '../base';
import { Avatar, IconTile, ListItem } from '../content';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface Account<Value extends string> {
  readonly value: Value;
  readonly name: string;
  /** Such as "Personal" or "4 unread". */
  readonly detail: string;
  readonly source?: ImageSourcePropType;
}

interface AccountSwitcherProps<Value extends string> {
  readonly label: string;
  readonly accounts: readonly Account<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
  readonly onAdd: () => void;
}

interface AccountRowProps {
  readonly account: Account<string>;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPress: () => void;
}

const AccountRow: FC<AccountRowProps> = ({ account, checked, isTabStop, onPress }) => {
  const { name, detail, source } = account;
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Choice
      role="radio"
      label={`${name}, ${detail}`}
      checked={checked}
      isTabStop={isTabStop}
      onPress={onPress}
      style={[styles.row, place, { backgroundColor: checked ? colors.tint : colors.surface }]}
    >
      <Avatar
        name={name}
        variant={checked ? 'primary' : 'secondary'}
        {...(source !== undefined && { source })}
      />
      <View style={styles.text}>
        <Text weight="semibold" color={checked ? 'onTint' : 'ink'}>
          {name}
        </Text>
        <Text variant="small" color={checked ? 'onTint' : 'muted'}>
          {detail}
        </Text>
      </View>
      {checked && <Icon name="check" color="onTint" />}
    </Choice>
  );
};

const AccountSwitcher = <Value extends string>({
  label,
  accounts,
  value,
  onChange,
  onAdd,
}: AccountSwitcherProps<Value>): ReactElement => {
  const labels = useLabels();
  const stop = tabStop(accounts, value);

  return (
    <Group>
      <Group {...radioKeys} role="radiogroup" aria-label={label}>
        {accounts.map((account) => (
          <AccountRow
            key={account.value}
            account={account}
            checked={account.value === value}
            isTabStop={account.value === stop}
            onPress={() => onChange(account.value)}
          />
        ))}
      </Group>
      <ListItem
        leading={
          <View style={styles.add}>
            <IconTile icon="plus" />
          </View>
        }
        title={labels.addAccount}
        trailing={null}
        onPress={onAdd}
      />
    </Group>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  text: { flex: 1 },
  // As wide as an avatar, so the names line up.
  add: { width: 44, alignItems: 'center' },
});

export { AccountSwitcher, type Account, type AccountSwitcherProps };
