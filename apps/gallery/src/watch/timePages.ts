import {
  watchAlarmText,
  watchDigitsText,
  watchHandsText,
  watchStopwatchText,
  watchTimerText,
  watchTimeText,
} from '@/i18n';

import { type WatchSection } from './types';
import { WatchAlarm } from './WatchAlarm';
import { WatchDigits } from './WatchDigits';
import { WatchHands } from './WatchHands';
import { WatchLaps } from './WatchLaps';
import { WatchRice } from './WatchRice';

const timePages: WatchSection = {
  text: watchTimeText,
  pages: [
    { name: 'timer', icon: 'hourglass', text: watchTimerText, Screen: WatchRice },
    { name: 'stopwatch', icon: 'stopwatch', text: watchStopwatchText, Screen: WatchLaps },
    { name: 'alarm', icon: 'alarm', text: watchAlarmText, Screen: WatchAlarm },
    { name: 'hands', icon: 'clock', text: watchHandsText, Screen: WatchHands },
    { name: 'digits', icon: 'grid', text: watchDigitsText, Screen: WatchDigits },
  ],
};

export { timePages };
