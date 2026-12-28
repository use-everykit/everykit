import { type CatalogGroup } from './types';

const places: CatalogGroup = {
  slug: 'places',
  title: 'Places',
  icon: 'map',
  summary: 'Tickets, maps, hotel stays, parcels, restaurant tables and the weather.',
  entries: {
    RouteField: {
      summary:
        'Picks where a trip starts and ends, with stops in between and a button that turns it around.',
      keywords: 'origin destination stops route planner search from to',
    },
    BoardingPass: {
      summary:
        'A flight boarding pass with the route, gate, seat and barcode, ready to add to a wallet.',
      keywords: 'flight ticket airline qr code barcode wallet',
    },
    TrainTicket: {
      summary: 'A train or bus ticket drawn like paper, with a stub for the coach and seat.',
      keywords: 'rail bus ticket seat reservation stub',
    },
    EventPass: {
      summary:
        'Tickets for a concert or a match, one code at a time, with buttons to go to the next guest.',
      keywords: 'concert ticket qr code admission event entry',
    },
    Departures: {
      summary:
        'A departure board for trains, buses or flights, with delays, track changes and cancellations.',
      keywords: 'timetable station board train bus delays platform',
    },
    Itinerary: {
      summary:
        'A journey with changes as a vertical line of stops, with the walk, tram or wait between them.',
      keywords: 'trip timeline transit route directions journey stops',
    },
    StayCard: {
      summary:
        'A hotel or apartment booking with dates, nights, check-in times and a door code that stays hidden.',
      keywords: 'hotel booking reservation check in apartment stay',
    },
    PropertyCard: {
      summary:
        'A home for rent or sale with a photo, the price and facts such as rooms and floor area.',
      keywords: 'real estate listing apartment house rent sale',
    },
    ParcelMap: {
      summary:
        'Package tracking with a map, the arrival time, the delivery steps and a button to call the courier.',
      keywords: 'package delivery tracking order courier shipping map',
    },
    WalletStack: {
      summary:
        'Overlapping cards like in a phone wallet. A press brings one to the front and shows its details.',
      keywords: 'wallet cards stack loyalty pass payment',
    },
    GiftCard: {
      summary: 'A wrapped gift card with its amount, sender and end date, and a code to copy.',
      keywords: 'voucher gift certificate code present store credit',
    },
    DishList: {
      summary: 'A restaurant menu in sections, with prices and a counter to order each dish.',
      keywords: 'restaurant menu food ordering cart quantity',
    },
    FloorPlan: {
      summary:
        'A map of a restaurant for choosing a table. Tables that are taken or too small cannot be picked.',
      keywords: 'restaurant table booking reservation seating map room',
    },
    Panes: {
      summary: 'A list and its detail page side by side on a tablet, and one at a time on a phone.',
      keywords: 'split view master detail two pane tablet layout',
    },
    WeatherNow: {
      summary: 'Current weather in large type above a row of hours. Press an hour to see it large.',
      keywords: 'hourly forecast temperature weather widget rain',
    },
    ForecastRange: {
      summary:
        'A forecast for several days, with a bar from the lowest to the highest temperature of each.',
      keywords: 'daily weather forecast temperature range week',
    },
    DaylightArc: {
      summary:
        'The path of the sun from sunrise to sunset, with a slider to see how much light is left.',
      keywords: 'sunrise sunset sun position golden hour daylight',
    },
    TideChart: {
      summary:
        'A tide chart for one day that draws the water level from the times of high and low tide.',
      keywords: 'high low tide water level sea surf',
    },
    ZoneOverlap: {
      summary:
        'Compares working hours across time zones, to find an hour that suits everyone for a meeting.',
      keywords: 'time zone meeting planner world clock remote team',
    },
  },
};

export { places };
