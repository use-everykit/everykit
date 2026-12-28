import { zoneHours } from '../zoneHours';

const WORK = { from: '09:00', until: '17:00' };
const AWAKE = { from: '07:00', until: '23:00' };

describe('zoneHours', () => {
  it('starts at midnight at home and shows the clock of the other place', () => {
    const hours = zoneHours('2027-01-12', 'Europe/Lisbon', 'Asia/Tokyo', WORK, AWAKE);
    expect(hours).toHaveLength(24);
    expect(hours[0]).toEqual({ minutes: 540, state: 'work' });
    expect(hours[9]).toEqual({ minutes: 1080, state: 'awake' });
    expect(hours[15]).toEqual({ minutes: 0, state: 'asleep' });
  });

  it('works for a home on either side of Greenwich and for half hours', () => {
    const fromNewYork = zoneHours('2027-01-12', 'America/New_York', 'Asia/Kolkata', WORK, AWAKE);
    expect(fromNewYork[0]?.minutes).toBe(10 * 60 + 30);
    const fromTokyo = zoneHours('2027-01-12', 'Asia/Tokyo', 'Asia/Tokyo', WORK, AWAKE);
    expect(fromTokyo[9]).toEqual({ minutes: 540, state: 'work' });
  });

  it('follows summer time on the day it is asked for', () => {
    const winter = zoneHours('2027-01-12', 'Asia/Tokyo', 'Europe/Lisbon', WORK, AWAKE);
    const summer = zoneHours('2027-07-12', 'Asia/Tokyo', 'Europe/Lisbon', WORK, AWAKE);
    expect([winter[12]?.minutes, summer[12]?.minutes]).toEqual([180, 240]);
  });

  it('counts the hours of the clock at home on a day when that one changes', () => {
    const autumn = zoneHours('2027-10-31', 'Europe/Lisbon', 'Asia/Tokyo', WORK, AWAKE);
    expect([autumn[0]?.minutes, autumn[9]?.minutes]).toEqual([8 * 60, 18 * 60]);
    const spring = zoneHours('2027-09-26', 'Pacific/Auckland', 'Pacific/Auckland', WORK, AWAKE);
    expect([spring[0]?.minutes, spring[9]?.minutes]).toEqual([0, 9 * 60]);
  });

  it('knows a night shift that ends the next morning', () => {
    const night = { from: '22:00', until: '06:00' };
    const hours = zoneHours('2027-01-12', 'Asia/Tokyo', 'Asia/Tokyo', night, AWAKE);
    expect([hours[23]?.state, hours[5]?.state, hours[6]?.state, hours[8]?.state]).toEqual([
      'work',
      'work',
      'asleep',
      'awake',
    ]);
  });
});
