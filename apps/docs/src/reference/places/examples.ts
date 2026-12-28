import { type FC } from 'react';

import { BoardingPassExample } from './BoardingPassExample';
import { DaylightArcExample } from './DaylightArcExample';
import { DeparturesExample } from './DeparturesExample';
import { DishListExample } from './DishListExample';
import { EventPassExample } from './EventPassExample';
import { FloorPlanExample } from './FloorPlanExample';
import { ForecastRangeExample } from './ForecastRangeExample';
import { GiftCardExample } from './GiftCardExample';
import { ItineraryExample } from './ItineraryExample';
import { PanesExample } from './PanesExample';
import { ParcelMapExample } from './ParcelMapExample';
import { PropertyCardExample } from './PropertyCardExample';
import { RouteFieldExample } from './RouteFieldExample';
import { StayCardExample } from './StayCardExample';
import { TideChartExample } from './TideChartExample';
import { TrainTicketExample } from './TrainTicketExample';
import { WalletStackExample } from './WalletStackExample';
import { WeatherNowExample } from './WeatherNowExample';
import { ZoneOverlapExample } from './ZoneOverlapExample';

const examples: Readonly<Record<string, FC>> = {
  RouteField: RouteFieldExample,
  BoardingPass: BoardingPassExample,
  TrainTicket: TrainTicketExample,
  EventPass: EventPassExample,
  Departures: DeparturesExample,
  Itinerary: ItineraryExample,
  StayCard: StayCardExample,
  PropertyCard: PropertyCardExample,
  ParcelMap: ParcelMapExample,
  WalletStack: WalletStackExample,
  GiftCard: GiftCardExample,
  DishList: DishListExample,
  FloorPlan: FloorPlanExample,
  Panes: PanesExample,
  WeatherNow: WeatherNowExample,
  ForecastRange: ForecastRangeExample,
  DaylightArc: DaylightArcExample,
  TideChart: TideChartExample,
  ZoneOverlap: ZoneOverlapExample,
};

export { examples };
