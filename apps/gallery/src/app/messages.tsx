import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  BackgroundJob,
  DeviceList,
  Empty,
  LimitReached,
  ListEnd,
  Notice,
  PermissionPrompt,
  Placeholder,
  RatePrompt,
  SuccessPage,
  TrialNotice,
  TypeToConfirm,
  UndoHistory,
  useToast,
} from '@everykit/ui';

import { Page, Pot, Section } from '@/components';
import { homeText, messagesText, useFormats, useText } from '@/i18n';

const KITCHEN = ['pantry', 'door', 'window', 'sink', 'start'] as const;

const OTHER_DEVICES = [
  { id: 'laptop', icon: 'laptop' },
  { id: 'tablet', icon: 'tablet' },
] as const;

type OtherDevice = (typeof OTHER_DEVICES)[number];

const MessagesScreen: FC = () => {
  const text = useText(messagesText);
  const { pages } = useText(homeText);
  const { day } = useFormats();
  const showToast = useToast();
  const deletedOn = day('2027-01-26');
  const deviceNames = text.devices.list(day('2026-03-03'));
  const [step, setStep] = useState<string>('door');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [devices, setDevices] = useState<readonly OtherDevice[]>(OTHER_DEVICES);

  return (
    <Page title={pages.messages}>
      <Section title={text.notices.title}>
        <Notice tone="note" icon="info">
          {text.notices.closed}
        </Notice>
        <Notice tone="good" icon="check">
          {text.notices.paid}
        </Notice>
        <Notice tone="warn" icon="clock">
          {text.notices.expires}
        </Notice>
        <Notice tone="bad" icon="warn">
          {text.notices.declined}
        </Notice>
      </Section>
      <Section title={text.placeholder}>
        <Placeholder avatar />
        <Placeholder rows={2} />
      </Section>
      <Section title={text.empty.section}>
        <Empty
          art={
            <View style={styles.art}>
              <Pot name="bowl" />
            </View>
          }
          title={text.empty.title}
          text={text.empty.text}
          action={{ label: text.empty.action, onPress: () => showToast(text.empty.opened) }}
        />
        <Empty icon="mail" title={text.empty.letters} />
      </Section>
      <Section title={text.permission.section}>
        <PermissionPrompt
          icon="bell"
          title={text.permission.title}
          text={text.permission.text}
          onAnswer={(isAllowed) =>
            showToast(isAllowed ? text.permission.allowed : text.permission.later)
          }
        />
      </Section>
      <Section title={text.journey.section}>
        <SuccessPage
          title={text.journey.title}
          facts={text.journey.facts}
          action={{
            label: text.journey.ticket,
            onPress: () => showToast(text.journey.ticketOpened),
          }}
          extras={[
            {
              icon: 'calendar',
              label: text.journey.calendar,
              onPress: () => showToast(text.journey.added),
            },
            {
              icon: 'share',
              label: text.journey.share,
              onPress: () => showToast(text.journey.shared),
            },
          ]}
        />
      </Section>
      <Section title={text.photoBook.section}>
        <BackgroundJob
          title={text.photoBook.title}
          done={15}
          total={24}
          text={text.photoBook.progress(15, 24)}
          note={text.photoBook.note}
          paused={isPaused}
          onPause={setIsPaused}
          onCancel={() => showToast(text.photoBook.stopped)}
        />
      </Section>
      <Section title={text.kitchen.title}>
        <UndoHistory
          steps={KITCHEN.map((id) => ({ id, label: text.kitchen.steps[id] }))}
          current={step}
          onChange={setStep}
        />
      </Section>
      <Section title={text.trial.section}>
        <TrialNotice
          length={14}
          daysLeft={2}
          title={text.trial.title}
          text={text.trial.text(day('2026-12-29'))}
          onEnd={() => showToast(text.trial.ended)}
          onKeep={() => showToast(text.trial.kept)}
        />
      </Section>
      <Section title={text.limit.section}>
        <LimitReached
          icon="book"
          limit={3}
          title={text.limit.title}
          text={text.limit.text}
          action={{ label: text.limit.upgrade, onPress: () => showToast(text.limit.upgradeOpened) }}
          secondAction={{
            label: text.limit.archive,
            onPress: () => showToast(text.limit.archiveOpened),
          }}
        />
      </Section>
      <Section title={text.rate.section}>
        <RatePrompt
          title={text.rate.title}
          onReview={() => showToast(text.rate.toStore)}
          onFeedback={(stars) => showToast(text.rate.sent(stars))}
          onNeverAsk={() => showToast(text.rate.neverAgain)}
        />
      </Section>
      <Section title={text.devices.title}>
        <DeviceList
          current={{
            id: 'phone',
            ...deviceNames.phone,
            icon: 'phone-device',
          }}
          others={devices.map((device) => ({ ...device, ...deviceNames[device.id] }))}
          onSignOut={(id) => setDevices(devices.filter((device) => device.id !== id))}
          onSignOutOthers={() => setDevices([])}
        />
      </Section>
      <Section title={text.account.section}>
        <TypeToConfirm
          title={text.account.title}
          text={text.account.text(deletedOn)}
          consequences={[
            { text: text.account.recipes },
            { text: text.account.cookbook },
            { text: text.account.receipts, isKept: true },
          ]}
          word={text.account.word}
          action={text.account.action}
          onConfirm={() => showToast(text.account.deleted(deletedOn))}
        />
      </Section>
      <ListEnd
        title={text.end.title}
        text={text.end.text}
        onBackToTop={() => showToast(text.end.toTop)}
      />
    </Page>
  );
};

const styles = StyleSheet.create({
  art: { width: 120, height: 120, overflow: 'hidden', borderRadius: 26 },
});

export { MessagesScreen as default };
