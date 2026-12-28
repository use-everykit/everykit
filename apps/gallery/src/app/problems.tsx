import { useState, type FC } from 'react';

import {
  Conflict,
  ErrorView,
  Freshness,
  Group,
  ListItem,
  LoadFailed,
  Maintenance,
  NothingFound,
  OfflineBar,
  Outbox,
  PaymentFailed,
  PermissionBlocked,
  SessionEnded,
  StorageFull,
  TryAgainLater,
  UpdateNeeded,
  useToast,
} from '@everykit/ui';

import { Page, Section } from '@/components';
import { homeText, problemsText, useFormats, useText } from '@/i18n';

type Payment = 'card' | 'transfer' | 'cash';

const STORED = [
  { value: 'films', size: 9 },
  { value: 'maps', size: 4 },
  { value: 'backups', size: 3 },
] as const;

type Stored = (typeof STORED)[number]['value'];

const QUEUE = [
  { id: 'crack', icon: 'image' },
  { id: 'meter', icon: 'note' },
  { id: 'signature', icon: 'signature' },
] as const;

const WAIT: number = 278_000;

const Waiting: FC = () => {
  const { outbox: text } = useText(problemsText);
  const [removed, setRemoved] = useState<readonly string[]>([]);

  return (
    <Outbox
      items={QUEUE.filter(({ id }) => !removed.includes(id)).map((item) => ({
        ...item,
        ...text[item.id],
      }))}
      onRemove={(id) => setRemoved([...removed, id])}
    />
  );
};

const Seats: FC = () => {
  const { payment: text } = useText(problemsText);
  const showToast = useToast();
  const [payment, setPayment] = useState<Payment>('card');

  return (
    <PaymentFailed
      title={text.title}
      text={text.text}
      label={text.label}
      options={[
        { value: 'card', ...text.card },
        { value: 'transfer', ...text.transfer },
        { value: 'cash', ...text.cash },
      ]}
      value={payment}
      onChange={setPayment}
      action={{
        label: payment === 'card' ? text.sameCard : text.goOn,
        onPress: () => showToast(text.oneMoment),
      }}
    />
  );
};

const FullPhone: FC = () => {
  const { storage: text } = useText(problemsText);
  const { number } = useFormats();
  const showToast = useToast();
  const [chosen, setChosen] = useState<readonly Stored[]>(['films', 'backups']);

  return (
    <StorageFull
      title={text.title}
      items={STORED.map((item) => ({ ...item, ...text[item.value] }))}
      used={21.8}
      free={0.2}
      format={(size) => text.gigabytes(number(size))}
      value={chosen}
      onChange={setChosen}
      onFree={() => showToast(text.makingRoom)}
    />
  );
};

const ProblemsScreen: FC = () => {
  const { pages } = useText(homeText);
  const text = useText(problemsText);
  const showToast = useToast();
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [until] = useState<number>(() => Date.now() + WAIT);

  return (
    <Page title={pages.problems}>
      <Section title={text.offline.title}>
        <OfflineBar onRetry={() => showToast(text.offline.still)} />
        <OfflineBar onRetry={() => showToast(text.offline.still)}>{text.offline.prices}</OfflineBar>
      </Section>
      <Section title={text.error.section}>
        <ErrorView
          title={text.error.title}
          text={text.error.text}
          onRetry={() => showToast(text.trying)}
        />
      </Section>
      <Section title={text.code.section}>
        <ErrorView
          title={text.code.title}
          text={text.code.text}
          code="KR7 20F"
          onCopyCode={() => showToast(text.code.copied)}
          onRetry={() => showToast(text.trying)}
        />
      </Section>
      <Section title={text.partly.title}>
        <Group>
          <ListItem title={text.partly.visit} detail={text.partly.visitDetail} />
          <LoadFailed onRetry={() => showToast(text.trying)}>{text.partly.failed}</LoadFailed>
          <ListItem title={text.partly.prescriptions} detail={text.partly.prescriptionsDetail} />
        </Group>
      </Section>
      <Section title={text.old.title}>
        <Group>
          <Freshness {...(!isChecked && { onRefresh: () => setIsChecked(true) })}>
            {isChecked ? text.old.checked : text.old.saved}
          </Freshness>
          <ListItem title={text.old.tide} detail={text.old.tideDetail} />
        </Group>
      </Section>
      <Section title={text.outbox.title}>
        <Waiting />
      </Section>
      <Section title={text.versions.title}>
        <Conflict
          mine={text.versions.mine}
          other={text.versions.other}
          onKeep={(side) =>
            showToast(side === 'mine' ? text.versions.keptMine : text.versions.keptOther)
          }
          onKeepBoth={() => showToast(text.versions.keptBoth)}
        >
          {text.versions.text}
        </Conflict>
      </Section>
      <Section title={text.nothing.title}>
        <NothingFound
          query={text.nothing.query}
          suggestions={text.nothing.suggestions}
          onPick={(suggestion) => showToast(suggestion)}
        />
      </Section>
      <Section title={text.payment.section}>
        <Seats />
      </Section>
      <Section title={text.session.title}>
        <SessionEnded
          name={text.session.name}
          detail={text.session.detail}
          kept={text.session.kept}
          icon="fingerprint"
          onSignIn={() => showToast(text.session.welcome)}
          onSwitch={() => showToast(text.session.who)}
        />
      </Section>
      <Section title={text.tries.section}>
        <TryAgainLater
          until={until}
          title={text.tries.title}
          text={text.tries.text}
          onRetry={() => showToast(text.tries.goAhead)}
          secondAction={{ label: text.tries.notMe, onPress: () => showToast(text.tries.locked) }}
        />
      </Section>
      <Section title={text.permission.section}>
        <PermissionBlocked
          icon="camera"
          title={text.permission.title}
          text={text.permission.text}
          steps={text.permission.steps}
          onOpenSettings={() => showToast(text.permission.toSettings)}
          secondAction={{
            label: text.permission.byHand,
            onPress: () => showToast(text.permission.typeAway),
          }}
        />
      </Section>
      <Section title={text.storage.section}>
        <FullPhone />
      </Section>
      <Section title={text.update.section}>
        <UpdateNeeded
          current={text.update.current}
          needed={text.update.needed}
          title={text.update.title}
          text={text.update.text}
          onUpdate={() => showToast(text.update.toStore)}
          secondAction={{
            label: text.update.frontDesk,
            onPress: () => showToast(text.update.called),
          }}
        />
      </Section>
      <Section title={text.repairs.section}>
        <Maintenance
          title={text.repairs.title}
          steps={[
            { id: 'found', ...text.repairs.found },
            { id: 'moving', ...text.repairs.moving },
            { id: 'open', ...text.repairs.open },
          ]}
          current="moving"
          text={text.repairs.text}
          action={{ label: text.repairs.tellMe, onPress: () => showToast(text.repairs.weWill) }}
        />
      </Section>
    </Page>
  );
};

export { ProblemsScreen as default };
