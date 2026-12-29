import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  BUTTON_GAP,
  Choice,
  Text,
  toggled,
  usePlaceStyle,
  useRoom,
  useStableHandler,
  type Option,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';
import { MatrixRow } from './MatrixRow';

interface PermissionRole<Name extends string> extends Option<Name> {
  /** For someone whose rights cannot be changed, such as the owner. */
  readonly locked?: boolean;
}

/** Who may do what: the roles that are allowed each action. */
type Permissions<Action extends string, Name extends string> = Readonly<
  Record<Action, readonly Name[]>
>;

interface PermissionGridProps<Action extends string, Name extends string> {
  readonly label: string;
  readonly roles: readonly PermissionRole<Name>[];
  readonly actions: readonly Option<Action>[];
  readonly value: Permissions<Action, Name>;
  readonly onChange: (value: Permissions<Action, Name>) => void;
}

interface CellProps {
  readonly label: string;
  /** Shown inside the cell when there is no room for headings. */
  readonly name: string | undefined;
  readonly isAllowed: boolean;
  readonly isLocked: boolean;
  /** The index of what is allowed, and of who may do it. */
  readonly action: number;
  readonly role: number;
  readonly onToggle: (action: number, role: number) => void;
}

const ROOM_FOR_HEADINGS: number = 290;

const cellIcon = (isAllowed: boolean, isLocked: boolean): IconName => {
  if (isLocked) return 'lock';
  return isAllowed ? 'check' : 'minus';
};

const Cell: FC<CellProps> = ({ label, name, isAllowed, isLocked, action, role, onToggle }) => {
  const { colors, corners } = useTheme();
  const place = usePlaceStyle(corners.outer * 0.82);
  const color = isAllowed ? 'onTint' : 'muted';

  return (
    <Choice
      role="checkbox"
      label={label}
      checked={isAllowed}
      disabled={isLocked}
      fades={false}
      onPress={() => onToggle(action, role)}
      style={[styles.cell, place, { backgroundColor: isAllowed ? colors.tint : colors.surface }]}
    >
      {name !== undefined && (
        <Text variant="small" color={color} style={styles.role}>
          {name}
        </Text>
      )}
      <Icon
        name={cellIcon(isAllowed, isLocked)}
        size={isAllowed && !isLocked ? 24 : 19}
        color={color}
      />
    </Choice>
  );
};

const MemoCell = memo(Cell);

const PermissionGrid = <Action extends string, Name extends string>({
  label,
  roles,
  actions,
  value,
  onChange,
}: PermissionGridProps<Action, Name>): ReactElement => {
  const { room, onLayout } = useRoom();
  const isStacked = room < ROOM_FOR_HEADINGS;

  const toggle = useStableHandler((actionIndex: number, roleIndex: number): void => {
    const action = actions[actionIndex]?.value;
    const role = roles[roleIndex]?.value;
    if (action === undefined || role === undefined) return;
    onChange({ ...value, [action]: toggled(value[action], role) });
  });

  return (
    <View role="group" aria-label={label} onLayout={onLayout} style={styles.grid}>
      {!isStacked && (
        <MatrixRow heading={null} isStacked={false}>
          {roles.map((role) => (
            <Text key={role.value} variant="label" style={[styles.column, styles.role]}>
              {role.label}
            </Text>
          ))}
        </MatrixRow>
      )}
      {actions.map((action, actionIndex) => (
        <MatrixRow key={action.value} isStacked={isStacked} heading={<Text>{action.label}</Text>}>
          {roles.map((role, roleIndex) => (
            <MemoCell
              key={role.value}
              label={`${role.label}, ${action.label}`}
              name={isStacked ? role.label : undefined}
              isAllowed={value[action.value].includes(role.value)}
              isLocked={role.locked === true}
              action={actionIndex}
              role={roleIndex}
              onToggle={toggle}
            />
          ))}
        </MatrixRow>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: { gap: BUTTON_GAP },
  column: { flex: 1, paddingBottom: 4 },
  role: { textAlign: 'center' },
  cell: { minHeight: 52, alignItems: 'center', justifyContent: 'center', padding: 4 },
});

export { PermissionGrid, type PermissionGridProps, type PermissionRole, type Permissions };
