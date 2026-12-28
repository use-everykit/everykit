import { type AgendaEvent } from '../../dates';
import { stillToCome, stillToLeave } from '../upcoming';

const event = (id: string, from: string, until: string): AgendaEvent => ({
  id,
  title: id,
  from,
  until,
});
const ids = (list: readonly { readonly id: string }[]): readonly string[] =>
  list.map(({ id }) => id);

describe('stillToLeave', () => {
  it('keeps a late train that has not left yet', () => {
    const trains = [
      { id: 'gone', time: '14:10', to: 'Harbour' },
      { id: 'late', time: '14:12', expected: '14:25', to: 'Airport' },
      { id: 'leaving', time: '14:20', to: 'Harbour' },
    ];
    expect(ids(stillToLeave(trains, '14:20'))).toEqual(['late', 'leaving']);
  });

  it('counts past midnight', () => {
    const trains = [
      { id: 'evening', time: '23:40', to: 'Harbour' },
      { id: 'night', time: '00:15', to: 'Harbour' },
    ];
    expect(ids(stillToLeave(trains, '23:50'))).toEqual(['night']);
  });
});

describe('stillToCome', () => {
  it('starts with what is on now', () => {
    const events = [
      event('choir', '19:30', '21:00'),
      event('physio', '09:00', '09:40'),
      event('lunch', '12:15', '13:30'),
    ];
    expect(ids(stillToCome(events, '12:40'))).toEqual(['lunch', 'choir']);
    expect(ids(stillToCome(events, '13:30'))).toEqual(['choir']);
  });

  it('keeps a party that runs past midnight', () => {
    expect(ids(stillToCome([event('party', '21:00', '01:00')], '23:30'))).toEqual(['party']);
  });
});
