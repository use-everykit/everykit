import { type FC } from 'react';

import { BackgroundJobExample } from './BackgroundJobExample';
import { ConflictExample } from './ConflictExample';
import { DataChoicesExample } from './DataChoicesExample';
import { DeviceListExample } from './DeviceListExample';
import { EmptyExample } from './EmptyExample';
import { ErrorViewExample } from './ErrorViewExample';
import { FreshnessExample } from './FreshnessExample';
import { LimitReachedExample } from './LimitReachedExample';
import { ListEndExample } from './ListEndExample';
import { LoadFailedExample } from './LoadFailedExample';
import { MaintenanceExample } from './MaintenanceExample';
import { MessagePageExample } from './MessagePageExample';
import { NothingFoundExample } from './NothingFoundExample';
import { OfflineBarExample } from './OfflineBarExample';
import { OutboxExample } from './OutboxExample';
import { PaymentFailedExample } from './PaymentFailedExample';
import { PermissionBlockedExample } from './PermissionBlockedExample';
import { PermissionPromptExample } from './PermissionPromptExample';
import { PlaceholderExample } from './PlaceholderExample';
import { PlacePromptExample } from './PlacePromptExample';
import { RatePromptExample } from './RatePromptExample';
import { SessionEndedExample } from './SessionEndedExample';
import { StorageFullExample } from './StorageFullExample';
import { SuccessPageExample } from './SuccessPageExample';
import { TrialNoticeExample } from './TrialNoticeExample';
import { TryAgainLaterExample } from './TryAgainLaterExample';
import { TypeToConfirmExample } from './TypeToConfirmExample';
import { UndoHistoryExample } from './UndoHistoryExample';
import { UpdateNeededExample } from './UpdateNeededExample';

const examples: Readonly<Record<string, FC>> = {
  Empty: EmptyExample,
  NothingFound: NothingFoundExample,
  ErrorView: ErrorViewExample,
  LoadFailed: LoadFailedExample,
  Placeholder: PlaceholderExample,
  OfflineBar: OfflineBarExample,
  Freshness: FreshnessExample,
  ListEnd: ListEndExample,
  SuccessPage: SuccessPageExample,
  MessagePage: MessagePageExample,
  PaymentFailed: PaymentFailedExample,
  PermissionPrompt: PermissionPromptExample,
  PermissionBlocked: PermissionBlockedExample,
  PlacePrompt: PlacePromptExample,
  SessionEnded: SessionEndedExample,
  DeviceList: DeviceListExample,
  DataChoices: DataChoicesExample,
  TypeToConfirm: TypeToConfirmExample,
  StorageFull: StorageFullExample,
  Outbox: OutboxExample,
  BackgroundJob: BackgroundJobExample,
  Conflict: ConflictExample,
  UndoHistory: UndoHistoryExample,
  LimitReached: LimitReachedExample,
  TrialNotice: TrialNoticeExample,
  TryAgainLater: TryAgainLaterExample,
  RatePrompt: RatePromptExample,
  UpdateNeeded: UpdateNeededExample,
  Maintenance: MaintenanceExample,
};

export { examples };
