import {
  watchCalendarText,
  watchCallText,
  watchDayText,
  watchDoorText,
  watchFlourText,
  watchMusicText,
  watchNoteText,
  watchRoomsText,
  watchShoppingText,
  watchTasksText,
} from '@/i18n';

import { type WatchSection } from './types';
import { WatchDoor } from './WatchDoor';
import { WatchFlour } from './WatchFlour';
import { WatchMusic } from './WatchMusic';
import { WatchNote } from './WatchNote';
import { WatchPhone } from './WatchPhone';
import { WatchRooms } from './WatchRooms';
import { WatchShopping } from './WatchShopping';
import { WatchToday } from './WatchToday';
import { WatchTodo } from './WatchTodo';

const dayPages: WatchSection = {
  text: watchDayText,
  pages: [
    { name: 'notification', icon: 'chat', text: watchNoteText, Screen: WatchNote },
    { name: 'call', icon: 'phone', text: watchCallText, Screen: WatchPhone },
    { name: 'music', icon: 'music', text: watchMusicText, Screen: WatchMusic },
    { name: 'today', icon: 'calendar', text: watchCalendarText, Screen: WatchToday },
    { name: 'tasks', icon: 'list-checks', text: watchTasksText, Screen: WatchTodo },
    { name: 'shopping', icon: 'bag', text: watchShoppingText, Screen: WatchShopping },
    { name: 'home', icon: 'home', text: watchRoomsText, Screen: WatchRooms },
    { name: 'amount', icon: 'scale', text: watchFlourText, Screen: WatchFlour },
    { name: 'door', icon: 'door', text: watchDoorText, Screen: WatchDoor },
  ],
};

export { dayPages };
