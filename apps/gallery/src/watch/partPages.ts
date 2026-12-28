import {
  watchButtonsText,
  watchChoiceText,
  watchMessagesText,
  watchPartsText,
  watchQuestionsText,
  watchRowsText,
  watchSeveralText,
  watchTogglesText,
} from '@/i18n';

import { type WatchSection } from './types';
import { WatchButtons } from './WatchButtons';
import { WatchMessages } from './WatchMessages';
import { WatchPickOne } from './WatchPickOne';
import { WatchPickSome } from './WatchPickSome';
import { WatchQuestions } from './WatchQuestions';
import { WatchRows } from './WatchRows';
import { WatchToggles } from './WatchToggles';

const partPages: WatchSection = {
  text: watchPartsText,
  pages: [
    { name: 'rows', icon: 'list', text: watchRowsText, Screen: WatchRows },
    { name: 'buttons', icon: 'hand', text: watchButtonsText, Screen: WatchButtons },
    { name: 'pick-one', icon: 'check', text: watchChoiceText, Screen: WatchPickOne },
    { name: 'pick-some', icon: 'list-checks', text: watchSeveralText, Screen: WatchPickSome },
    { name: 'switches', icon: 'sliders', text: watchTogglesText, Screen: WatchToggles },
    { name: 'questions', icon: 'help', text: watchQuestionsText, Screen: WatchQuestions },
    { name: 'messages', icon: 'bell', text: watchMessagesText, Screen: WatchMessages },
  ],
};

export { partPages };
