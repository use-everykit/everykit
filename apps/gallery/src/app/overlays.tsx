import { useState, type FC } from 'react';
import { StyleSheet, View, type TextStyle } from 'react-native';
import { Circle, Path } from 'react-native-svg';

import {
  Button,
  CommandSearch,
  ContextMenu,
  Dialog,
  Group,
  Hint,
  Icon,
  IconButton,
  Menu,
  RadioGroup,
  SelectionToolbar,
  Sheet,
  Text,
  useActionSheet,
  useConfirm,
  useTheme,
  useToast,
  WhatIsNew,
} from '@everykit/ui';

import { Drawing, Page, Section } from '@/components';
import { homeText, overlaysText, useText } from '@/i18n';

type Order = 'newest' | 'price' | 'rating';
type WordStyle = 'bold' | 'italic' | 'underline' | 'strike' | 'marker';

const Harbour: FC = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.photo}>
      <Drawing width={320} height={190} background={colors.noteTint}>
        <Circle cx={246} cy={48} r={22} fill={colors.accent} />
        <Path
          fill={colors.line}
          d="m-840 104 110-30 90 22 120-44 130 50 110-36 120 28 160 10 84-46 70 40 60-26 106 44 120-34 100 26 140-52 130 48 150-30 200 42v40H-840z"
        />
        <Path fill={colors.note} d="M-840 112h2000v78H-840z" />
        <Path fill={colors.surface} d="M150 132h84l-15 22h-55zM186 60v66h-34z" />
        <Path fill={colors.accent} d="M192 76v50h26z" />
      </Drawing>
    </View>
  );
};

const Recording: FC = () => {
  const { recording: text, undo } = useText(overlaysText);
  const showToast = useToast();

  return (
    <View style={styles.recording}>
      <View style={styles.text}>
        <Text>{text.name}</Text>
        <Text variant="small" color="muted">
          {text.length}
        </Text>
      </View>
      <Menu
        label={text.options}
        items={[
          { label: text.rename, icon: 'edit', onPress: () => showToast(text.typeName) },
          {
            label: text.move,
            icon: 'folder',
            items: text.folders.map((folder) => ({
              label: folder,
              onPress: () => showToast(text.moved(folder)),
            })),
          },
          {
            label: text.remind,
            icon: 'alarm',
            items: [
              { label: text.tonight, onPress: () => showToast(text.remindsTonight) },
              { label: text.tomorrow, onPress: () => showToast(text.remindsTomorrow) },
            ],
          },
          {
            label: text.share,
            icon: 'share',
            disabled: true,
            onPress: () => showToast(text.shared),
          },
          {
            label: text.remove,
            icon: 'trash',
            danger: true,
            onPress: () => showToast(text.removed, { action: undo }),
          },
        ]}
      >
        {(trigger) => <IconButton {...trigger} icon="more" label={text.options} />}
      </Menu>
    </View>
  );
};

const linesOf = (look: readonly WordStyle[]): TextStyle['textDecorationLine'] => {
  const isUnderlined = look.includes('underline');
  if (look.includes('strike')) return isUnderlined ? 'underline line-through' : 'line-through';
  return isUnderlined ? 'underline' : 'none';
};

const Writing: FC = () => {
  const { writing: text } = useText(overlaysText);
  const { colors, corners } = useTheme();
  const [look, setLook] = useState<readonly WordStyle[]>(['bold']);
  const isMarked = look.includes('marker');

  return (
    <View style={styles.writing}>
      <View style={styles.tools}>
        <SelectionToolbar
          label={text.label}
          value={look}
          onChange={setLook}
          tools={[
            { value: 'bold', label: text.bold, icon: 'bold' },
            { value: 'italic', label: text.italic, icon: 'italic' },
            { value: 'underline', label: text.underline, icon: 'underline' },
            { value: 'strike', label: text.strike, icon: 'strike' },
            { value: 'marker', label: text.marker, icon: 'brush' },
          ]}
        />
      </View>
      <Text>
        {text.before}{' '}
        <Text
          weight={look.includes('bold') ? 'semibold' : 'regular'}
          color={isMarked ? 'onAccent' : 'onTint'}
          style={[
            {
              backgroundColor: isMarked ? colors.accent : colors.tint,
              borderRadius: corners.joined,
            },
            look.includes('italic') && styles.italic,
            { textDecorationLine: linesOf(look) },
          ]}
        >
          {text.selected}
        </Text>
        {text.after}
      </Text>
    </View>
  );
};

const OverlaysScreen: FC = () => {
  const {
    pot,
    photo,
    recording,
    harbour,
    dialogs,
    sheets,
    sort,
    toasts,
    undo,
    glaze,
    writing,
    search,
    news,
    kiln,
  } = useText(overlaysText);
  const { pages } = useText(homeText);
  const confirm = useConfirm();
  const pickAction = useActionSheet();
  const showToast = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [isSheetOpen, setIsSheetOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isNewsOpen, setIsNewsOpen] = useState<boolean>(false);
  const [order, setOrder] = useState<Order>('newest');
  const tell = (message: string) => (): void => showToast(message);

  const deletePot = async (): Promise<void> => {
    const isConfirmed = await confirm({
      title: pot.title,
      message: pot.message,
      action: pot.action,
      danger: true,
    });
    if (isConfirmed) showToast(pot.deleted);
  };

  const changePhoto = async (): Promise<void> => {
    const choice = await pickAction({
      title: photo.title,
      options: [
        { value: 'camera', label: photo.camera },
        { value: 'library', label: photo.library },
        { value: 'remove', label: photo.remove, danger: true },
      ],
    });
    if (choice === 'remove') showToast(photo.removed, { icon: 'check' });
    else if (choice !== undefined)
      showToast(choice === 'camera' ? photo.cameraOpened : photo.libraryOpened);
  };

  return (
    <Page title={pages.overlays}>
      <Section title={recording.title}>
        <Recording />
      </Section>
      <Section title={harbour.title}>
        <ContextMenu
          label={harbour.photo}
          items={[
            { label: harbour.save, icon: 'download', onPress: tell(harbour.saved) },
            { label: harbour.send, icon: 'send', onPress: tell(harbour.sent) },
            { label: harbour.cover, icon: 'image', onPress: tell(harbour.newCover) },
            {
              label: harbour.remove,
              icon: 'trash',
              danger: true,
              onPress: tell(harbour.removed),
            },
          ]}
        >
          <Harbour />
        </ContextMenu>
      </Section>
      <Section title={dialogs.title}>
        <Button variant="secondary" onPress={() => setIsDialogOpen(true)}>
          {dialogs.kiln}
        </Button>
        <Button variant="danger" onPress={() => void deletePot()}>
          {dialogs.pot}
        </Button>
      </Section>
      <Section title={sheets.title}>
        <Button variant="secondary" onPress={() => setIsSheetOpen(true)}>
          {sort.title}
        </Button>
        <Button variant="secondary" onPress={() => void changePhoto()}>
          {sheets.photo}
        </Button>
      </Section>
      <Section title={toasts.title}>
        <Group>
          <Button
            variant="secondary"
            onPress={() =>
              showToast(toasts.jugRemoved, {
                action: undo,
                onAction: tell(toasts.jugBack),
              })
            }
          >
            {toasts.jug}
          </Button>
          <Button
            variant="secondary"
            onPress={() => showToast(toasts.linkCopied, { icon: 'check' })}
          >
            {toasts.link}
          </Button>
          <Button
            variant="secondary"
            onPress={() => showToast(toasts.paid, { tone: 'good', icon: 'check' })}
          >
            {toasts.invoice}
          </Button>
          <Button
            variant="secondary"
            onPress={() =>
              showToast(toasts.failed, {
                tone: 'bad',
                icon: 'warn',
                action: toasts.retry,
                onAction: tell(toasts.retrying),
              })
            }
          >
            {toasts.offline}
          </Button>
        </Group>
      </Section>
      <Section title={glaze.title}>
        <View style={styles.glaze}>
          <Text>{glaze.name}</Text>
          <Hint label={glaze.about} text={glaze.hint}>
            <Icon name="info" />
          </Hint>
        </View>
      </Section>
      <Section title={writing.title}>
        <Writing />
      </Section>
      <Section title={search.title}>
        <Button variant="secondary" icon="search" onPress={() => setIsSearchOpen(true)}>
          {search.open}
        </Button>
      </Section>
      <Section title={news.section}>
        <Button variant="secondary" onPress={() => setIsNewsOpen(true)}>
          {news.open}
        </Button>
      </Section>
      <Dialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title={kiln.title}
        actions={
          <Group>
            <Button onPress={() => setIsDialogOpen(false)}>{kiln.wait}</Button>
            <Button variant="secondary" onPress={() => setIsDialogOpen(false)}>
              {kiln.open}
            </Button>
          </Group>
        }
      >
        {kiln.text}
      </Dialog>
      <Sheet
        open={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        title={sort.title}
        footer={<Button onPress={() => setIsSheetOpen(false)}>{sort.show}</Button>}
      >
        <RadioGroup
          label={sort.title}
          value={order}
          onChange={setOrder}
          options={[
            { value: 'newest', label: sort.newest },
            { value: 'price', label: sort.price },
            { value: 'rating', label: sort.rating },
          ]}
        />
      </Sheet>
      <CommandSearch
        open={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        placeholder={search.placeholder}
        commands={[
          {
            icon: 'calendar',
            label: search.appointment,
            keys: ['N'],
            onPress: tell(search.appointmentOpened),
          },
          {
            icon: 'user',
            label: search.patient,
            keys: ['F'],
            onPress: tell(search.patientOpened),
          },
          {
            icon: 'print',
            label: search.print,
            keys: ['ctrl', 'P'],
            onPress: tell(search.printing),
          },
          {
            icon: 'moon',
            label: search.dark,
            keys: ['ctrl', 'D'],
            onPress: tell(search.darkened),
          },
          {
            icon: 'lock',
            label: search.lock,
            keys: ['ctrl', 'L'],
            onPress: tell(search.locked),
          },
        ]}
      />
      <WhatIsNew
        open={isNewsOpen}
        onClose={() => setIsNewsOpen(false)}
        version="8.2"
        title={news.title}
        message={news.message}
        changes={[
          { icon: 'ticket', text: news.seats },
          { icon: 'volume', text: news.horn },
        ]}
        action={news.action}
        onAction={tell(news.season)}
      />
    </Page>
  );
};

const styles = StyleSheet.create({
  tools: { alignSelf: 'flex-start' },
  recording: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  text: { flex: 1 },
  photo: { height: 190, borderRadius: 22, overflow: 'hidden' },
  glaze: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  writing: { gap: 7 },
  italic: { fontStyle: 'italic' },
});

export { OverlaysScreen as default };
