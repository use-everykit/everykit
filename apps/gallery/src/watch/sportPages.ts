import {
  watchBreathingText,
  watchGoalsText,
  watchHeartText,
  watchMedicineText,
  watchNightText,
  watchRunText,
  watchSportText,
} from '@/i18n';

import { type WatchSection } from './types';
import { WatchBreaths } from './WatchBreaths';
import { WatchGoals } from './WatchGoals';
import { WatchHeart } from './WatchHeart';
import { WatchNight } from './WatchNight';
import { WatchPill } from './WatchPill';
import { WatchRun } from './WatchRun';

const sportPages: WatchSection = {
  text: watchSportText,
  pages: [
    { name: 'run', icon: 'run', text: watchRunText, Screen: WatchRun },
    { name: 'goals', icon: 'target', text: watchGoalsText, Screen: WatchGoals },
    { name: 'heart', icon: 'heartbeat', text: watchHeartText, Screen: WatchHeart },
    { name: 'night', icon: 'sleep', text: watchNightText, Screen: WatchNight },
    { name: 'medicine', icon: 'pill', text: watchMedicineText, Screen: WatchPill },
    { name: 'breathing', icon: 'wind', text: watchBreathingText, Screen: WatchBreaths },
  ],
};

export { sportPages };
