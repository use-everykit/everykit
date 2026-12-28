import { type Details } from '@/catalog';

const details: Readonly<Record<string, Details>> = {
  RouteField: {
    notes: [
      'A press on a place opens a sheet with the options that are not on the route yet. Above eight options it has a search field.',
      'The start and the end can be changed but not removed. Stops in between have a button for that.',
    ],
    related: ['Itinerary', 'Departures', 'Select'],
    props: {
      options:
        'The places to pick from. `detail` and `end` add a second line and a text at the end of the row.',
    },
  },
  BoardingPass: {
    notes: [
      'It draws the code but does not encode it. Pass the squares or the widths of the bars that the airline gives you.',
      'The code stays dark on light in dark mode, as many scanners cannot read it the other way round.',
      'The button only appears with `onAddToWallet`. Adding the pass to a phone wallet is up to your app.',
    ],
    related: ['TrainTicket', 'EventPass', 'WalletStack', 'WatchTicket'],
    props: {
      airline: 'The name at the top.',
      from: 'The airport code, the city, and the local time it leaves.',
      to: 'The airport code, the city, and the local time it lands.',
      passenger: 'The name below the code.',
      code: 'The code as rows of squares or as widths of bars.',
      inWallet: 'Changes the button to say that the pass is in the wallet.',
      onAddToWallet: 'Runs for the wallet button. Leave it out to hide the button.',
    },
  },
  TrainTicket: {
    notes: [
      'The stub moves below the journey when there is less than 260 points of room.',
      'The notches where it tears off show whatever is behind the ticket.',
    ],
    related: ['BoardingPass', 'Departures', 'Itinerary'],
    props: {
      from: 'Where the trip starts.',
      to: 'Where it ends.',
      day: 'The date of travel, such as `2027-05-21`.',
      departs: 'On the 24 hour clock, such as `09:32`.',
      arrives: 'On the 24 hour clock, such as `13:48`.',
    },
  },
  EventPass: {
    notes: [
      'With a single ticket the buttons and the count are left out.',
      'The code stays dark on light in dark mode, so that scanners can read it.',
    ],
    related: ['BoardingPass', 'WatchTicket', 'SeatMap'],
    props: {
      detail: 'A line below the title, such as the date and when the doors open.',
      tickets: 'One for each guest, with the place and its code.',
      onChange: 'Gets the index of the ticket to show.',
    },
  },
  Departures: {
    notes: [
      'Times are given on the 24 hour clock and shown the way the language of the app writes them.',
      'A row reads as one sentence to screen readers, including the delay and the track.',
      'It does not refresh by itself. Pass new rows when the timetable changes.',
    ],
    related: ['Itinerary', 'TrainTicket', 'WatchDeparture'],
    props: {
      rows: 'The departures from top to bottom.',
      onPressRow: 'Gets the id of the row. Without it the rows cannot be pressed.',
    },
  },
  Itinerary: {
    notes: [
      'The stops on the way in `via` stay folded until someone presses that part of the trip.',
      'With less than 230 points of room the times move above the names.',
    ],
    related: ['RouteField', 'Departures', 'Timeline'],
    props: {
      stops: 'In the order of the trip. `legs` tells what happens until the next stop.',
    },
  },
  StayCard: {
    notes: [
      'The number of nights is worked out from the two dates.',
      'The door code stays behind its button until someone presses it. Leave `doorCode` out until the guest may have it.',
    ],
    related: ['PropertyCard', 'DateRangeField', 'PlaceCard'],
    props: {
      name: 'The name of the hotel or the apartment.',
      from: 'The day of arrival, such as `2027-07-02`.',
      until: 'The day of departure, such as `2027-07-05`.',
      onDirections: 'Runs for the directions button. Open a map there.',
    },
  },
  PropertyCard: {
    notes: [
      'The whole card is one button. Screen readers read the price, the detail and the facts, not the picture.',
      'Prices are written without cents when they are round.',
    ],
    related: ['StayCard', 'PhotoGrid', 'Facts'],
    props: {
      price: 'In the main unit of the currency, such as 1280 for 1,280 euros.',
      detail: 'A line below the price, such as the street or the area.',
    },
  },
  ParcelMap: {
    notes: [
      'It has no map of its own. Pass a view from your map library or an image, which gets a height of 210 points.',
      'Without a `photo` the courier is shown with initials.',
    ],
    related: ['Steps', 'Timeline', 'ContactCard'],
    props: {
      detail: 'A line below the title, such as how many stops are left.',
      stepCount: 'How many steps the delivery has.',
      courier: 'Who brings it, with a name, a detail and an optional photo.',
      onCall: 'Runs for the phone button. Start the call there.',
    },
  },
  WalletStack: {
    notes: [
      'Screen readers treat the cards as a group of options. Behind the front card only the names are read.',
      'On a TV the cards keep their order and the chosen one opens in its place, so that the focus is not lost.',
    ],
    related: ['BoardingPass', 'GiftCard', 'CardField'],
    props: {
      onChange: 'Gets the id of the card to bring to the front.',
    },
  },
  GiftCard: {
    notes: [
      'Copy the code yourself in `onCopy`, for example with `expo-clipboard`. People can also select the code as text.',
      'Without `until` it says that the card has no end date.',
    ],
    related: ['CouponField', 'WalletStack', 'StampCard'],
    props: {
      amount: 'What it is worth, in the main unit of the currency.',
      shop: 'Where it can be spent.',
      note: 'A short message below the name of the giver.',
      code: 'The code to copy, as people should read it.',
      onCopy: 'Runs for the copy button.',
    },
  },
  DishList: {
    notes: [
      'The plus button turns into a counter after the first one.',
      'Dishes that are sold out stay on the list without a price and a button.',
    ],
    related: ['BillSplit', 'Receipt', 'TipPicker'],
    props: {
      sections: 'The parts of the menu, each with a title and its dishes.',
    },
  },
  FloorPlan: {
    notes: [
      'Left stays left in right to left languages, as the plan shows a real room.',
      'The arrow keys move between the free tables.',
      'A line below the plan names the chosen table, its chairs and where it stands.',
    ],
    related: ['SeatMap', 'GuestPicker', 'TimeSlots'],
    props: {
      tables: 'The tables with their chairs and their place in the room.',
      onChange: 'Gets the id of the table.',
      openings: 'Windows and doors, drawn on the top or the bottom wall.',
      corners: 'Parts of the room without tables, such as the kitchen or a bar.',
    },
  },
  Panes: {
    notes: [
      'It measures its own width, not the window, so it also works beside a side menu.',
      'While the detail covers the list, the back button of Android closes it.',
      'The list stays mounted below the detail and keeps its state.',
    ],
    related: ['ListItem', 'SideMenu', 'Header'],
    props: {
      list: 'The rows to pick from.',
      onBack: 'Runs for the back button above the detail. Clear `detail` there.',
    },
  },
  WeatherNow: {
    notes: [
      'The degrees are drawn as they are. Convert them to Celsius or Fahrenheit first.',
      'The first hour is labeled as now, whatever its time is.',
    ],
    related: ['ForecastRange', 'DaylightArc', 'WatchWeather'],
    props: {
      place: 'The name of the city or the area.',
    },
  },
  ForecastRange: {
    notes: [
      'All bars share one scale, from the coldest night to the warmest day of the list.',
      'With less than 250 points of room the bar moves below the words.',
    ],
    related: ['WeatherNow', 'DaylightArc', 'RangeSlider'],
    props: {
      days: 'One entry for each day, with a date such as `2027-03-04`.',
      today: 'The date of the row that says today.',
    },
  },
  DaylightArc: {
    notes: [
      'It does not work out sunrise and sunset. Get them from your weather service.',
      'The slider moves in steps of five minutes.',
    ],
    related: ['WeatherNow', 'TideChart'],
    props: {
      sunrise: 'On the 24 hour clock, such as `06:12`.',
      sunset: 'On the 24 hour clock, such as `20:38`.',
    },
  },
  TideChart: {
    notes: [
      'The line between two tides is a cosine curve, an estimate and not a measurement. Do not use it for navigation.',
      'Drag along the chart or use the arrow keys to read the height at another time.',
    ],
    related: ['LineChart', 'DaylightArc', 'WeatherNow'],
    props: {
      value: 'The time that is marked, on the 24 hour clock.',
      onChange: 'Gets the time under the finger, in steps of ten minutes.',
    },
  },
  ZoneOverlap: {
    notes: [
      'Daylight saving time is taken into account for the day you pass.',
      'The tallest bars are working hours, the middle ones waking hours from 07:00 to 23:00, and the lowest ones the night.',
    ],
    related: ['Clocks', 'TimeSlots', 'WhenField'],
    props: {
      people: 'Everyone to compare, each with a time zone and optional working hours.',
    },
  },
};

export { details };
