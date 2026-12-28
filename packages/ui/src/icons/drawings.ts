import { alerts } from './alerts';
import { arrows } from './arrows';
import { bodyAndCare } from './bodyAndCare';
import { everydayActions } from './everydayActions';
import { food } from './food';
import { homeAndThings } from './homeAndThings';
import { media } from './media';
import { moneyAndShopping } from './moneyAndShopping';
import { peopleAndTalk } from './peopleAndTalk';
import { phoneAndTech } from './phoneAndTech';
import { placesAndTravel } from './placesAndTravel';
import { textAndFiles } from './textAndFiles';
import { time } from './time';
import { weather } from './weather';
import { workAndPlay } from './workAndPlay';

const drawings = {
  ...alerts,
  ...arrows,
  ...bodyAndCare,
  ...everydayActions,
  ...food,
  ...homeAndThings,
  ...media,
  ...moneyAndShopping,
  ...peopleAndTalk,
  ...phoneAndTech,
  ...placesAndTravel,
  ...textAndFiles,
  ...time,
  ...weather,
  ...workAndPlay,
} as const;

type IconName = keyof typeof drawings;

export { drawings, type IconName };
