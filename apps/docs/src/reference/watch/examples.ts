import { type FC } from 'react';

import { UseWatchShapeExample } from './UseWatchShapeExample';
import { WatchBreathingExample } from './WatchBreathingExample';
import { WatchButtonExample } from './WatchButtonExample';
import { WatchCalendarExample } from './WatchCalendarExample';
import { WatchCallExample } from './WatchCallExample';
import { WatchChoiceExample } from './WatchChoiceExample';
import { WatchDepartureExample } from './WatchDepartureExample';
import { WatchDialogExample } from './WatchDialogExample';
import { WatchDirectionsExample } from './WatchDirectionsExample';
import { WatchFaceExample } from './WatchFaceExample';
import { WatchFrameExample } from './WatchFrameExample';
import { WatchHeartRateExample } from './WatchHeartRateExample';
import { WatchHomeExample } from './WatchHomeExample';
import { WatchIconButtonExample } from './WatchIconButtonExample';
import { WatchKeypadExample } from './WatchKeypadExample';
import { WatchListExample } from './WatchListExample';
import { WatchMedicineExample } from './WatchMedicineExample';
import { WatchMessageExample } from './WatchMessageExample';
import { WatchNotificationExample } from './WatchNotificationExample';
import { WatchPayExample } from './WatchPayExample';
import { WatchPlayerExample } from './WatchPlayerExample';
import { WatchRepliesExample } from './WatchRepliesExample';
import { WatchRingsExample } from './WatchRingsExample';
import { WatchRowExample } from './WatchRowExample';
import { WatchScreenExample } from './WatchScreenExample';
import { WatchSleepExample } from './WatchSleepExample';
import { WatchStepperExample } from './WatchStepperExample';
import { WatchStopwatchExample } from './WatchStopwatchExample';
import { WatchTasksExample } from './WatchTasksExample';
import { WatchTextExample } from './WatchTextExample';
import { WatchTicketExample } from './WatchTicketExample';
import { WatchTimePickerExample } from './WatchTimePickerExample';
import { WatchTimerExample } from './WatchTimerExample';
import { WatchToggleExample } from './WatchToggleExample';
import { WatchWeatherExample } from './WatchWeatherExample';
import { WatchWorkoutExample } from './WatchWorkoutExample';

const examples: Readonly<Record<string, FC>> = {
  WatchScreen: WatchScreenExample,
  WatchList: WatchListExample,
  WatchRow: WatchRowExample,
  WatchButton: WatchButtonExample,
  WatchIconButton: WatchIconButtonExample,
  WatchChoice: WatchChoiceExample,
  WatchToggle: WatchToggleExample,
  WatchDialog: WatchDialogExample,
  WatchMessage: WatchMessageExample,
  WatchText: WatchTextExample,
  WatchFrame: WatchFrameExample,
  useWatchShape: UseWatchShapeExample,
  WatchTimer: WatchTimerExample,
  WatchStopwatch: WatchStopwatchExample,
  WatchTimePicker: WatchTimePickerExample,
  WatchStepper: WatchStepperExample,
  WatchKeypad: WatchKeypadExample,
  WatchFace: WatchFaceExample,
  WatchTasks: WatchTasksExample,
  WatchCalendar: WatchCalendarExample,
  WatchWeather: WatchWeatherExample,
  WatchHome: WatchHomeExample,
  WatchNotification: WatchNotificationExample,
  WatchReplies: WatchRepliesExample,
  WatchCall: WatchCallExample,
  WatchPlayer: WatchPlayerExample,
  WatchDirections: WatchDirectionsExample,
  WatchDeparture: WatchDepartureExample,
  WatchTicket: WatchTicketExample,
  WatchPay: WatchPayExample,
  WatchWorkout: WatchWorkoutExample,
  WatchRings: WatchRingsExample,
  WatchHeartRate: WatchHeartRateExample,
  WatchSleep: WatchSleepExample,
  WatchMedicine: WatchMedicineExample,
  WatchBreathing: WatchBreathingExample,
};

export { examples };
