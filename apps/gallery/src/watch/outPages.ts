import {
  watchDirectionsText,
  watchOutText,
  watchPaymentText,
  watchTicketText,
  watchTrainsText,
  watchWeatherText,
} from '@/i18n';

import { type WatchSection } from './types';
import { WatchCoffee } from './WatchCoffee';
import { WatchRoute } from './WatchRoute';
import { WatchSeat } from './WatchSeat';
import { WatchSky } from './WatchSky';
import { WatchTrains } from './WatchTrains';

const outPages: WatchSection = {
  text: watchOutText,
  pages: [
    { name: 'directions', icon: 'turn-right', text: watchDirectionsText, Screen: WatchRoute },
    { name: 'trains', icon: 'train', text: watchTrainsText, Screen: WatchTrains },
    { name: 'ticket', icon: 'ticket', text: watchTicketText, Screen: WatchSeat },
    { name: 'pay', icon: 'card', text: watchPaymentText, Screen: WatchCoffee },
    { name: 'weather', icon: 'cloud-sun', text: watchWeatherText, Screen: WatchSky },
  ],
};

export { outPages };
