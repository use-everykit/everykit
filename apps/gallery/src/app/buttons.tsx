import { useEffect, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AddStepper,
  AskButton,
  Avatar,
  Button,
  FloatingButton,
  FollowButton,
  Group,
  HoldButton,
  IconButton,
  Link,
  ListItem,
  ProgressButton,
  Reactions,
  SplitButton,
  Text,
  Toolbar,
  useTheme,
  useToast,
  type FollowState,
  type IconOption,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { buttonsText, homeText, useFormats, useText } from '@/i18n';

type Feeling = 'love' | 'good' | 'funny' | 'sad' | 'fire';

const FEELINGS: readonly Pick<IconOption<Feeling>, 'value' | 'icon'>[] = [
  { value: 'love', icon: 'heart' },
  { value: 'good', icon: 'thumb-up' },
  { value: 'funny', icon: 'face-happy' },
  { value: 'sad', icon: 'face-sad' },
  { value: 'fire', icon: 'flame' },
];

const SaveButton: FC = () => {
  const { save: text } = useText(buttonsText);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  useEffect((): (() => void) | undefined => {
    if (!isSaving) return undefined;
    const timer = setTimeout(() => setIsSaving(false), 2500);
    return (): void => clearTimeout(timer);
  }, [isSaving]);

  return (
    <Button busy={isSaving} onPress={() => setIsSaving(true)}>
      {isSaving ? text.busy : text.action}
    </Button>
  );
};

const MapDownload: FC = () => {
  const { map: text } = useText(buttonsText);
  const [percent, setPercent] = useState<number>(40);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const isDone = percent >= 100;

  useEffect((): (() => void) | undefined => {
    if (!isRunning || isDone) return undefined;
    const timer = setInterval(() => setPercent((now) => Math.min(100, now + 4)), 200);
    return (): void => clearInterval(timer);
  }, [isRunning, isDone]);

  const press = (): void => {
    if (isDone) setPercent(0);
    setIsRunning(isDone || !isRunning);
  };

  return (
    <ProgressButton
      progress={percent / 100}
      icon={isRunning ? 'pause' : 'download'}
      onPress={press}
      {...(isDone && { detail: text.size })}
    >
      {isDone ? text.done : isRunning ? text.running : text.start}
    </ProgressButton>
  );
};

const Bakery: FC = () => {
  const { bakery: text } = useText(buttonsText);
  const { price } = useFormats();
  const [loaves, setLoaves] = useState<number>(2);
  const [buns, setBuns] = useState<number>(0);

  return (
    <Group>
      <ListItem
        title={text.loaf}
        detail={price(4.8, text.currency)}
        trailing={<AddStepper label={text.loaf} value={loaves} max={6} onChange={setLoaves} />}
      />
      <ListItem
        title={text.bun}
        detail={price(2.6, text.currency)}
        trailing={<AddStepper label={text.bun} value={buns} max={6} onChange={setBuns} />}
      />
    </Group>
  );
};

const People: FC = () => {
  const { kites, radios, hidden } = useText(buttonsText).people;
  const [kiteFlyer, setKiteFlyer] = useState<FollowState>('none');
  const [collector, setCollector] = useState<FollowState>('following');
  const [stranger, setStranger] = useState<FollowState>('asked');
  const [hearsFromCollector, setHearsFromCollector] = useState<boolean>(true);

  return (
    <Group>
      <ListItem
        title={kites.name}
        detail={kites.detail}
        leading={<Avatar name={kites.name} size="small" />}
        trailing={<FollowButton name={kites.name} value={kiteFlyer} onChange={setKiteFlyer} />}
      />
      <ListItem
        title={radios.name}
        detail={radios.detail}
        leading={<Avatar name={radios.name} size="small" />}
        trailing={
          <FollowButton
            name={radios.name}
            value={collector}
            onChange={setCollector}
            notify={hearsFromCollector}
            onNotifyChange={setHearsFromCollector}
          />
        }
      />
      <ListItem
        title={hidden.name}
        detail={hidden.detail}
        leading={<Avatar name={hidden.name} size="small" />}
        trailing={
          <FollowButton name={hidden.name} value={stranger} needsApproval onChange={setStranger} />
        }
      />
    </Group>
  );
};

const Goal: FC = () => {
  const { reactions: text } = useText(buttonsText);
  const { colors, corners } = useTheme();
  const [mine, setMine] = useState<Feeling | undefined>('funny');

  return (
    <View>
      <View
        style={[styles.message, { backgroundColor: colors.surface, borderRadius: corners.outer }]}
      >
        <Text>{text.message}</Text>
      </View>
      <Reactions
        label={text.title}
        options={FEELINGS.map((feeling) => ({ ...feeling, label: text[feeling.value] }))}
        counts={{ love: 4, good: 2, funny: 7, fire: 1 }}
        value={mine}
        onChange={setMine}
        style={styles.reactions}
      />
    </View>
  );
};

const Pots: FC = () => {
  const { pots: text } = useText(buttonsText);
  const { colors, corners } = useTheme();
  const showToast = useToast();
  const [isCompact, setIsCompact] = useState<boolean>(false);

  return (
    <View
      style={[styles.pots, { backgroundColor: colors.surface, borderRadius: corners.outer * 1.65 }]}
    >
      <Button variant="plain" size="small" onPress={() => setIsCompact(!isCompact)}>
        {isCompact ? text.showText : text.hideText}
      </Button>
      <FloatingButton icon="plus" compact={isCompact} onPress={() => showToast(text.added)}>
        {text.add}
      </FloatingButton>
    </View>
  );
};

const ButtonsScreen: FC = () => {
  const {
    importance,
    save,
    sizes,
    icons,
    toolbar,
    joined,
    split,
    pots,
    link,
    hold,
    map,
    visit,
    bakery,
    people,
    reactions,
  } = useText(buttonsText);
  const { pages } = useText(homeText);
  const { day } = useFormats();
  const showToast = useToast();
  const tell = (message: string) => (): void => showToast(message);

  return (
    <Page title={pages.buttons}>
      <Section title={importance.title}>
        <Button onPress={tell(importance.paid)}>{importance.pay}</Button>
        <Button variant="secondary" onPress={tell(importance.added)}>
          {importance.add}
        </Button>
        <Button variant="accent" onPress={tell(importance.trialStarted)}>
          {importance.trial}
        </Button>
        <Button variant="outline" onPress={tell(importance.addressOpened)}>
          {importance.address}
        </Button>
        <Button variant="danger" icon="trash" onPress={tell(importance.removed)}>
          {importance.remove}
        </Button>
        <Button variant="plain" onPress={tell(importance.skipped)}>
          {importance.skip}
        </Button>
      </Section>
      <Section title={save.title}>
        <Button disabled>{save.soldOut}</Button>
        <SaveButton />
      </Section>
      <Section title={sizes.title}>
        <View style={styles.row}>
          <Button size="small" onPress={tell(sizes.small)}>
            {sizes.small}
          </Button>
          <Button onPress={tell(sizes.medium)}>{sizes.medium}</Button>
          <Button size="large" onPress={tell(sizes.large)}>
            {sizes.large}
          </Button>
        </View>
      </Section>
      <Section title={icons.title}>
        <Button icon="camera" onPress={tell(icons.cameraOpened)}>
          {icons.photo}
        </Button>
        <Button variant="secondary" trailingIcon="next" onPress={tell(icons.nextStep)}>
          {icons.next}
        </Button>
        <View style={styles.row}>
          <IconButton icon="plus" label={icons.add} variant="primary" onPress={tell(icons.added)} />
          <IconButton icon="edit" label={toolbar.edit} onPress={tell(toolbar.editing)} />
          <IconButton
            icon="share"
            label={toolbar.share}
            variant="outline"
            onPress={tell(toolbar.shared)}
          />
          <IconButton
            icon="trash"
            label={toolbar.remove}
            variant="danger"
            onPress={tell(toolbar.removed)}
          />
          <IconButton icon="more" label={icons.more} size="small" onPress={tell(icons.more)} />
        </View>
      </Section>
      <Section title={joined.title}>
        <Group direction="row" equal>
          <Button variant="secondary" onPress={tell(joined.declined)}>
            {joined.decline}
          </Button>
          <Button onPress={tell(joined.accepted)}>{joined.accept}</Button>
        </Group>
        <Group>
          <Button variant="outline" icon="mail" onPress={tell(joined.email)}>
            {joined.withEmail}
          </Button>
          <Button variant="outline" icon="phone" onPress={tell(joined.phone)}>
            {joined.withPhone}
          </Button>
          <Button variant="outline" icon="key" onPress={tell(joined.passkey)}>
            {joined.withPasskey}
          </Button>
        </Group>
      </Section>
      <Section title={split.title}>
        <SplitButton
          onPress={tell(split.sent)}
          optionsLabel={split.others}
          options={[
            { label: split.tomorrow, icon: 'clock', onPress: tell(split.sentTomorrow) },
            { label: split.online, icon: 'user', onPress: tell(split.sentOnline) },
            { label: split.quiet, icon: 'moon', onPress: tell(split.sentQuiet) },
          ]}
        >
          {split.send}
        </SplitButton>
      </Section>
      <Section title={toolbar.title}>
        <Toolbar
          label={toolbar.drawing}
          items={[
            { icon: 'edit', label: toolbar.edit, onPress: tell(toolbar.editing) },
            { icon: 'copy', label: toolbar.copy, onPress: tell(toolbar.copied) },
            { icon: 'share', label: toolbar.share, onPress: tell(toolbar.shared) },
          ]}
          overflow={[
            { icon: 'print', label: toolbar.print, onPress: tell(toolbar.printing) },
            {
              icon: 'trash',
              label: toolbar.remove,
              danger: true,
              onPress: tell(toolbar.removed),
            },
          ]}
        />
        <Text variant="small" color="muted">
          {toolbar.explanation}
        </Text>
        <Toolbar
          label={toolbar.photo}
          items={[
            { icon: 'crop', label: toolbar.crop, onPress: tell(toolbar.cropping) },
            { icon: 'rotate', label: toolbar.rotate, onPress: tell(toolbar.rotated) },
            { icon: 'sun', label: toolbar.light, onPress: tell(toolbar.light) },
            { icon: 'drop', label: toolbar.color, onPress: tell(toolbar.color) },
            { icon: 'brush', label: toolbar.draw, onPress: tell(toolbar.drawing) },
            { icon: 'text-size', label: toolbar.write, onPress: tell(toolbar.writing) },
            { icon: 'eraser', label: toolbar.erase, onPress: tell(toolbar.erasing) },
            { icon: 'layers', label: toolbar.layers, onPress: tell(toolbar.layers) },
          ]}
        />
      </Section>
      <Section title={pots.title}>
        <Pots />
      </Section>
      <Section title={link.title}>
        <Text>
          {link.before}{' '}
          <Link href="/buttons" onPress={tell(link.opened)}>
            {link.rules}
          </Link>
          .
        </Text>
      </Section>
      <Section title={hold.title}>
        <HoldButton icon="trash" onHold={tell(hold.albumDeleted)}>
          {hold.album}
        </HoldButton>
        <HoldButton icon="flag" tone="good" seconds={0.8} onHold={tell(hold.runFinished)}>
          {hold.run}
        </HoldButton>
      </Section>
      <Section title={map.title}>
        <MapDownload />
      </Section>
      <Section title={visit.title}>
        <AskButton
          question={visit.question(day('2027-03-03'))}
          action={visit.confirm}
          keep={visit.keep}
          danger
          onConfirm={tell(visit.cancelled)}
        >
          {visit.cancel}
        </AskButton>
      </Section>
      <Section title={bakery.title}>
        <Bakery />
      </Section>
      <Section title={people.title}>
        <People />
      </Section>
      <Section title={reactions.title}>
        <Goal />
      </Section>
    </Page>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  message: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 26 },
  reactions: { marginTop: -18, marginHorizontal: 10 },
  pots: { minHeight: 170, alignItems: 'flex-start', padding: 12 },
});

export { ButtonsScreen as default };
