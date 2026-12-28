import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IconButton } from '../actions';
import { Group, Text, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';
import { Field } from './Field';
import { FieldBox } from './FieldBox';

interface Coupon {
  readonly code: string;
  /** What it gives, such as "15% off". */
  readonly title: string;
  readonly detail?: string;
}

interface CouponFieldProps {
  readonly label: string;
  readonly applied: Coupon | undefined;
  /** Gets the code in capitals. */
  readonly onApply: (code: string) => void;
  readonly onRemove: () => void;
  readonly error?: string | undefined;
}

const Ticket: FC<Coupon> = ({ code, title, detail }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.ticket, place]}>
      <View style={[styles.title, { backgroundColor: colors.accent }]}>
        <Text variant="heading" color="onAccent" role="none">
          {title}
        </Text>
      </View>
      <View style={[styles.code, { backgroundColor: colors.tint }]}>
        <Text weight="semibold" color="onTint">
          {code}
        </Text>
        {detail !== undefined && (
          <Text variant="small" color="onTint">
            {detail}
          </Text>
        )}
      </View>
    </View>
  );
};

const CouponField: FC<CouponFieldProps> = ({ label, applied, onApply, onRemove, error }) => {
  const labels = useLabels();
  const [draft, setDraft] = useState<string>('');

  const apply = (): void => {
    const code = draft.trim().toUpperCase();
    if (code !== '') onApply(code);
  };

  if (applied !== undefined) {
    return (
      <Group direction="row" role="status" aria-label={label}>
        <Ticket {...applied} />
        <IconButton
          icon="x"
          label={labels.removeItem(applied.code)}
          onPress={() => {
            setDraft('');
            onRemove();
          }}
        />
      </Group>
    );
  }

  return (
    <Field label={label} error={error}>
      <Group direction="row">
        <FieldBox
          label={label}
          value={draft}
          onChange={setDraft}
          icon="ticket"
          isLeftToRight
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={apply}
          isWrong={error !== undefined}
          style={styles.field}
        />
        <Button variant="secondary" onPress={apply}>
          {labels.apply}
        </Button>
      </Group>
    </Field>
  );
};

const styles = StyleSheet.create({
  ticket: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 2, overflow: 'hidden' },
  title: {
    minHeight: 66,
    flexGrow: 1,
    justifyContent: 'center',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  code: {
    flexGrow: 3,
    flexShrink: 1,
    flexBasis: 120,
    justifyContent: 'center',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  field: { flex: 1 },
});

export { CouponField, type Coupon, type CouponFieldProps };
